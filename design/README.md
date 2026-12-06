# Bösger Digital design system

One set of tokens, components and templates for everything Bösger Digital ships: boesger.com, the blog, LinkedIn graphics, product sites, apps, slides and documents.

- **People:** open `index.html` in a browser (the full guide with live components and contrast table).
- **AI agents:** read `DESIGN.md` (Google DESIGN.md format: tokens in YAML front matter, rules in prose). The skill draft is `skill/SKILL.md`.

## Layout

| Path | What |
|---|---|
| `tokens/tokens.json` | Source of truth (W3C DTCG 2025.10). Edit only this. |
| `tokens/tokens.css`, `tokens.ts`, `BDTokens.swift`, `tokens.flat.json` | Generated, do not edit. |
| `components/components.css`, `fonts.css` | Web components (`.bd-*`), Geist font faces. |
| `templates/web/` | Website starter page. |
| `templates/social/` | LinkedIn post and link image, blog hero (also the OG card), blog figure. |
| `templates/document/` | A4 letter, offer, invoice (HTML to PDF). |
| `templates/email/` | Email signature (inline styles). |
| `templates/slides/`, `templates/word/` | PowerPoint masters and Word styles (generated). |
| `tools/` | `build-tokens.mjs`, `build-office.mjs`, `render.mjs`. |
| `previews/` | Rendered PNG and PDF of each template. |

## Commands

Run from the repository root. Needs Node 20+; `render.mjs` needs `playwright-core` and a Chromium (`CHROMIUM_PATH`, default `/usr/bin/chromium`).

```sh
node design/tools/build-tokens.mjs           # regenerate token files
node design/tools/build-tokens.mjs --check   # CI (design-check workflow): fails on stale files or a contrast pair below AA
npx @google/design.md lint design/DESIGN.md  # DESIGN.md structure and references
node design/tools/build-office.mjs           # regenerate .pptx and .docx templates
node design/tools/render.mjs [files...]      # render templates to design/previews/, overflow check
```

## Changing something

1. Branch, edit `tokens/tokens.json` (or a component or template).
2. Build, check, lint, render. Look at the previews.
3. Mirror token changes in the `DESIGN.md` front matter and note the change there.
4. PR. Products pick the change up on their next release.

Fonts: Geist and Geist Mono, SIL Open Font License.
