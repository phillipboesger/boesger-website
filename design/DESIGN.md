---
version: alpha  # format version of the DESIGN.md spec, not of this guide (guide 1.0)
name: Bösger Digital
description: >-
  Ocean Bright in two themes. Night (deep ocean, white text, cyan accent) is the
  default for all websites, social graphics and slide covers. Day (white pages,
  navy ink, deep cyan accent) is the default for apps and tools, documents,
  invoices and slide content.
  Geist and Geist Mono, soft round shapes, one primary action per view.
  Guide version 1.0 (2026-12-06). Source of truth: design/tokens/tokens.json.
colors:
  primary: "#62D6FF"
  on-primary: "#0F3358"
  secondary: "#0A6EA6"
  on-secondary: "#FFFFFF"
  tertiary: "#FFC266"
  neutral: "#12385F"
  night-bg: "#12385F"
  night-bg-section: "#174470"
  night-surface: "#1D5183"
  night-surface-raised: "#2E6CA3"
  night-text: "#FFFFFF"
  night-text-body: "#EEF8FF"
  night-text-muted: "#C4DCEF"
  night-accent: "#62D6FF"
  night-accent-hover: "#A8ECFF"
  night-on-accent: "#0F3358"
  night-link: "#BDEEFF"
  night-focus: "#62D6FF"
  night-warm: "#FFC266"
  night-success: "#5EE29A"
  night-warning: "#FFC24B"
  night-danger: "#FFADBC"
  day-bg: "#F2F8FC"
  day-bg-section: "#E2EFFA"
  day-surface: "#FFFFFF"
  day-text: "#0B2A4C"
  day-text-body: "#0F3358"
  day-text-muted: "#4C6B88"
  day-accent: "#0A6EA6"
  day-accent-hover: "#075A8A"
  day-on-accent: "#FFFFFF"
  day-accent-tint: "#E2F6FF"
  day-border: "#C6DCF0"
  day-border-strong: "#6F8EAB"
  day-focus: "#0A6EA6"
  day-success: "#0F7A42"
  day-success-tint: "#E6F7ED"
  day-warning: "#8A5300"
  day-warning-tint: "#FFF4DD"
  day-danger: "#B3213C"
  day-danger-tint: "#FDEAEE"
  ocean-950: "#0B2A4C"
typography:
  headline-display:
    fontFamily: Geist
    fontSize: 64px
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: -0.05em
  headline-lg:
    fontFamily: Geist
    fontSize: 40px
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: -0.04em
  headline-md:
    fontFamily: Geist
    fontSize: 30px
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.03em
  headline-sm:
    fontFamily: Geist
    fontSize: 20px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: -0.02em
  body-lg:
    fontFamily: Geist
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.6
  body-md:
    fontFamily: Geist
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: Geist
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  caption:
    fontFamily: Geist
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.45
  label-caps:
    fontFamily: Geist Mono
    fontSize: 12px
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: 0.12em
  code:
    fontFamily: Geist Mono
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.55
rounded:
  xs: 6px
  sm: 10px
  md: 20px
  lg: 26px
  xl: 34px
  full: 999px
spacing:
  s1: 4px
  s2: 8px
  s3: 12px
  s4: 16px
  s5: 24px
  s6: 32px
  s7: 48px
  s8: 64px
  s9: 96px
  container: 1120px
  hit-min: 44px
  hit-glove: 56px
