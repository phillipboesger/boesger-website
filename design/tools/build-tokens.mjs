#!/usr/bin/env node
// Builds every token output from design/tokens/tokens.json (the only source) and
// fails when a required contrast pair drops below WCAG 2.2 AA.
// Usage: node design/tools/build-tokens.mjs [--check] [--fix]
//   --check  verify outputs are up to date and contrast passes, write nothing
//   --fix    rewrite color `components` from the `hex` field (edit hex by hand, then --fix)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const srcPath = path.join(root, 'tokens/tokens.json');
const args = new Set(process.argv.slice(2));
const src = JSON.parse(fs.readFileSync(srcPath, 'utf8'));

// ---------- read helpers ----------
const get = (p) => p.split('.').reduce((o, k) => o?.[k], src);
const resolve = (v) => {
  while (typeof v === 'string' && /^\{.+\}$/.test(v)) v = get(v.slice(1, -1)).$value;
  return v;
};
const hexOf = (c) => {
  c = resolve(c);
  return c.hex.toUpperCase();
};
// rgb channels come from `hex` (the same source the contrast check uses), never from `components`.
const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const rgba = (c) => {
  c = resolve(c);
  if (c.alpha === undefined || c.alpha === 1) return c.hex.toUpperCase();
  const [r, g, b] = rgbOf(c.hex);
  return `rgba(${r}, ${g}, ${b}, ${c.alpha})`;
};
// Composite a colour token over an opaque background hex (alpha-aware contrast input).
const blend = (c, under) => {
  c = resolve(c);
  if (c.alpha === undefined || c.alpha === 1) return c.hex.toUpperCase();
  const f = rgbOf(c.hex);
  const b = rgbOf(under);
  const mix = f.map((v, i) => Math.round(v * c.alpha + b[i] * (1 - c.alpha)));
  return '#' + mix.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase();
};
const px = (d) => `${d.value}${d.unit}`;
const leaves = (node, prefix = []) =>
  Object.entries(node)
    .filter(([k]) => !k.startsWith('$'))
    .flatMap(([k, v]) => (v && typeof v === 'object' && '$value' in v ? [[[...prefix, k], v]] : leaves(v, [...prefix, k])));

// ---------- --fix ----------
if (args.has('--fix')) {
  for (const [, t] of leaves(src.color)) {
    const v = t.$value;
    if (v && typeof v === 'object' && v.hex) {
      const h = v.hex.replace('#', '');
      v.components = [0, 2, 4].map((i) => +(parseInt(h.slice(i, i + 2), 16) / 255).toFixed(4));
    }
  }
  fs.writeFileSync(srcPath, JSON.stringify(src, null, 2) + '\n');
}

