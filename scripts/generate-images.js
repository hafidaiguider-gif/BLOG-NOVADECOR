#!/usr/bin/env node
/**
 * generate-images.js
 *
 * Standalone Node.js script (no npm dependencies beyond Node >= 18's built-in
 * fetch, plus the system `convert` binary from ImageMagick) that produces
 * the final, ready-to-upload WebP images for the novadecor-seo-article
 * skill's image workflow. It supports three sources, selected per-image or
 * globally via --source:
 *
 *   - "gemini"  : Google Gemini image generation ("Nano Banana",
 *                 model gemini-2.5-flash-image), from GEMINI_API_KEY.
 *   - "openai"  : OpenAI Images API (model gpt-image-1), from OPENAI_API_KEY.
 *   - "pixabay" : Pixabay stock photo search (https://pixabay.com/api/docs/),
 *                 from PIXABAY_API_KEY. Picks the first safe-search photo
 *                 result for the given query (plus a few falllauncher
 *                 candidates tried in order if the first fails to download).
 *
 * Whichever source is used, every image is ALWAYS passed through the same
 * harmonization + crop + WebP pipeline below before being written to disk —
 * this step is not optional and cannot be skipped by a caller, precisely so
 * a warm-minimalist, on-brand look is never forgotten for a Pixabay (or any
 * other) source photo:
 *
 *   1. Center-crop to the exact target aspect ratio with no distortion
 *      (`-resize WxH^ -gravity center -extent WxH`): 1600x900 for role
 *      "featured", 1200x675 for role "internal".
 *   2. Warm-minimalist color harmonization: a light warm (tan/terracotta)
 *      color grade, a slight brightness lift and saturation pull-back, so
 *      stock or generated photos in varied original lighting converge on
 *      the same warm-neutral, soft-light aesthetic (beige, light oak,
 *      travertine) instead of looking like a mismatched grab-bag.
 *   3. A light unsharp pass for a crisp, non-mushy result after resizing.
 *   4. WebP encoding, metadata stripped, quality tuned for a small file.
 *
 * This script does NOT guarantee a source photo is free of embedded text or
 * a watermark — Pixabay does not expose a "no text" filter. The caller
 * (the skill) must still visually spot-check each photo before upload and
 * reject/retry any with visible text, logos, or watermarks; this script
 * only guarantees it never adds any itself.
 *
 * Usage:
 *   node --env-file=.env scripts/generate-images.js <prompts.json> --out-dir <dir> [--source gemini|openai|pixabay]
 *
 * <prompts.json> schema (array, one entry per image):
 *   [
 *     { "id": "featured", "role": "featured", "prompt": "...", "query": "..." },
 *     { "id": "img1",     "role": "internal", "prompt": "...", "query": "..." },
 *     ...
 *   ]
 *   - "prompt" is used by the gemini/openai sources (a generation prompt).
 *   - "query" is used by the pixabay source (a search query). An entry only
 *     needs the field its active source actually uses.
 *   - "role" must be "featured" or "internal" and decides the output size.
 *
 * If --source is omitted, the script auto-picks in this priority order from
 * whichever key is present: GEMINI_API_KEY, then OPENAI_API_KEY, then
 * PIXABAY_API_KEY. If none of the three keys is present, it exits with a
 * clear error and makes no network call.
 *
 * Output: one final file per prompt at <out-dir>/<id>.webp (NOT a raw
 * intermediate format — harmonization/crop/WebP already applied). Prints a
 * JSON array to stdout:
 *   [{ "id": "...", "source": "...", "model_or_credit": "...", "path": "...", "bytes": 123, "width": 1600, "height": 900 }, ...]
 * A per-image failure yields {"id": ..., "error": "..."} instead and the
 * script continues with the remaining items; the process exits non-zero if
 * at least one image failed.
 */

const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");

const TARGET_SIZE = {
  featured: { width: 1600, height: 900 },
  internal: { width: 1200, height: 675 },
};

const GENERATION_SUFFIX =
  " Photorealistic interior photograph, warm minimalist aesthetic (warm neutrals, " +
  "natural materials, soft natural light), 16:9 landscape framing. No text, no " +
  "logo, no watermark, no caption, no labels, no UI overlays anywhere in the image.";

function parseArgs(argv) {
  const args = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--out-dir") args.outDir = argv[++i];
    else if (a === "--source" || a === "--provider") args.source = argv[++i];
    else args._.push(a);
  }
  return args;
}

function pickSource(explicit) {
  const has = {
    gemini: !!process.env.GEMINI_API_KEY,
    openai: !!process.env.OPENAI_API_KEY,
    pixabay: !!process.env.PIXABAY_API_KEY,
  };
  if (explicit) {
    if (!has[explicit]) {
      throw new Error(
        `${explicit.toUpperCase()}_API_KEY is not set in .env (needed for --source ${explicit}).`
      );
    }
    return explicit;
  }
  if (has.gemini) return "gemini";
  if (has.openai) return "openai";
  if (has.pixabay) return "pixabay";
  throw new Error(
    "None of GEMINI_API_KEY, OPENAI_API_KEY, or PIXABAY_API_KEY is set in .env. " +
    "Add one of the three (see .claude/skills/novadecor-seo-article/SKILL.md) before running this script."
  );
}