components:
  button-primary-night:
    backgroundColor: "{colors.night-accent}"
    textColor: "{colors.night-on-accent}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 24px
    height: 44px
  button-primary-night-hover:
    backgroundColor: "{colors.night-accent-hover}"
    textColor: "{colors.night-on-accent}"
  button-primary-day:
    backgroundColor: "{colors.day-accent}"
    textColor: "{colors.day-on-accent}"
    typography: "{typography.body-sm}"
    rounded: "{rounded.full}"
    padding: 24px
    height: 44px
  button-primary-day-hover:
    backgroundColor: "{colors.day-accent-hover}"
    textColor: "{colors.day-on-accent}"
  button-secondary-day:
    backgroundColor: "{colors.day-surface}"
    textColor: "{colors.day-text}"
    rounded: "{rounded.full}"
    height: 44px
  button-danger-day:
    backgroundColor: "{colors.day-surface}"
    textColor: "{colors.day-danger}"
    rounded: "{rounded.full}"
    height: 44px
  input-day:
    backgroundColor: "{colors.day-surface}"
    textColor: "{colors.day-text-body}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 14px
    height: 44px
  input-night:
    backgroundColor: "{colors.night-bg}"
    textColor: "{colors.night-text-body}"
    typography: "{typography.body-md}"
    rounded: "{rounded.sm}"
    padding: 14px
    height: 44px
  card-day:
    backgroundColor: "{colors.day-surface}"
    textColor: "{colors.day-text-body}"
    rounded: "{rounded.md}"
    padding: 24px
  card-night:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.night-text-body}"
    rounded: "{rounded.md}"
    padding: 24px
  tag-day:
    backgroundColor: "{colors.day-accent-tint}"
    textColor: "{colors.day-accent}"
    rounded: "{rounded.full}"
    height: 26px
  badge-success-day:
    backgroundColor: "{colors.day-success-tint}"
    textColor: "{colors.day-success}"
    typography: "{typography.label-caps}"
    rounded: "{rounded.full}"
    height: 22px
  badge-warning-day:
    backgroundColor: "{colors.day-warning-tint}"
    textColor: "{colors.day-warning}"
    rounded: "{rounded.full}"
    height: 22px
  badge-danger-day:
    backgroundColor: "{colors.day-danger-tint}"
    textColor: "{colors.day-danger}"
    rounded: "{rounded.full}"
    height: 22px
  highlight-tag-night:
    backgroundColor: "{colors.night-warm}"
    textColor: "{colors.night-on-accent}"
    rounded: "{rounded.full}"
  dialog-day:
    backgroundColor: "{colors.day-surface}"
    textColor: "{colors.day-text-body}"
    rounded: "{rounded.md}"
    padding: 24px
  toast:
    backgroundColor: "{colors.ocean-950}"
    textColor: "{colors.night-text}"
    rounded: "{rounded.full}"
    height: 48px
  tabbar-day:
    backgroundColor: "{colors.day-surface}"
    textColor: "{colors.day-text-muted}"
    rounded: "{rounded.full}"
    height: 64px
  page-night:
    backgroundColor: "{colors.neutral}"
    textColor: "{colors.night-text-body}"
  section-night:
    backgroundColor: "{colors.night-bg-section}"
    textColor: "{colors.night-text-muted}"
  card-raised-night:
    backgroundColor: "{colors.night-surface-raised}"
    textColor: "{colors.night-text}"
    rounded: "{rounded.md}"
  link-night:
    textColor: "{colors.night-link}"
  focus-ring-night:
    backgroundColor: "{colors.night-focus}"
    width: 2px
  badge-success-night:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.night-success}"
    rounded: "{rounded.full}"
  badge-warning-night:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.night-warning}"
    rounded: "{rounded.full}"
  badge-danger-night:
    backgroundColor: "{colors.night-surface}"
    textColor: "{colors.night-danger}"
    rounded: "{rounded.full}"
  page-day:
    backgroundColor: "{colors.day-bg}"
    textColor: "{colors.day-text-body}"
  section-day:
    backgroundColor: "{colors.day-bg-section}"
    textColor: "{colors.day-text-muted}"
  divider-day:
    backgroundColor: "{colors.day-border}"
    height: 1px
  switch-track-off-day:
    backgroundColor: "{colors.day-border-strong}"
    width: 42px
    height: 24px
  focus-ring-day:
    backgroundColor: "{colors.day-focus}"
    width: 2px
---

# Bösger Digital design system

Rules for everything Bösger Digital ships: boesger.com, the blog polarion.boesger.com,
LinkedIn graphics, product sites, apps, slides, letters, offers and invoices.
The human version with live examples is `design/index.html`. The tokens above mirror
`design/tokens/tokens.json`; when they disagree, `tokens.json` wins.

Files an agent uses:

| Need | File |
|---|---|
| CSS variables, both themes | `design/tokens/tokens.css` (`--color-*`, `--type-*`, `--space-*`, `--radius-*`) |
| Web components | `design/components/components.css` (`.bd-*` classes), `design/components/fonts.css` |
| React, React Native, Expo | `design/tokens/tokens.ts` |
| SwiftUI | `design/tokens/BDTokens.swift` |
| Scripts, Office, raw values | `design/tokens/tokens.flat.json` |
| Starting points | `design/templates/` (web, social, document, email, slides, word) |
| Icons | `design/icons/` (`icons.ts`, `BDIcon.swift`, `svg/`, `sprite.svg`), source list `icons/icons.json` |
| Logos and fonts | `assets/logo/*.svg`, `assets/fonts/` (Geist, Geist Mono) |
| Build and check | `design/tools/build-tokens.mjs`, `build-icons.mjs`, `render.mjs`, `build-office.mjs`, `vendor.mjs` |

Tools need `npm ci --prefix design/tools` once. `render.mjs` uses playwright-core with the
Chromium at `CHROMIUM_PATH` (default `/usr/bin/chromium`).

### Using it in another repo

The website repo `phillipboesger/boesger-website` (branch `main`) is the only source; never
edit a copy.

1. From a checkout of that repo run `node design/tools/vendor.mjs <target-repo>/brand`. It writes
   a flat copy: `tokens.css`, `components.css`, `fonts.css`, `fonts/`, `logo/`, `icons/`, `tokens.ts`,
   `BDTokens.swift`, `tokens.flat.json`, plus `VENDORED.md` with the source commit. Commit the copy
   in the target repo; re-run the command to update it.
2. HTML: link `brand/fonts.css`, `brand/tokens.css`, `brand/components.css` in that order and put
   `class="bd"` on `<body>` (the base text styles of `components.css` hang on `.bd`).
3. A template copied from `design/templates/` links `../../components/`, `../../tokens/` and
   `../../../assets/logo/`: point those links at `brand/`, `brand/` and `brand/logo/`.
4. Expo and React Native import `brand/tokens.ts` and `brand/icons/icons.ts`. SwiftUI targets add
   `brand/BDTokens.swift` and `brand/icons/BDIcon.swift`.

Inside the website repo, link the files in place.

## Overview

Calm, competent, personal. The brand of a freelance AI and Polarion consultant: technical
depth without hype, warm without being playful. Five principles decide every case
the rules do not cover:

1. **Calm over loud.** Soft shapes, quiet motion, one accent colour per view.
2. **One main action.** At most one filled primary button per view.
3. **Readable first.** WCAG 2.2 AA for every token pair the components use, checked by script.
4. **Two themes, one brand.** Night is the stage, Day is the workplace.
5. **Tokens, not taste.** No hex values in product code; use the role tokens.

Pick the theme by channel before writing anything:

| Channel | Theme |
|---|---|
| Websites and product sites (whole page, the default for every site), LinkedIn post and link image, blog hero (also used as the OG card), slide covers and section slides, LinkedIn banner | Night |
| Apps, tools and admin screens (the default for every development; a Night mode is optional), blog figures inside articles, documents (letter, offer, invoice), slide content, email signature | Day |

In HTML set `data-theme="night"` or `data-theme="day"` on the root or on a section.
Themes nest: a Day section inside a Night page works. A root without `data-theme` renders Night,
so every app and tool sets `data-theme="day"` on `<html>`. Native apps use `color.day` (TS) or
`BD.Day` (Swift) unless the user switches to Night.

Brand architecture:

- **Master brand Bösger Digital**: full logo, Ocean Bright, Night stage.
- **Endorsed products** (polarion-mcp, polarion-docker, Polarion Code Editor): master palette,
  a mono letter mark in a rounded square, "Built by Bösger Digital" in the footer.
- **Own-brand apps** (Kairos, Werkbuch, Daily Board): keep their own name, icon and accent;
  share spacing, radius, semantic colours, contrast tests and interaction patterns.

## Colors

Ocean Bright. Use role names (`--color-accent`), never primitives or hex in product UI.

