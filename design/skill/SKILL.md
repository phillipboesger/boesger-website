---
name: boesger-design
description: Applies the Bösger Digital design system (Ocean Bright tokens, Night/Day themes, components, templates) to sites, apps, slides, documents and social images. Use for Bösger look, on-brand, Design Guide.
---

# Bösger Digital design

Source: repo `phillipboesger/boesger-website`, folder `design/` (local clone `~/workspace/boesger-website`, Mac `~/Repositories/boesger/boesger-website`). Read `design/DESIGN.md` first: tokens in the front matter, rules in the body. The human guide is `design/index.html`.

Not for avasis work: avasis uses its Frontify guide (`avasis-styleguide`). Own-brand apps (Kairos, Werkbuch, Daily Board) keep their accent and share everything else.

## Steps

1. Pick the theme from the channel table in DESIGN.md (Night: every website, social, slide covers; Day: every app and tool, documents, slide content).
2. Start from a template in `design/templates/` instead of a blank file. Copy it into the target repo or folder.
3. Use role tokens only: `tokens.css` (`--color-accent`), `tokens.ts`, `BDTokens.swift`, or `tokens.flat.json` for scripts. Never hex in product code.
4. Web: link `fonts.css`, `tokens.css`, `components.css` and set `data-theme` on the root or section. Use the `.bd-*` classes.
5. Icons from `design/icons/` by their Bösger name (`icons.ts` for React/Expo, `BDIcon.swift` for SwiftUI, `svg/` or `sprite.svg` for HTML); logos from `assets/logo/` (`-on-dark` on Night). A missing icon: one line in `icons/icons.json`, then `node design/tools/build-icons.mjs`.
6. Text: English public, German for German clients, sentence case, no em dashes, no apostrophes in Phillip's own texts.
7. Render and look before calling it done: `node design/tools/render.mjs <file>` (templates with `<meta name="bd:size">`, overflow check) or a screenshot at 400px and 1280px.

## Changing the system

Edit `design/tokens/tokens.json`, run `node design/tools/build-tokens.mjs` and `--check` (contrast gate), mirror the values in the DESIGN.md front matter, run `npx @google/design.md lint design/DESIGN.md`, re-render previews. Office templates: `node design/tools/build-office.mjs`. Work on a branch, PR to `main`.
