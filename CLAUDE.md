# SEO Blogger Toolkit - Claude Code Skills

## Project Overview

**SEO Blogger Toolkit** pour blogueurs WordPress. 15 skills couvrant l'audit WordPress
via REST API, la redaction assistee d'articles SEO, la publication WordPress, les topic
clusters (pillar + secondaires), l'analyse E-E-A-T, le schema markup, l'optimisation
images, le SEO technique, et le referencement sur les moteurs IA (ChatGPT, Perplexity,
Google AI Overviews).

## Architecture

```
claude-seo/
  CLAUDE.md                          # Project instructions (this file)
  .claude-plugin/
    plugin.json                    # Plugin manifest
    marketplace.json               # Marketplace catalog
  skills/                            # 15 skills
    seo/                           # Main orchestrator
      SKILL.md
      references/                  # On-demand knowledge files
    seo-audit/SKILL.md            # Full site audit with parallel agents
    seo-wordpress/                 # WordPress blog SEO via REST API
      SKILL.md
      references/
    seo-wp-strategy/SKILL.md      # Blog content strategy & editorial calendar
    seo-write-article/SKILL.md    # AI-assisted article writing (SEO + GEO)
    seo-outline-article/SKILL.md  # Article structure planning
    seo-wordpress-publish/SKILL.md # Publish to WordPress via REST API
    seo-brand-voice/SKILL.md      # Brand voice & editorial guidelines
    seo-cluster/                   # Semantic topic clustering
      SKILL.md
      references/
      templates/
    seo-content/SKILL.md          # E-E-A-T and content quality
    seo-page/SKILL.md             # Deep single-page analysis
    seo-schema/SKILL.md           # Schema.org markup
    seo-geo/SKILL.md              # AI search / GEO optimization
    seo-images/SKILL.md           # Image optimization
    seo-technical/SKILL.md        # Technical SEO
  agents/                            # 8 subagents
    seo-technical.md
    seo-content.md
    seo-schema.md
    seo-performance.md
    seo-visual.md
    seo-geo.md
    seo-wordpress.md
    seo-cluster.md
  hooks/
    hooks.json                     # PostToolUse schema validation
    validate-schema.py
  scripts/                           # 10 Python scripts
    wordpress_api.py               # WordPress REST API (read + write + publish)
    wp_content_analyzer.py         # Content deep analyzer (readability, clusters, E-E-A-T)
    georeadiness_analyzer.py       # GEO/AI citation readiness scorer
    llms_txt_generator.py          # llms.txt generator for WordPress
    fetch_page.py                  # Page fetcher with UA rotation
    parse_html.py                  # HTML parser for SEO elements
    pagespeed_check.py             # PageSpeed Insights v5 + CrUX API
    google_report.py               # PDF/HTML report generator
    capture_screenshot.py          # Playwright screenshots
    analyze_visual.py              # Visual analysis helper
  schema/                            # Schema.org JSON-LD templates
  docs/                              # Extended documentation
```

## Commands

| Command | Purpose |
|---------|---------|
| `/seo-audit <url>` | Full site audit with parallel subagents |
| `/seo-wordpress <url>` | WordPress blog SEO audit via REST API |
| `/seo-wp-strategy <url>` | Content strategy & editorial calendar |
| `/seo-write-article <keyword>` | AI-assisted article writing (SEO + GEO optimized) |
| `/seo-outline-article <keyword>` | Article structure planning (H1-H3, sources) |
| `/seo-wordpress-publish <file>` | Publish article to WordPress |
| `/seo-brand-voice` | Define/check brand voice & editorial guidelines |
| `/seo-cluster <seed-keyword>` | Topic clusters (pillar + secondary articles) |
| `/seo-content <url>` | E-E-A-T and content quality analysis |
| `/seo-page <url>` | Deep single-page analysis |
| `/seo-schema <url>` | Schema.org detection, validation, generation |
| `/seo-geo <url>` | AI search / GEO optimization |
| `/seo-images <url>` | Image optimization analysis |
| `/seo-technical <url>` | Technical SEO audit |

## Development Rules