// ---------- contrast check ----------
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
// [foreground, background, minimum] per theme. 4.5 = text, 3 = large text and UI parts.
const pairs = [
  ['text', 'bg', 4.5], ['text-body', 'bg', 4.5], ['text-body', 'surface', 4.5], ['text-muted', 'bg', 4.5],
  ['text-muted', 'surface', 4.5], ['text-muted', 'bg-section', 4.5], ['accent', 'bg', 4.5], ['accent', 'surface', 4.5],
  ['link', 'bg', 4.5], ['link', 'surface', 4.5], ['on-accent', 'accent', 4.5], ['on-accent', 'accent-hover', 4.5],
  ['on-warm', 'warm', 4.5], ['success', 'bg', 4.5], ['success', 'surface', 4.5], ['warning', 'bg', 4.5], ['warning', 'surface', 4.5],
  ['danger', 'bg', 4.5], ['danger', 'surface', 4.5], ['focus', 'bg', 3], ['focus', 'surface', 3],
  // Control outlines (inputs, switch track, secondary button) are UI parts: 3:1 (WCAG 1.4.11).
  ['border-strong', 'bg', 3], ['border-strong', 'surface', 3],
  // Text on tint fills (tag, badge, banner, active tab, selected chip and nav pill).
  ['link', 'accent-tint', 4.5], ['accent', 'accent-tint', 4.5], ['text', 'accent-tint', 4.5],
  ['text-body', 'accent-tint', 4.5], ['text-muted', 'accent-tint', 4.5],
];
const dayOnly = [['success', 'success-tint', 4.5], ['warning', 'warning-tint', 4.5], ['danger', 'danger-tint', 4.5]];
const failures = [];
const report = [];
// Colour consistency: components (used by nothing now, kept for design tools) must agree with hex.
for (const [p, t] of leaves(src.color)) {
  const v = t.$value;
  if (v && typeof v === 'object' && v.hex && v.components) {
    const ok = v.components.length === 3 && v.components.every((x, i) => Math.round(x * 255) === rgbOf(v.hex)[i]);
    if (!ok) failures.push(`color.${p.join('.')}: components disagree with hex ${v.hex} (run --fix)`);
  }
}
for (const theme of ['night', 'day']) {
  const list = theme === 'day' ? [...pairs, ...dayOnly] : pairs;
  // Alpha colours are composited: a translucent bg over the page bg, a translucent fg over the resolved bg.
  const page = hexOf(src.color[theme].bg.$value);
  for (const [fg, bg, min] of list) {
    const bgHex = blend(src.color[theme][bg].$value, page);
    const fgHex = blend(src.color[theme][fg].$value, bgHex);
    const r = ratio(fgHex, bgHex);
    report.push({ theme, fg, bg, ratio: +r.toFixed(2), min });
    if (r < min) failures.push(`${theme}: ${fg} on ${bg} = ${r.toFixed(2)} (< ${min})`);
  }
}

// ---------- outputs ----------
const kebab = (p) => p.join('-');
const header = (c) => `${c} Generated from design/tokens/tokens.json by design/tools/build-tokens.mjs. Do not edit.`;
const primitives = leaves(src.color).filter(([p]) => !['night', 'day'].includes(p[0]));
const semantic = (theme) => leaves(src.color[theme]);
const shadowCss = (s) => {
  const v = s.$value;
  return `${px(v.offsetX)} ${px(v.offsetY)} ${px(v.blur)} ${px(v.spread)} ${rgba(v.color)}`;
};
const family = (k) => src.font.family[k].$value.map((f) => (/\s/.test(f) && !f.includes('-') ? `"${f}"` : f)).join(', ');
const typo = Object.entries(src.typography).filter(([k]) => !k.startsWith('$'));
const famVar = (ref) => (ref.includes('mono') ? 'var(--font-mono)' : 'var(--font-sans)');
// Native type scale: native apps use the system font with Dynamic Type, so each role maps to an
// iOS default text style and its pt size. Weight and line-height ratio come from typography.
const iosType = {
  display: ['largeTitle', 34], h1: ['title', 28], h2: ['title2', 22], h3: ['title3', 20],
  lead: ['title3', 20], body: ['body', 17], small: ['subheadline', 15], caption: ['footnote', 13],
  label: ['caption', 12], code: ['footnote', 13],
};
const swiftWeight = { 400: '.regular', 500: '.medium', 600: '.semibold', 700: '.bold', 800: '.heavy' };
const nativeType = typo.map(([k, t]) => {
  if (!iosType[k]) throw new Error(`typography.${k} has no iOS text style in build-tokens.mjs (iosType)`);
  const v = t.$value;
  const [style, size] = iosType[k];
  const lineHeight = Math.max(Math.round(size * v.lineHeight), size + 2);
  return { role: k, style, size, lineHeight, weight: v.fontWeight, mono: v.fontFamily.includes('mono') };
});

