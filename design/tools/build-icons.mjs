#!/usr/bin/env node
// Builds the curated icon set from design/icons/icons.json (the only source).
// Sources: lucide-static (ISC) and simple-icons (CC0), read from design/tools/node_modules.
// Usage: node design/tools/build-icons.mjs [--check]
//   --check  verify outputs are up to date and sources exist, write nothing, exit 1 on problems
// Without --check, writes all outputs and deletes stray files in design/icons/svg/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const toolsDir = path.dirname(fileURLToPath(import.meta.url));
const iconsDir = path.resolve(toolsDir, '../icons');
const svgDir = path.join(iconsDir, 'svg');
const lucideRoot = path.join(toolsDir, 'node_modules/lucide-static');
const simpleRoot = path.join(toolsDir, 'node_modules/simple-icons');
const check = new Set(process.argv.slice(2)).has('--check');

const rel = (p) => path.relative(toolsDir, p);
const problems = [];
const src = JSON.parse(fs.readFileSync(path.join(iconsDir, 'icons.json'), 'utf8'));

// ---------- helpers ----------
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const pascal = (n) => n.split('-').map(cap).join('');
const camel = (n) => {
  const p = pascal(n);
  const c = p.charAt(0).toLowerCase() + p.slice(1);
  return /^\d/.test(c) ? `icon${p}` : c;
};
const SWIFT_KEYWORDS = new Set(['default', 'repeat', 'return', 'class', 'struct', 'for', 'if', 'else', 'case', 'switch', 'do', 'try', 'throw', 'break', 'continue', 'where', 'while', 'import', 'func', 'let', 'var', 'static', 'super', 'self', 'true', 'false', 'nil', 'protocol', 'extension', 'init', 'in', 'is', 'as', 'enum', 'internal', 'private', 'public', 'open', 'throws', 'typealias']);
const swiftCase = (n) => {
  const c = camel(n);
  return SWIFT_KEYWORDS.has(c) ? `icon${pascal(n)}` : c;
};
const tsKey = (n) => (/^[A-Za-z_$][\w$]*$/.test(n) ? n : `'${n}'`);
const tsStr = (s) => `'${String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const LUCIDE_ATTRS = 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
const SIMPLE_ATTRS = 'fill="currentColor"';

const readSrc = (file) => {
  try {
    return fs.readFileSync(file, 'utf8');
  } catch {
    problems.push(`source missing: ${rel(file)}`);
    return null;
  }
};
// Returns the children of the root <svg>, flattened onto one line.
const innerOf = (text, file) => {
  const m = text.match(/<svg\b[^>]*>([\s\S]*)<\/svg>\s*$/);
  if (!m) {
    problems.push(`not an svg file: ${rel(file)}`);
    return '';
  }
  return m[1].replace(/\s*\n\s*/g, ' ').trim();
};

// ---------- validate icons.json ----------
const icons = [];
const names = new Set();
for (const group of src.groups) {
  for (const icon of group.icons) {
    if (!icon.name || !/^[a-z0-9-]+$/.test(icon.name)) problems.push(`invalid name: ${JSON.stringify(icon.name)}`);
    else if (names.has(icon.name)) problems.push(`duplicate name: ${icon.name}`);
    names.add(icon.name);
    if ((icon.lucide === undefined) === (icon.simple === undefined)) {
      problems.push(`${icon.name}: set exactly one of "lucide" or "simple"`);
      continue;
    }
    icons.push({ ...icon, source: icon.lucide !== undefined ? 'lucide' : 'simple', sourceName: icon.lucide ?? icon.simple, group: group.id });
  }
}
const clash = (fn, label) => {
  const m = new Map();
  for (const i of icons) {
    const k = fn(i.name);
    if (m.has(k)) problems.push(`${label} collision: ${m.get(k)} and ${i.name} both become "${k}"`);
    else m.set(k, i.name);
  }
};
clash(swiftCase, 'Swift case');
clash(pascal, 'component name');

// ---------- read sources ----------
const svgOf = new Map(); // name -> standalone svg markup (no license comment)
const fileOf = new Map(); // name -> file text written to svg/<name>.svg
for (const icon of icons) {
  const isLucide = icon.source === 'lucide';
  const file = path.join(isLucide ? lucideRoot : simpleRoot, 'icons', `${icon.sourceName}.svg`);
  const text = readSrc(file);
  if (text === null) continue;
  const inner = innerOf(text, file);
  if (isLucide) {
    const license = text.split('\n')[0];
    if (!license.startsWith('<!--')) problems.push(`missing license line: ${rel(file)}`);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" class="bd-icon" viewBox="0 0 24 24" ${LUCIDE_ATTRS}>${inner}</svg>`;
    svgOf.set(icon.name, svg);
    fileOf.set(icon.name, `${license}\n${svg}\n`);
  } else {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" class="bd-icon" viewBox="0 0 24 24" ${SIMPLE_ATTRS} role="img">${inner}</svg>`;
    svgOf.set(icon.name, svg);
    fileOf.set(icon.name, `${svg}\n`);
  }
}
const licenseLucide = readSrc(path.join(lucideRoot, 'LICENSE'));
const licenseSimple = readSrc(path.join(simpleRoot, 'LICENSE.md'));

