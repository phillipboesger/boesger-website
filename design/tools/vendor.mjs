#!/usr/bin/env node
// Copies the Bösger Digital design system into another repo as a flat, self-contained folder,
// so that repo does not need the website repo to use tokens, components, fonts, logo or icons.
// Usage: node design/tools/vendor.mjs <targetDir>
//   Run from anywhere; <targetDir> is resolved against the current directory.
//   Overwrites existing files in <targetDir>, never deletes anything there.
//   Writes <targetDir>/VENDORED.md with the source commit and date.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const target = process.argv[2];
if (!target) {
  console.error('Usage: node design/tools/vendor.mjs <targetDir>');
  process.exit(1);
}
const dest = path.resolve(target);

const copy = (from, to) => {
  fs.mkdirSync(path.dirname(path.join(dest, to)), { recursive: true });
  fs.copyFileSync(path.join(root, from), path.join(dest, to));
};
const copyDir = (from, to) => {
  fs.cpSync(path.join(root, from), path.join(dest, to), { recursive: true });
};

// Flat layout: tokens and components at the top level.
for (const f of ['design/tokens/tokens.css', 'design/tokens/tokens.ts', 'design/tokens/BDTokens.swift', 'design/tokens/tokens.flat.json']) {
  copy(f, path.basename(f));
}
copy('design/components/components.css', 'components.css');

// fonts.css points at assets/fonts/ in the website repo; in the copy the fonts sit in fonts/.
const fontsCss = fs
  .readFileSync(path.join(root, 'design/components/fonts.css'), 'utf8')
  .replaceAll('../../assets/fonts/', 'fonts/');
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, 'fonts.css'), fontsCss);

for (const f of fs.readdirSync(path.join(root, 'assets/fonts'))) copy(path.join('assets/fonts', f), path.join('fonts', f));
for (const f of fs.readdirSync(path.join(root, 'assets/logo'))) {
  if (f.endsWith('.svg')) copy(path.join('assets/logo', f), path.join('logo', f));
}

for (const f of ['design/icons/sprite.svg', 'design/icons/icons.ts', 'design/icons/BDIcon.swift', 'design/icons/LICENSES.md']) {
  copy(f, path.join('icons', path.basename(f)));
}
copyDir('design/icons/svg', 'icons/svg');

const commit = execFileSync('git', ['rev-parse', '--short', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const date = new Date().toISOString();
fs.writeFileSync(
  path.join(dest, 'VENDORED.md'),
  [
    '# Vendored design system',
    '',
    '- Source repo: phillipboesger/boesger-website',
    `- Source commit: ${commit}`,
    `- Date: ${date}`,
    '',
    'Generated copy. Do not edit; re-run node design/tools/vendor.mjs <dir> from the website repo.',
    '',
  ].join('\n'),
);
console.log(`vendored design system (${commit}) to ${dest}`);