- **Night accent, Primary (#62D6FF):** bright cyan for actions, links and highlights on the
  ocean ground. Text on it is navy `on-primary` (#0F3358), never white.
- **Day accent, Secondary (#0A6EA6):** deep cyan for actions and links on white. Raw cyan
  #62D6FF on white is 1.7:1 and is never used as text or a button fill on Day.
- **Warm highlight, Tertiary (#FFC266):** amber, at most one element per view on Night
  (a "New post" tag, a quote credit). Never a warning colour, never on Day text.
- **Neutral (#12385F):** the Night ground. Night sections step lighter for depth:
  bg #12385F, section #174470, surface #1D5183.
- **Day ground:** pale ocean #F2F8FC behind white #FFFFFF cards; ink #0B2A4C for headings,
  #0F3358 for body, #4C6B88 for muted text.
- **Status:** success, warning and danger each have a text colour and a tint. On Day use
  the dark text colour on its tint. Status is never shown by colour alone: add an icon and a word.
- **Logo cyan (#01BFFB):** exists only inside the logo files. Never for UI or text.
- **Gradients:** only the Night stage background (radial ocean glow) and the one stage
  button (`.bd-btn--primary.bd-btn--stage`, cyan to blue). Nothing else.

Rough ratio on Night: ocean 68%, white text 20%, cyan 9%, amber 3% or less.
On Day: white and pale 76%, ink 18%, deep cyan 6%.

`node design/tools/build-tokens.mjs --check` fails when any listed text pair drops below
4.5:1 or a focus or control-outline pair below 3:1 (59 pairs: text on page, surface and
tint fills, outlines, focus; all pass today). A component that puts text on a new
background token adds that pair to `pairs` in the build script.

## Typography

Geist for all text, Geist Mono for labels, code, numbers in specs and token names.
Both are OFL and self-hosted (`assets/fonts/`). Native apps use the system font
(`--font-app`) so Dynamic Type works: take sizes and weights from `type` in `tokens.ts`
(React Native) or `BD.Text` in `BDTokens.swift` (SwiftUI text styles). For mono roles in
React Native set `fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' })`.
Office files name Geist with Arial as fallback.

- **Headlines:** Geist 800 (display, large) or 700 (medium, small), tight negative tracking,
  sentence case, at most two lines. At most one phrase in the accent colour
  (`<em>` in social templates, `<span class="bd-accent">` on the web).
- **Body:** Geist 400 at 16px, line height 1.6, at most 70 characters per line.
- **Labels and eyebrows:** Geist Mono 600, 12px, uppercase, 0.12em tracking, accent colour
  (`.bd-eyebrow`). Use `.bd-eyebrow--warm` only on Night.
- **Numbers:** tabular figures in tables, prices and stats (`.bd-num`).
- Nothing lighter than 400 on screen, nothing below 12px on screen or 7pt in print.

Sizes per medium:

| Role | Web px | Apps pt (Dynamic Type default) | Documents pt | Slides pt |
|---|---|---|---|---|
| Display | 64 | 34 (largeTitle) | none | 44 to 54 |
| Title, H1 | 40 | 28 (title) | 22 to 24 | 28 to 40 |
| H2 | 30 | 22 (title2) | 14 to 16 | 24 |
| H3 | 20 | 20 (title3) | 10.5 to 12.5 | 20 |
| Body | 16 | 17 (body) | 10 | 18 to 20 |
| Small, table | 14 | 15 (subheadline) | 8 to 9 | 14 |
| Label | 12 | 12 (caption) | 7.5 to 8 | 11 to 12 |

## Layout

A 4px base with nine steps (`--space-1` 4px to `--space-9` 96px). Inside components use
steps 1 to 4, between components 5 and 6, between sections 7 to 9.

- **Web:** mobile first, content container 1120px, side gutter `max(5vw, 16px)`, break points
  640px and 900px. No horizontal scrolling at 320px width or 200% zoom; wide tables scroll
  inside their own wrapper (`.bd-table-wrap`).
- **A4 documents:** margins 18mm top, 20mm left, right and bottom. Logo top left, 42mm wide.
  DIN 5008 address field for window envelopes. Three-column legal footer.
- **Slides:** 16:9 (13.33 x 7.5 in), 0.6in margins, built only from the eight masters in
  `templates/slides/boesger-slides.pptx`. Night for the slides that open, divide and close a
  talk, Day for everything people read:

  | Master | Theme | Use |
  |---|---|---|
  | `BD_TITLE` | Night | cover |
  | `BD_SECTION` | Night | section divider |
  | `BD_CONTENT` | Day | headline plus bullets or one diagram |
  | `BD_TWO_COL` | Day | comparison, before and after |
  | `BD_QUOTE` | Night | one quote or one key number |
  | `BD_IMAGE` | Day | screenshot or photo with a caption |
  | `BD_CLOSING` | Night | thank you, contact |
  | `BD_BLANK` | Day | anything else |

  To fill a deck, open the pptx with python-pptx, delete the sample slides, add slides from
  `prs.slide_layouts` by the master name and fill their placeholders. At most one idea and
  six bullets per content slide; convert the deck to PDF (`soffice --headless --convert-to pdf`)
  and look at every slide before handing over.
- **Social canvases:** keep text in the middle 80%; the logo sits bottom left, the handle bottom right.
- Group with space first, borders second. Align to shared edges.

Canvas sizes and templates (CSS pixels, `render.mjs` exports at 2x; set the size with
`<meta name="bd:size" content="1080x1350">` or `A4`):

| Channel | Size | Theme | Start from |
|---|---|---|---|
| LinkedIn feed post | 1080 x 1350 | Night | `templates/social/linkedin-portrait.html` |
| LinkedIn link preview | 1200 x 627 | Night | `templates/social/linkedin-link.html` |
| LinkedIn carousel (PDF) | 1080 x 1350 per page | Night cover, Day pages | `linkedin-portrait.html` per page (`data-theme="day"` for inner pages); join the page PDFs into one file |
| LinkedIn banner | 1584 x 396 | Night | `linkedin-link.html` with `bd:size` 1584x396; logo left, text in the right two thirds (the profile photo covers the lower left) |
| Ghost feature image, OG card | 1200 x 630 | Night | `templates/social/blog-hero.html` |
| Blog figure in an article | 1200 x 675 | Day | `templates/social/blog-figure.html` |
| Website, product page | container 1120 | Night | `templates/web/starter.html` |
| Letter, offer, report, invoice | A4 | Day | `templates/document/*.html`, `templates/word/boesger-document.docx` |
| Email signature | about 560 wide | Day, inline styles | `templates/email/signature.html` |

Photos of Phillip: `assets/images/about-image.webp` (4:5 portrait, the default) and
`assets/images/off-duty.webp` (personal topics). Crop only, keep the face in the upper third;
never retouch, cut out or generate a photo of him.

## Elevation & Depth

- **Day:** tonal layers. Pale ocean ground, white cards with a faint shadow
  (`--shadow-sm` cards, `--shadow-md` hover, `--shadow-lg` dialogs and toasts).
- **Night:** depth through lighter ocean steps and glass (`--color-surface-glass` with a
  12px backdrop blur and a hairline border), not through shadows. One soft radial light
  source in the stage background (`.bd-stage`, Night only). The stage button carries the one soft blue drop shadow.
- Overlays: scrim `rgba(7, 28, 52, 0.55)` with a slight blur; sheets on mobile, dialogs on desktop.

## Shapes

Soft and round, never sharp.

- Pills (`rounded.full`, `radius.pill` in `tokens.ts` and Swift): buttons, chips, tags, badges, segmented controls, nav, tab bars, toasts.
- 20px (`rounded.md`): cards, dialogs, empty states.
- 10px (`rounded.sm`): inputs, banners, tables, code blocks, screenshots.
- 6px (`rounded.xs`): skeletons, small inner elements. 26px and 34px for large sheets and hero panels.
- **Icons:** only the curated set in `design/icons/` (134 icons, Lucide line icons plus brand
  marks from Simple Icons), always by its Bösger name (`time`, `invoice`, `work-item`), never by
  the library name. Web and documents: `icons/svg/<name>.svg` or `<use href="sprite.svg#bd-<name>">`
  with class `bd-icon`. React and Expo: the `lucide-react` / `lucide-react-native` component from
  `icons.ts`. SwiftUI: `Image(systemName: BDIcon.<name>.symbol)`. Sizes 16 inline, 20 in buttons
  and inputs, 24 default, 32 for empty states; colour is `currentColor`. Icons sit next to a label
  unless the meaning is universal (close, search, back); icon-only buttons get an `aria-label`.
  A missing icon is added as one line in `icons/icons.json`, then `node design/tools/build-icons.mjs`.
  No Material Symbols: there are no native Android apps, Expo apps use lucide-react-native.
  Brand marks (`github`, `ghost`, `instagram`, `youtube`, `calendly`) have no Lucide or SF
  Symbol: in apps render `icons/svg/<name>.svg` (react-native-svg `SvgXml`, or an Xcode asset
  with template rendering).
- **Motif:** the node network (thin cyan lines and dots at half opacity) in a corner of Night
  canvases, never behind text. No other illustration style.
- **Imagery:** real photos of Phillip, real product screenshots with a radius and a soft shadow.
  No stock photos, no AI-generated people, no robots, no glowing brains.
- **Motion:** 150ms hover and press, 200ms toggles, 300ms sheets and dialogs, 600ms marketing
  reveals only. Move things with transform and opacity only; colour fades on hover are fine. Everything stops under
  `prefers-reduced-motion`. No slide-in content, no swipe hints, no bouncing.

## Components

The web reference is `design/components/components.css`; apps rebuild the same look natively
from `tokens.ts` or `BDTokens.swift`. Every component works in both themes through the role
tokens. Markup examples live in `design/index.html` (section Components) and `design/templates/web/starter.html`.

- **Buttons** (`.bd-btn`): `--primary` (one per view), `--secondary` (outline), `--ghost` (text),
  `--danger` (outline) and `--danger-solid` (only inside a confirm dialog). Sizes `--sm` 36px,
  default 44px, `--lg` 52px; `--block` for full width, `--icon` for square icon buttons.
  On Night the hero call to action may add `--stage` (gradient). Busy state: `aria-busy="true"`
  shows a spinner and keeps the width. Disabled: the `disabled` attribute, never only a colour.
  Labels say what happens ("Save entry", "Book a call"), never "OK" or "Submit".
- **Inputs** (`.bd-field` > `.bd-label` + `.bd-input|.bd-select|.bd-textarea` + `.bd-hint|.bd-error`):
  label always visible above the field, 16px text so iOS does not zoom, `aria-invalid="true"`
  plus `.bd-error` text under the field. Checkboxes `.bd-check`, switches `.bd-switch`,
  segmented control `.bd-segmented` with `aria-pressed`.
- **Cards** (`.bd-card`, `--glass` on Night, `--interactive` when the whole card is a link, `--sunk`
  for nested areas). Stats `.bd-stat` with `__value` and `__label`.
- **Chips, tags, badges:** `.bd-tag` for topics, `.bd-badge` (`--success|--warning|--danger|--warm`)
  with `__dot` for status, `.bd-chip` with `aria-pressed` for filters.
- **Feedback:** `.bd-banner` (icon, title, text) for page level messages, `.bd-toast` for short
  confirmations with an Undo action, `.bd-skeleton` for loading over 300ms, `.bd-empty` for
  empty lists (icon, title, one sentence, one action).
- **Overlays:** `.bd-scrim` + `.bd-dialog` (title, body, actions right aligned, cancel as ghost),
  `.bd-sheet` with a grabber on mobile.
- **Navigation:** `.bd-tabs` with `role="tab"` and `aria-selected`, `.bd-nav` glass pill header,
  `.bd-tabbar` floating pill tab bar for apps (3 to 5 items, icon plus label).
- **Data:** `.bd-table` inside `.bd-table-wrap`, numbers right aligned with `.is-num`,
  `.bd-codeblock` for code.
- **Layout helpers:** `.bd-container`, `.bd-section`, `.bd-stack`, `.bd-grid`, `.bd-stage`
  (Night background, only together with `data-theme="night"`), `.bd-accent-bar` (short accent rule under titles).

Native apps (React Native, Expo, SwiftUI) rebuild these recipes with the platform controls:

- **Screen:** background `bg`; content in grouped `surface` cards with `radius.md`, separated by
  1px `borderSubtle` lines inset by `space.s4`. Side padding `space.s4`.
- **Section header:** `type.label` in `textMuted`, uppercase, `space.s6` above, `space.s2` below.
- **List or settings row:** min height `hit.min` (44, `hit.glove` 56 outdoors); padding
  `space.s4` horizontal; leading icon 24 in `textMuted`; title `type.body` in `text`; value or
  subtitle `type.small` in `textMuted`, right aligned; trailing `forward` icon 20 in `textMuted`
  when the row opens a screen. The whole row is the hit area.
- **Switch:** the platform switch; on track `accent`, off track `border`, thumb white. Label left
  in `type.body`, the row is the hit area.
- **Icon button:** 44 x 44 hit area, icon 24 in `text`, pressed background `accentTint` with
  `radius.pill`; always an accessibility label (`accessibilityLabel` / `.accessibilityLabel`).
- **Primary button:** full width at the bottom of a form, height 52, `radius.pill`, fill
  `accent`, text `onAccent` in `type.body` weight 600. One per screen.
- **Cards** in Day apps use a 1px `borderSubtle` border instead of a shadow.

Interaction patterns (from Kairos and Werkbuch):

- Undo instead of confirm. A confirm dialog only for actions that cannot be undone.
- Validate on leave, show the error under the field with what to do next.
- Details and "Why this?" open in a sheet on mobile, a dialog on desktop.
- Hit areas at least 44px, 56px for gloves and outdoor use; visual size may be smaller.
- No hint texts that explain the UI. If it needs a hint, fix the UI.
- A screen is done when its screenshot matches the mockup in each theme it supports, at phone width.

## Do's and Don'ts

- Do use role tokens (`var(--color-accent)`, `color.day.accent`, `BD.Day.accent`); don't write hex or primitives in product UI.
- Do pick Night or Day from the channel table before writing markup: websites Night, apps and tools Day.
- Do take icons from `design/icons/` by their Bösger name; don't import other icon sets.
- Do keep one filled primary button per view; don't style destructive actions as primary.
- Do use #0A6EA6 for accents on white; don't put #62D6FF text or fills on white.
- Do use amber only as one highlight on Night; don't use it for warnings.
- Do add an icon and a word to every status colour.
- Do use the SVG logo files in `assets/logo/` unchanged: `boesger-digital-logo.svg` on white and Day, `-on-dark.svg` on Night, `-white.svg` and `-black.svg` for one-colour use (same for `-icon`). Set the height, never the width; don't recolour, filter, stretch, outline or rebuild the wordmark in Geist.
- Do keep the logo's clear space (half the icon height) and minimum size (wordmark 28px tall on screen, the website header uses 29px; 30mm wide in print; icon 16px). PNG logos in `assets/images/` only where SVG is unreliable: email signature, Office files, app stores.
- Do write English for public channels and German for German clients and the German apps (du in apps, Sie in formal documents unless the client uses du).
- Do format German documents as German: `lang="de"`, labels like Angebot, Rechnung, Angebotsdatum, Leistungszeitraum, Gültig bis, Netto, USt. 19 %, Gesamtbetrag; amounts `1.824,00 €`; dates `30.11.2026` in tables and meta, `30. November 2026` in running text (`Intl` with `de-DE`). Copy the English template and translate every label.
- Do take sender, VAT ID and bank details from `issuer` in `time-reports/customers.json` of the private repo `phillipboesger/business`; never invent them, never put real ones into this public repo. Write the finished file outside the repo: `node design/tools/render.mjs <file> --out <path>.pdf`.
- Do write sentence case and concrete numbers ("35 s instead of 54 s"); don't use superlatives or "revolutionary", "unlock", "seamless", "leverage".
- Don't use em dashes. In Phillip's own texts don't use apostrophes: write the full form and rephrase possessives.
- Don't add slide-in animations, swipe hints, stock photos or AI-generated people.
- Do render and look at the result before calling a visual task done: `node design/tools/render.mjs <file>` for templates, a screenshot at 400px and 1280px for pages.
- Do run `node design/tools/build-tokens.mjs` after editing `tokens.json`, then `--check`, then update this front matter.