function checkImageMagick() {
  try {
    execFileSync("convert", ["-version"], { stdio: "ignore" });
  } catch {
    throw new Error(
      "ImageMagick's `convert` binary was not found. It is required for the " +
      "mandatory harmonization/crop/WebP step and cannot be skipped."
    );
  }
}

async function generateWithGemini(prompt) {
  const key = process.env.GEMINI_API_KEY;
  const model = "gemini-2.5-flash-image";
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt + GENERATION_SUFFIX }] }],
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
  return { buffer: Buffer.from(imgPart.inlineData.data, "base64"), credit: model };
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
      prompt: prompt + GENERATION_SUFFIX,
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
  return { buffer: Buffer.from(b64, "base64"), credit: model };
}

async function fetchFromPixabay(query) {
  const key = process.env.PIXABAY_API_KEY;
  const url =
    "https://pixabay.com/api/?" +
    new URLSearchParams({
      key,
      q: query,
      image_type: "photo",
      orientation: "horizontal",
      category: "backgrounds,places,buildings",
      safesearch: "true",
      per_page: "10",
    });
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Pixabay API ${res.status}: ${text.slice(0, 500)}`);
  }
  const data = await res.json();
  const hits = data?.hits || [];
  if (hits.length === 0) throw new Error(`Pixabay returned no results for query: ${query}`);

  let lastErr;
  for (const hit of hits.slice(0, 5)) {
    try {
      const imgUrl = hit.largeImageURL || hit.webformatURL;
      const imgRes = await fetch(imgUrl);
      if (!imgRes.ok) throw new Error(`download HTTP ${imgRes.status}`);
      const buffer = Buffer.from(await imgRes.arrayBuffer());
      return {
        buffer,
        credit: `Pixabay #${hit.id} by ${hit.user} (${hit.pageURL})`,
      };
    } catch (err) {
      lastErr = err;
    }
  }
  throw new Error(`All Pixabay candidates failed to download for query "${query}": ${lastErr}`);
}

/**
 * Mandatory post-processing: center-crop to the exact target ratio, apply a
 * warm-minimalist color grade, sharpen slightly, and encode as optimized
 * WebP. Returns the final buffer; never writes the un-processed original.
 */
function harmonizeAndEncode(rawPath, role) {
  const size = TARGET_SIZE[role];
  if (!size) throw new Error(`Unknown role "${role}", expected "featured" or "internal"`);
  const outPath = rawPath + ".harmonized.webp";
  execFileSync("convert", [
    rawPath,
    "-strip",
    "-resize", `${size.width}x${size.height}^`,
    "-gravity", "center",
    "-extent", `${size.width}x${size.height}`,
    "-modulate", "106,95,100", // slightly brighter, slightly desaturated to mute any cool cast
    "-fill", "#C9A878", // warm tan/terracotta grade, matching the site's beige/oak/travertine palette
    "-colorize", "15%",
    "-brightness-contrast", "5x5",
    "-unsharp", "0x0.8",
    "-define", "webp:method=6", // maximum compression effort, meaningfully smaller files at no quality cost
    "-quality", "75",
    outPath,
  ]);
  const buffer = fs.readFileSync(outPath);
  fs.unlinkSync(outPath);
  return { buffer, width: size.width, height: size.height };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const promptsFile = args._[0];
  if (!promptsFile || !args.outDir) {
    console.error(
      "Usage: node --env-file=.env scripts/generate-images.js <prompts.json> --out-dir <dir> [--source gemini|openai|pixabay]"
    );
    process.exit(1);
  }

  checkImageMagick();
  const source = pickSource(args.source);
  const items = JSON.parse(fs.readFileSync(promptsFile, "utf-8"));
  fs.mkdirSync(args.outDir, { recursive: true });

  const results = [];
  let hadError = false;

  for (const item of items) {
    const tmpRaw = path.join(os.tmpdir(), `genimg-${item.id}-${Date.now()}${Math.random().toString(36).slice(2)}`);
    try {
      let raw;
      if (source === "gemini") raw = await generateWithGemini(item.prompt);
      else if (source === "openai") raw = await generateWithOpenAI(item.prompt);
      else raw = await fetchFromPixabay(item.query);

      fs.writeFileSync(tmpRaw, raw.buffer);
      const { buffer, width, height } = harmonizeAndEncode(tmpRaw, item.role);
      const outPath = path.join(args.outDir, `${item.id}.webp`);
      fs.writeFileSync(outPath, buffer);
      results.push({
        id: item.id,
        source,
        model_or_credit: raw.credit,
        path: outPath,
        bytes: buffer.length,
        width,
        height,
      });
    } catch (err) {
      hadError = true;
      results.push({ id: item.id, source, error: String(err.message || err) });
    } finally {
      if (fs.existsSync(tmpRaw)) fs.unlinkSync(tmpRaw);
    }
  }

  console.log(JSON.stringify(results, null, 2));
  if (hadError) process.exit(1);
}

main().catch((err) => {
  console.error(JSON.stringify({ error: String(err.message || err) }, null, 2));
  process.exit(1);
});
