#!/usr/bin/env node
/**
 * generate-images.js
 *
 * Standalone Node.js script (no npm dependencies, Node >= 18) that generates
 * article images via an AI image API, for the novadecor-seo-article skill's
 * fully-autonomous image workflow.
 *
 * Provider selection is automatic from whichever key is present in the
 * environment (never hardcoded, never read from any file but .env):
 *   - GEMINI_API_KEY  -> Google Gemini image generation ("Nano Banana",
 *                        model gemini-2.5-flash-image)
 *   - OPENAI_API_KEY  -> OpenAI Images API (model gpt-image-1)
 * If both are present, GEMINI_API_KEY takes priority unless --provider is
 * passed explicitly. If neither is present, the script exits with a clear
 * error and does not call any API.
 *
 * Usage:
 *   node --env-file=.env scripts/generate-images.js <prompts.json> --out-dir <dir> [--provider gemini|openai]
 *
 * <prompts.json> schema (array, one entry per image to generate):
 *   [
 *     { "id": "featured", "role": "featured", "prompt": "..." },
 *     { "id": "img1",     "role": "internal", "prompt": "..." },
 *     ...
 *   ]
 *
 * Every prompt is sent to the provider exactly as written, with a short
 * appended instruction enforcing: photorealistic, warm minimalist interior
 * aesthetic, 16:9 framing, no text/logo/watermark/caption baked into the
 * image. Composing prompts that avoid repeating a scene already present in
 * media-log.json is the caller's responsibility (done by the skill, before
 * invoking this script), not this script's.
 *
 * Output: one raw image file per prompt, saved as <out-dir>/<id>.png (Gemini)
 * or <out-dir>/<id>.png (OpenAI, PNG decoded from base64). This script does
 * NOT resize, crop, convert to WebP, rename with final SEO keywords, or
 * upload anywhere — that is the separate WebP/upload step of the skill's
 * workflow (ImageMagick `convert ... -resize ... -gravity center -extent
 * ... output.webp`, then the existing WordPress REST API upload flow).
 *
 * Prints a JSON array to stdout summarizing what was generated:
 *   [{ "id": "...", "provider": "...", "model": "...", "path": "...", "bytes": 123 }, ...]
 * On a per-image failure, that entry gets {"id": ..., "error": "..."} instead
 * and the script continues with the remaining prompts; the process exits
 * non-zero if at least one image failed.
 */

const fs = require("fs");
const path = require("path");

const NEGATIVE_SUFFIX =
  " Photorealistic interior photograph, warm minimalist aesthetic (warm neutrals, " +
  "natural materials, soft natural light), 16:9 landscape framing. No text, no " +
  "logo, no watermark, no caption, no labels, no UI overlays anywhere in the image.";

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--out-dir") args.outDir = argv[++i];
    else if (a === "--provider") args.provider = argv[++i];
    else args._.push(a);
  }
  return args;
}

function pickProvider(explicit) {
  const hasGemini = !!process.env.GEMINI_API_KEY;
  const hasOpenAI = !!process.env.OPENAI_API_KEY;
  if (explicit) {
    if (explicit === "gemini" && !hasGemini) throw new Error("GEMINI_API_KEY is not set in .env");
    if (explicit === "openai" && !hasOpenAI) throw new Error("OPENAI_API_KEY is not set in .env");
    return explicit;
  }
  if (hasGemini) return "gemini";
  if (hasOpenAI) return "openai";
  throw new Error(
    "Neither GEMINI_API_KEY nor OPENAI_API_KEY is set in .env. " +
    "Add one of the two (see .claude/skills/novadecor-seo-article/SKILL.md) before running this script."
  );
}

async function generateWithGemini(prompt) {
  const key = process.env.GEMINI_API_KEY;
  const model = "gemini-2.5-flash-image";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt + NEGATIVE_SUFFIX }] }],
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Gemini API ${res.status}: ${text.slice(0, 500)}`);
  }
  const data = await res.json();
  const parts = data?.candidates?.[0]?.content?.parts || [];
  const imgPart = parts.find((p) => p.inlineData?.data);
  if (!imgPart) throw new Error("Gemini response contained no image data");
  return { buffer: Buffer.from(imgPart.inlineData.data, "base64"), model };
}

async function generateWithOpenAI(prompt) {
  const key = process.env.OPENAI_API_KEY;
  const model = "gpt-image-1";
  const res = await fetch("https://api.openai.com/v1/images/generations", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${key}`,
    },
    body: JSON.stringify({
      model,
      prompt: prompt + NEGATIVE_SUFFIX,
      size: "1536x1024", // closest native landscape size; cropped to exact ratio later
      n: 1,
    }),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`OpenAI API ${res.status}: ${text.slice(0, 500)}`);
  }
  const data = await res.json();
  const b64 = data?.data?.[0]?.b64_json;
  if (!b64) throw new Error("OpenAI response contained no image data");
  return { buffer: Buffer.from(b64, "base64"), model };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const promptsFile = args._[0];
  if (!promptsFile || !args.outDir) {
    console.error(
      "Usage: node --env-file=.env scripts/generate-images.js <prompts.json> --out-dir <dir> [--provider gemini|openai]"
    );
    process.exit(1);
  }

  const provider = pickProvider(args.provider);
  const prompts = JSON.parse(fs.readFileSync(promptsFile, "utf-8"));
  fs.mkdirSync(args.outDir, { recursive: true });

  const results = [];
  let hadError = false;

  for (const item of prompts) {
    try {
      const { buffer, model } =
        provider === "gemini"
          ? await generateWithGemini(item.prompt)
          : await generateWithOpenAI(item.prompt);
      const outPath = path.join(args.outDir, `${item.id}.png`);
      fs.writeFileSync(outPath, buffer);
      results.push({ id: item.id, provider, model, path: outPath, bytes: buffer.length });
    } catch (err) {
      hadError = true;
      results.push({ id: item.id, provider, error: String(err.message || err) });
    }
  }

  console.log(JSON.stringify(results, null, 2));
  if (hadError) process.exit(1);
}

main().catch((err) => {
  console.error(JSON.stringify({ error: String(err.message || err) }, null, 2));
  process.exit(1);
});