let css = `/* ${header('')} */\n`;
css += `/* Themes: Night (default, brand stage) and Day (documents, apps, admin). Set data-theme="day" on any element. */\n:root {\n`;
for (const [p, t] of primitives) css += `  --${kebab(p)}: ${rgba(t.$value)};\n`;
css += `  --font-sans: ${family('sans')};\n  --font-mono: ${family('mono')};\n  --font-app: ${family('app')};\n`;
for (const [k, t] of Object.entries(src.font.weight).filter(([k]) => !k.startsWith('$'))) css += `  --weight-${k}: ${t.$value};\n`;
for (const [k, t] of typo) {
  const v = t.$value;
  css += `  --type-${k}: ${v.fontWeight} ${v.fontSize.value}px/${v.lineHeight} ${famVar(v.fontFamily)};\n  --tracking-${k}: ${v.letterSpacing.value}em;\n`;
}
for (const g of ['space', 'radius', 'size', 'breakpoint']) for (const [p, t] of leaves(src[g])) css += `  --${g}-${kebab(p)}: ${t.$value.unit === 'rem' ? t.$value.value + 'ch' : px(t.$value)};\n`;
for (const [k, t] of leaves(src.duration)) css += `  --dur-${k}: ${t.$value.value}ms;\n`;
for (const [k, t] of leaves(src.easing)) css += `  --ease-${k}: cubic-bezier(${t.$value.join(', ')});\n`;
css += `}\n`;
const themeBlock = (theme, sel) => {
  let b = `${sel} {\n  color-scheme: ${theme === 'night' ? 'dark' : 'light'};\n`;
  for (const [p, t] of semantic(theme)) b += `  --color-${kebab(p)}: ${rgba(t.$value)};\n`;
  for (const [k, t] of leaves(src.shadow[theme])) b += `  --shadow-${k}: ${shadowCss(t)};\n`;
  if (theme === 'day') b += `  --shadow-glow: none;\n`;
  return b + `}\n`;
};
css += themeBlock('night', ':root,\n[data-theme="night"]');
css += themeBlock('day', '[data-theme="day"]');

const flat = { generated: header('').trim(), primitives: {}, night: {}, day: {}, fonts: {}, typography: {}, space: {}, radius: {} };
for (const [p, t] of primitives) flat.primitives[kebab(p)] = rgba(t.$value);
for (const th of ['night', 'day']) for (const [p, t] of semantic(th)) flat[th][kebab(p)] = rgba(t.$value);
for (const k of ['sans', 'mono', 'app']) flat.fonts[k] = src.font.family[k].$value;
for (const [k, t] of typo) flat.typography[k] = { ...t.$value, fontFamily: t.$value.fontFamily.includes('mono') ? 'Geist Mono' : 'Geist', fontSize: t.$value.fontSize.value, letterSpacing: t.$value.letterSpacing.value };
for (const [p, t] of leaves(src.space)) flat.space[kebab(p)] = t.$value.value;
for (const [p, t] of leaves(src.radius)) flat.radius[kebab(p)] = t.$value.value;

const camel = (s) => s.replace(/-([a-z0-9])/g, (_, c) => c.toUpperCase());
// Hit targets and durations: read from tokens.json (size.hit-*, duration.*).
const hitMin = get('size.hit-min').$value.value;
const hitGlove = get('size.hit-glove').$value.value;
const durations = leaves(src.duration).map(([p, t]) => `${kebab(p)}: ${t.$value.value}`).join(', ');
const tsTheme = (th) => Object.entries(flat[th]).map(([k, v]) => `    ${camel(k)}: '${v}',`).join('\n');
const ts = `// ${header('')}
// React / React Native / TS. Apps use the system font (fonts.app) for Dynamic Type.
export const color = {
  night: {
${tsTheme('night')}
  },
  day: {
${tsTheme('day')}
  },
} as const;
export const space = { ${Object.entries(flat.space).map(([k, v]) => `s${k}: ${v}`).join(', ')} } as const;
export const radius = { ${Object.entries(flat.radius).map(([k, v]) => `${k}: ${v}`).join(', ')} } as const;
export const hit = { min: ${hitMin}, glove: ${hitGlove} } as const;
export const duration = { ${durations} } as const;
export const fonts = { sans: 'Geist', mono: 'Geist Mono', app: 'System' } as const;
// Sizes follow iOS Dynamic Type defaults; for mono roles set fontFamily Platform.select({ ios: 'Menlo', android: 'monospace' }).
export const type = {
${nativeType.map((r) => `  ${r.role}: { fontSize: ${r.size}, lineHeight: ${r.lineHeight}, fontWeight: '${r.weight}', mono: ${r.mono} },`).join('\n')}
} as const;
export type Theme = keyof typeof color;
export type TypeRole = keyof typeof type;
`;