- Keep SKILL.md files under 500 lines / 5000 tokens
- Reference files should be focused and under 200 lines
- Scripts must have docstrings, CLI interface, and JSON output
- Follow kebab-case naming for all skill directories
- Agents invoked via Agent tool, never via Bash
- Python dependencies install into `~/.claude/skills/seo/.venv/`

## Security Rules

- **Never commit credentials**: `.env`, `client_secret*.json`, `oauth-token.json` in `.gitignore`
- **URL validation**: All scripts call `validate_url()` for SSRF protection
- **No hardcoded paths**: Use `os.path.dirname(os.path.abspath(__file__))` for relative paths
- **Config location**: `~/.config/claude-seo/wordpress.json` (user-space, not in repo)

## Key Principles

1. **Blogger-First**: Every skill serves the blog content lifecycle (research → write → audit → publish)
2. **WordPress Native**: REST API integration with Application Password auth
3. **AI-Ready**: GEO optimization for ChatGPT, Perplexity, Google AI Overviews
4. **Pillar Strategy**: Topic clusters with hub-and-spoke architecture

## NovaDecorUSA — Mandatory SEO & RankMath Rules

These rules are permanent and apply automatically to every article generated or updated
for novadecorusa.com, without needing to be restated. They supersede any prior looser
wording on the same points. Full editorial rulebook: `PROMPT_MAITRE.md` (see sections 9,
11 and 12, updated in lockstep with this list).

1. **One dofollow outbound authority link per article** — exactly one outbound link per
   article may be dofollow, to satisfy RankMath's external-link check. Destination must be
   an official, educational, or technical reference (e.g. Wikipedia for material history,
   Pantone / Sherwin-Williams for an exact color reference, an official body or museum) —
   **never** a competing decor/design blog. That link always carries
   `target="_blank" rel="noopener"`. Affiliate or commercial links stay strictly
   `nofollow` / `sponsored`; non-commercial editorial citations beyond the one dofollow
   slot stay `nofollow` as before.
2. **Post title vs. PLAN_EDITORIAL.md** — the WordPress post title (H1 / `post_title`)
   always matches PLAN_EDITORIAL.md exactly, no modification. Numeral/power-word
   optimization is optional and applies only to the RankMath meta title
   (`rank_math_title`), and only if it doesn't distort the subject. Any doubt resolves in
   favor of the plan's exact title.
3. **Keyword density** — no rigid floor. Target a natural 0.6%–1.0% density scaled to word
   count (roughly 6–8 occurrences for a 1500+ word Pillar, 4–5 for a shorter Satellite).
   Never force-stuff to hit a number.
4. **Draft workflow unchanged** — articles continue to be created via the WordPress REST
   API in `draft` status, following the existing integration method (targeted field
   updates only, never clobbering manually-set `status`/`slug`/`featured_media`).
5. **Complete article build in one pass** — every create/update of an article in native
   Gutenberg blocks (`wp:paragraph`, `wp:heading`, `wp:image`, etc.) delivers the full
   structure at once: clean block layout, image frames (`<!-- wp:image -->` with `src=""`
   and a descriptive `alt`), Rank Math SEO elements, and internal links — never a partial
   pass left for a later loop to complete.
6. **Internal links: live URL if published, `LINK-PENDING` if not** — before inserting any
   internal link, check the target's real WordPress status (`context=edit` if needed):
   - `publish` → insert the live URL directly (`https://novadecorusa.com/...`) as a normal
     `<a href="...">` around the anchor text.
   - `draft`, `future` (scheduled), or any other non-public status → disable the link with
     `<!-- LINK-PENDING target="https://novadecorusa.com/TARGET/" -->Anchor text<!-- /LINK-PENDING -->`,
     which keeps the anchor text visible to readers with no clickable link, while preserving
     the exact target URL in the comment for later reactivation. (This is distinct from the
     older `[INTERNAL LINK PLACEHOLDER — ...]` bracket format used in `PROMPT_MAITRE.md` §11
     for a link that has no written anchor text yet; `LINK-PENDING` is for an already-worded
     sentence whose target merely isn't live yet.)
7. **Automatic link reactivation on publish** — whenever an article's status is confirmed
   `publish` (via an API check, or because the user reports it), automatically find every
   `LINK-PENDING` marker targeting that URL across the cluster's Pillar and Satellites and
   replace it with the live `<a href="...">` link — without needing to be asked each time.