if (problems.length) {
  console.error(problems.map((p) => `ERROR ${p}`).join('\n'));
  process.exit(1);
}

// ---------- outputs ----------
const outputs = new Map(); // relative path under design/icons -> content
for (const icon of icons) outputs.set(`svg/${icon.name}.svg`, fileOf.get(icon.name));

const symbol = (icon) => {
  const attrs = icon.source === 'lucide' ? LUCIDE_ATTRS : SIMPLE_ATTRS;
  return `<symbol id="bd-${icon.name}" viewBox="0 0 24 24" ${attrs}>${svgOf.get(icon.name).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</symbol>`;
};
outputs.set(
  'sprite.svg',
  [
    '<!-- Bösger Digital icon sprite. Lucide (ISC) and Simple Icons (CC0). See LICENSES.md. Generated by design/tools/build-icons.mjs. -->',
    '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">',
    ...icons.map(symbol),
    '</svg>',
    '',
  ].join('\n'),
);

const catalog = {
  version: src.sources,
  groups: src.groups.map((g) => ({
    id: g.id,
    label: g.label,
    icons: icons
      .filter((i) => i.group === g.id)
      .map((i) => ({
        name: i.name,
        source: i.source,
        sourceName: i.sourceName,
        sf: i.sf ?? null,
        use: i.use ?? null,
        svg: svgOf.get(i.name),
      })),
  })),
};
outputs.set(
  'catalog.js',
  `// Generated by design/tools/build-icons.mjs. Do not edit; edit design/icons/icons.json instead.\nwindow.BD_ICONS = ${JSON.stringify(catalog, null, 2)};\n`,
);

const lucideIcons = icons.filter((i) => i.source === 'lucide');
const sfIcons = icons.filter((i) => i.sf);
outputs.set(
  'icons.ts',
  [
    '// Generated by design/tools/build-icons.mjs. Do not edit; edit design/icons/icons.json instead.',
    `export type IconName = ${icons.map((i) => tsStr(i.name)).join(' | ')};`,
    '',
    '// lucide-react / lucide-react-native component names (lucide icons only).',
    'export const lucide = {',
    ...lucideIcons.map((i) => `  ${tsKey(i.name)}: ${tsStr(pascal(i.sourceName))},`),
    '} as const;',
    '',
    '// SF Symbol names for SwiftUI-facing use.',
    'export const sf = {',
    ...sfIcons.map((i) => `  ${tsKey(i.name)}: ${tsStr(i.sf)},`),
    '} as const;',
    '',
  ].join('\n'),
);

outputs.set(
  'BDIcon.swift',
  [
    '// Generated by design/tools/build-icons.mjs. Do not edit; edit design/icons/icons.json instead.',
    '// Only icons with an `sf` entry are listed. Use: Image(systemName: BDIcon.time.symbol)',
    '// `symbol` is a property, not a raw value, because two Bösger names may share one SF Symbol.',
    'import Foundation',
    '',
    'enum BDIcon: String, CaseIterable {',
    ...sfIcons.map((i) => `    case ${swiftCase(i.name)} = ${JSON.stringify(i.name)}`),
    '',
    '    var symbol: String {',
    '        switch self {',
    ...sfIcons.map((i) => `        case .${swiftCase(i.name)}: return ${JSON.stringify(i.sf)}`),
    '        }',
    '    }',
    '}',
    '',
  ].join('\n'),
);

const block = (t) => t.replace(/\s+$/, '');
outputs.set(
  'LICENSES.md',
  [
    '# Icon licences',
    '',
    'Generated by design/tools/build-icons.mjs from design/icons/icons.json. Do not edit.',
    '',
    `## Lucide (ISC), lucide-static ${src.sources['lucide-static']}`,
    '',
    '```text',
    block(licenseLucide ?? ''),
    '```',
    '',
    `## Simple Icons (CC0 1.0), simple-icons ${src.sources['simple-icons']}`,
    '',
    '```text',
    block(licenseSimple ?? ''),
    '```',
    '',
    'Trademark: brand marks from Simple Icons are used only to link to the brand\'s own profile or page.',
    '',
  ].join('\n'),
);

// ---------- compare / write ----------
const expected = new Set([...outputs.keys()].map((k) => path.join(iconsDir, k)));
for (const [k, content] of outputs) {
  const file = path.join(iconsDir, k);
  const existing = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : null;
  if (existing === content) continue;
  if (check) problems.push(`${existing === null ? 'missing' : 'stale'}: ${rel(file)} (run node design/tools/build-icons.mjs)`);
  else {
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, content);
  }
}
if (fs.existsSync(svgDir)) {
  for (const f of fs.readdirSync(svgDir)) {
    const file = path.join(svgDir, f);
    if (expected.has(file)) continue;
    if (check) problems.push(`stray file not in icons.json: ${rel(file)}`);
    else fs.unlinkSync(file);
  }
}

if (problems.length) {
  console.error(problems.map((p) => `ERROR ${p}`).join('\n'));
  process.exit(1);
}
console.log(`icons: ${icons.length}`);