const swiftColor = (hex) => {
  const m = hex.match(/rgba\((\d+), (\d+), (\d+), ([\d.]+)\)/);
  if (m) return `Color(red: ${(m[1] / 255).toFixed(3)}, green: ${(m[2] / 255).toFixed(3)}, blue: ${(m[3] / 255).toFixed(3)}).opacity(${m[4]})`;
  const h = hex.replace('#', '');
  return `Color(hex: 0x${h})`;
};
const swiftTheme = (th) => Object.entries(flat[th]).map(([k, v]) => `        static let ${camel(k)} = ${swiftColor(v)}`).join('\n');
const swift = `// ${header('')}
// SwiftUI. Apps use the system font for Dynamic Type; spacing and radius as CGFloat.
import SwiftUI

enum BD {
    enum Day {
${swiftTheme('day')}
    }
    enum Night {
${swiftTheme('night')}
    }
    enum Space { ${Object.entries(flat.space).map(([k, v]) => `static let s${k}: CGFloat = ${v}`).join('; ')} }
    enum Radius { ${Object.entries(flat.radius).map(([k, v]) => `static let ${k}: CGFloat = ${v}`).join('; ')} }
    enum Hit { static let min: CGFloat = ${hitMin}; static let glove: CGFloat = ${hitGlove} }
    // Each font uses its iOS text style, so Dynamic Type scales it.
    enum Text {
${nativeType.map((r) => `        static let ${r.role} = Font.system(.${r.style}, design: ${r.mono ? '.monospaced' : '.default'}, weight: ${swiftWeight[r.weight]})`).join('\n')}
    }
}

extension Color {
    init(hex: UInt32) {
        self.init(red: Double((hex >> 16) & 0xFF) / 255, green: Double((hex >> 8) & 0xFF) / 255, blue: Double(hex & 0xFF) / 255)
    }
}
`;

const outputs = {
  'tokens/tokens.css': css,
  'tokens/tokens.flat.json': JSON.stringify({ ...flat, contrast: report }, null, 2) + '\n',
  'tokens/tokens.ts': ts,
  'tokens/BDTokens.swift': swift,
};

let stale = [];
for (const [rel, content] of Object.entries(outputs)) {
  const file = path.join(root, rel);
  const current = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  if (current !== content) {
    if (args.has('--check')) stale.push(rel);
    else fs.writeFileSync(file, content);
  }
}

// The docs state the pair count; keep it in step with the gate.
for (const [rel, re] of [['index.html', /(\d+) of (\d+) pairs pass AA/], ['DESIGN.md', /\((\d+) pairs:/]]) {
  const m = fs.readFileSync(path.join(root, rel), 'utf8').match(re);
  if (!m || m.slice(1).some((n) => +n !== report.length)) stale.push(`${rel} (pair count, expected ${report.length})`);
}

console.log(`contrast: ${report.length - failures.length}/${report.length} pairs pass`);
if (failures.length) console.error('CONTRAST FAIL\n  ' + failures.join('\n  '));
if (stale.length) console.error('STALE (run build-tokens.mjs): ' + stale.join(', '));
process.exit(failures.length || stale.length ? 1 : 0);
