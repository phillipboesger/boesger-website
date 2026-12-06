// Generates the Bösger Digital Office templates from design/tokens/tokens.flat.json.
// Usage: cd design/tools && node build-office.mjs
// Outputs: design/templates/slides/boesger-slides.pptx (8 masters, 8 samples)
//          design/templates/word/boesger-document.docx (A4, paragraph styles, sample)
// Colours are read from tokens only; dependencies come from design/tools/node_modules.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import PptxGenJS from 'pptxgenjs';
import {
  Document, Packer, Paragraph, TextRun, ImageRun, Header, Footer, Table, TableRow,
  TableCell, WidthType, BorderStyle, ShadingType, AlignmentType, LevelFormat,
  TabStopType, PageNumber, Tab, ExternalHyperlink, UnderlineType,
} from 'docx';

const toPath = (rel) => fileURLToPath(new URL(rel, import.meta.url));
const TOKENS = JSON.parse(readFileSync(toPath('../tokens/tokens.flat.json'), 'utf8'));
const ASSETS = '../../assets/images/';
const PPTX_OUT = toPath('../templates/slides/boesger-slides.pptx');
const DOCX_OUT = toPath('../templates/word/boesger-document.docx');

// Resolve a dotted token path such as "night.accent" or "primitives.ocean-950" to an Office hex.
function col(ref) {
  const value = ref.split('.').reduce((node, key) => node?.[key], TOKENS);
  if (typeof value !== 'string' || !/^#[0-9A-Fa-f]{6}$/.test(value)) {
    throw new Error(`Token ${ref} is not a solid hex colour`);
  }
  return value.slice(1).toUpperCase();
}

const SANS = 'Geist';
const MONO = 'Geist Mono';
const N = {
  bg: col('night.bg'), bgSection: col('night.bg-section'), text: col('night.text'),
  muted: col('night.text-muted'), accent: col('night.accent'), warm: col('night.warm'),
};
const D = {
  white: col('primitives.white'), ink: col('primitives.ocean-950'), tint: col('primitives.ocean-100'),
  body: col('day.text-body'), muted: col('day.text-muted'), accent: col('day.accent'),
  link: col('day.link'), border: col('day.border-subtle'),
};
const ICON_CYAN = toPath(ASSETS + 'brand-icon-cyan.png');
const WORDMARK = toPath(ASSETS + 'boesger-digital-wordmark.png');
const WORDMARK_RATIO = 154 / 435;

// ---------------------------------------------------------------- PowerPoint
const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE';
pptx.author = 'Bösger Digital';
pptx.company = 'Bösger Digital';
pptx.theme = { headFontFace: SANS, bodyFontFace: SANS };

const ph = (name, type, x, y, w, h, options, text = '') => ({
  placeholder: { options: { name, type, x, y, w, h, ...options }, text },
});
const txt = (text, x, y, w, h, options) => ({ text: { text, options: { x, y, w, h, margin: 0, ...options } } });
const bar = (x, y, w, h, color) => ({ rect: { x, y, w, h, fill: { color } } });
const wordmark = (x, y, w) => ({ image: { path: WORDMARK, x, y, w, h: w * WORDMARK_RATIO } });

const nightFooter = txt('Phillip Bösger · Bösger Digital', 0.6, 6.8, 8, 0.3,
  { fontFace: SANS, fontSize: 11, color: N.muted, valign: 'middle' });
const dayChrome = [
  { image: { path: ICON_CYAN, x: 0.6, y: 6.95, w: 0.3, h: 0.3 } },
  txt('Bösger Digital', 0.98, 6.95, 3, 0.3, { fontFace: SANS, fontSize: 10, color: D.muted, valign: 'middle' }),
];
const dayNumber = { x: 11.7, y: 6.95, w: 1.0, h: 0.3, fontFace: SANS, fontSize: 10, color: D.muted, align: 'right' };
const dayHead = (withTitle = true) => [
  ph('eyebrow', 'body', 0.6, 0.45, 12.1, 0.3,
    { fontFace: MONO, fontSize: 11, color: D.accent, charSpacing: 2 }, 'EYEBROW'),
  ...(withTitle ? [
    ph('title', 'title', 0.6, 0.7, 12.1, 0.7, { fontFace: SANS, fontSize: 28, bold: true, color: D.ink }, 'Slide title'),
  ] : []),
  bar(0.6, 1.45, 0.8, 0.05, D.accent),
];
const dayMaster = (title, objects, extra = {}) => pptx.defineSlideMaster({
  title, background: { color: D.white }, slideNumber: dayNumber, objects: [...dayHead(), ...objects, ...dayChrome], ...extra,
});

pptx.defineSlideMaster({
  title: 'BD_TITLE', background: { color: N.bg },
  objects: [
    wordmark(0.6, 0.5, 2.2),
    ph('eyebrow', 'body', 0.6, 2.4, 11, 0.35, { fontFace: MONO, fontSize: 12, color: N.accent, charSpacing: 2 }, 'EYEBROW'),
    ph('title', 'title', 0.6, 2.8, 9, 1.2, { fontFace: SANS, fontSize: 44, bold: true, color: N.text }, 'Title'),
    ph('subtitle', 'body', 0.6, 4.4, 9, 1.0, { fontFace: SANS, fontSize: 20, color: N.muted }, 'Subtitle'),
    bar(0.6, 4.15, 1.2, 0.07, N.accent),
    nightFooter,
  ],
});
pptx.defineSlideMaster({
  title: 'BD_SECTION', background: { color: N.bgSection },
  objects: [
    ph('number', 'body', 0.6, 2.6, 6, 0.5, { fontFace: MONO, fontSize: 20, color: N.accent }, '01'),
    ph('title', 'title', 0.6, 3.0, 11, 1.2, { fontFace: SANS, fontSize: 40, bold: true, color: N.text }, 'Section title'),
  ],
});
dayMaster('BD_CONTENT', [
  ph('body', 'body', 0.6, 1.75, 12.1, 4.8, { fontFace: SANS, fontSize: 18, color: D.body }, 'Body text'),
]);
dayMaster('BD_TWO_COL', [
  ph('left', 'body', 0.6, 1.75, 5.9, 4.8, { fontFace: SANS, fontSize: 18, color: D.body }, 'Left column'),
  ph('right', 'body', 6.8, 1.75, 5.9, 4.8, { fontFace: SANS, fontSize: 18, color: D.body }, 'Right column'),
]);
pptx.defineSlideMaster({
  title: 'BD_QUOTE', background: { color: N.bg },
  objects: [
    txt('“', 0.6, 1.2, 1.5, 1.5, { fontFace: SANS, fontSize: 96, color: N.accent }),
    ph('quote', 'body', 0.6, 2.4, 11, 2.4, { fontFace: SANS, fontSize: 32, color: N.text }, 'Quote text'),
    ph('attribution', 'body', 0.6, 5.2, 11, 0.5, { fontFace: SANS, fontSize: 14, color: N.warm }, 'Attribution'),
  ],
});
dayMaster('BD_IMAGE', [
  ph('body', 'body', 0.6, 1.75, 5.0, 4.8, { fontFace: SANS, fontSize: 18, color: D.body }, 'Body text'),
  ph('picture', 'pic', 6.0, 1.75, 6.73, 4.8, {}),
]);
pptx.defineSlideMaster({
  title: 'BD_CLOSING', background: { color: N.bg },
  objects: [
    bar(0.6, 2.3, 1.2, 0.07, N.accent),
    ph('title', 'title', 0.6, 2.6, 11, 1.0, { fontFace: SANS, fontSize: 44, bold: true, color: N.text }, 'Thank you.'),
    ph('body', 'body', 0.6, 3.7, 11, 1.2, { fontFace: SANS, fontSize: 18, color: N.muted }, 'Contact lines'),
    wordmark(0.6, 6.1, 2.2),
  ],
});
dayMaster('BD_BLANK', []);

const sample = (master, build) => build(pptx.addSlide({ masterName: master }));
const DAY_TITLE = 'AI ENABLEMENT · POLARION';
sample('BD_TITLE', (s) => {
  s.addText('AI ENABLEMENT · POLARION', { placeholder: 'eyebrow' });
  s.addText('More AI, less manual work.', { placeholder: 'title' });
  s.addText('Bösger Digital · Polarion ALM', { placeholder: 'subtitle' });
});
sample('BD_SECTION', (s) => {
  s.addText('01', { placeholder: 'number' });
  s.addText('Where we start', { placeholder: 'title' });
});
sample('BD_CONTENT', (s) => {
  s.addText(DAY_TITLE, { placeholder: 'eyebrow' });
  s.addText('Where AI saves time in Polarion', { placeholder: 'title' });
  s.addText([
    'Draft requirements from existing work items',
    'Summarise test results and failed runs',
    'Find duplicate and stale issues faster',
    'Keep traceability links up to date',
  ].map((text) => ({ text, options: { bullet: true, breakLine: true } })), { placeholder: 'body' });
});
sample('BD_TWO_COL', (s) => {
  s.addText(DAY_TITLE, { placeholder: 'eyebrow' });
  s.addText('How the work changes', { placeholder: 'title' });
  s.addText([
    { text: 'Today', options: { bold: true, breakLine: true } },
    { text: 'Manual triage of every work item', options: { bullet: true, breakLine: true } },
    { text: 'Reports built by hand each sprint', options: { bullet: true, breakLine: true } },
  ], { placeholder: 'left' });
  s.addText([
    { text: 'With AI', options: { bold: true, breakLine: true } },
    { text: 'Assisted triage with a clear review step', options: { bullet: true, breakLine: true } },
    { text: 'Drafted reports that teams check and send', options: { bullet: true, breakLine: true } },
  ], { placeholder: 'right' });
});
sample('BD_QUOTE', (s) => {
  s.addText('Calm software is software people trust.', { placeholder: 'quote' });
  s.addText('Phillip Bösger', { placeholder: 'attribution' });
});
sample('BD_IMAGE', (s) => {
  s.addText(DAY_TITLE, { placeholder: 'eyebrow' });
  s.addText('Ready for the next step?', { placeholder: 'title' });
  s.addText('Short text beside the picture explains the visual in one or two sentences.', { placeholder: 'body' });
});
sample('BD_CLOSING', (s) => {
  s.addText('Thank you.', { placeholder: 'title' });
  s.addText('boesger.com · linkedin.com/in/phillipboesger', { placeholder: 'body' });
});
sample('BD_BLANK', () => {});

// ---------------------------------------------------------------- Word
const TEXT_W = 9638; // A4 width 11906 minus 2 x 20 mm margins, in twips
const run = (text, extra = {}) => new TextRun({ text, ...extra });
const para = (style, children, extra = {}) => new Paragraph({ style, children, ...extra });
const link = (text, url) => new ExternalHyperlink({ link: url, children: [run(text, { style: 'Hyperlink' })] });

const NONE = { style: BorderStyle.NONE, size: 0, color: 'auto' };
const rule = { style: BorderStyle.SINGLE, size: 4, color: D.border };
const tableCell = (text, { width, right = false, bold = false, header = false, total = false }) => new TableCell({
  width: { size: width, type: WidthType.DXA },
  shading: header ? { fill: D.tint, type: ShadingType.CLEAR, color: 'auto' } : undefined,
  margins: { top: 57, bottom: 57, left: 113, right: 113 },
  borders: { top: NONE, left: NONE, right: NONE, bottom: rule },
  children: [new Paragraph({
    alignment: right ? AlignmentType.RIGHT : AlignmentType.LEFT,
    spacing: { before: 0, after: 0, line: 276 },
    children: [run(text, { bold: bold || header, color: header ? D.ink : D.body, size: 20 })],
  })],
});
const COLS = [4638, 1500, 1800, 1700];
const ROWS = [
  ['AI enablement workshop', '2', '€ 1,200.00', '€ 2,400.00'],
  ['Polarion automation sprint', '3', '€ 1,600.00', '€ 4,800.00'],
  ['Handover and documentation', '1', '€ 1,200.00', '€ 1,200.00'],
];
const invoiceTable = new Table({
  width: { size: TEXT_W, type: WidthType.DXA },
  columnWidths: COLS,
  borders: { top: NONE, bottom: NONE, left: NONE, right: NONE, insideHorizontal: NONE, insideVertical: NONE },
  rows: [
    new TableRow({ tableHeader: true, children: ['Item', 'Days', 'Rate', 'Amount'].map((t, i) =>
      tableCell(t, { width: COLS[i], right: i > 0, header: true })) }),
    ...ROWS.map((cells) => new TableRow({ children: cells.map((t, i) =>
      tableCell(t, { width: COLS[i], right: i > 0 })) })),
    new TableRow({ children: ['Total', '6', '', '€ 8,400.00'].map((t, i) =>
      tableCell(t, { width: COLS[i], right: i > 0, bold: true, total: true })) }),
  ],
});

const doc = new Document({
  creator: 'Bösger Digital',
  title: 'Bösger Digital document template',
  styles: {
    // Title, Heading1-3 and Hyperlink override docx built-ins via `default`, so no duplicate styleIds are written.
    default: {
      document: { run: { font: SANS, size: 20, color: D.body } },
      title: { run: { font: SANS, size: 48, bold: true, color: D.ink }, paragraph: { spacing: { before: 0, after: 80 } } },
      heading1: { run: { font: SANS, size: 32, bold: true, color: D.ink },
        paragraph: { keepNext: true, keepLines: true, outlineLevel: 0, spacing: { before: 360, after: 120 } } },
      heading2: { run: { font: SANS, size: 25, bold: true, color: D.body },
        paragraph: { keepNext: true, keepLines: true, outlineLevel: 1, spacing: { before: 280, after: 80 } } },
      heading3: { run: { font: SANS, size: 21, bold: true, color: D.accent },
        paragraph: { keepNext: true, keepLines: true, outlineLevel: 2, spacing: { before: 200, after: 40 } } },
      hyperlink: { run: { color: D.link, underline: { type: UnderlineType.SINGLE } } },
    },
    paragraphStyles: [
      { id: 'Normal', name: 'Normal', quickFormat: true,
        run: { font: SANS, size: 20, color: D.body },
        paragraph: { spacing: { line: 348, after: 120 } } },
      { id: 'Subtitle', name: 'Subtitle', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: SANS, size: 24, color: D.muted },
        paragraph: { spacing: { before: 0, after: 360 } } },
      { id: 'Label', name: 'Label', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: MONO, size: 16, bold: true, color: D.accent, allCaps: true, characterSpacing: 30 },
        paragraph: { spacing: { before: 0, after: 40 } } },
      { id: 'Quote', name: 'Quote', basedOn: 'Normal', next: 'Normal', quickFormat: true,
        run: { font: SANS, size: 22, color: D.body },
        paragraph: {
          indent: { left: 567 }, spacing: { before: 200, after: 200 },
          border: { left: { style: BorderStyle.SINGLE, size: 24, color: D.accent, space: 8 } },
        } },
    ],
  },
  numbering: {
    config: [
      { reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '•',
        alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 360 } } } }] },
      { reference: 'numbers', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.',
        alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 360, hanging: 360 } } } }] },
    ],
  },
  sections: [{
    properties: { page: {
      size: { width: 11906, height: 16838 },
      margin: { top: 1020, bottom: 1134, left: 1134, right: 1134, header: 567, footer: 567 },
    } },
    headers: { default: new Header({ children: [new Paragraph({
      tabStops: [{ type: TabStopType.RIGHT, position: TEXT_W }],
      children: [
        new ImageRun({ type: 'png', data: readFileSync(WORDMARK),
          transformation: { width: 144, height: 51 }, altText: { name: 'Bösger Digital', title: 'Bösger Digital', description: 'Wordmark' } }),
        new TextRun({ children: [new Tab(), 'Document title'], size: 16, color: D.muted }),
      ],
    })] }) },
    footers: { default: new Footer({ children: [new Paragraph({
      tabStops: [{ type: TabStopType.RIGHT, position: TEXT_W }],
      children: [
        run('Bösger Digital · Phillip Bösger · boesger.com', { size: 16, color: D.muted }),
        new TextRun({ children: [new Tab(), 'Page ', PageNumber.CURRENT, ' of ', PageNumber.TOTAL_PAGES], size: 16, color: D.muted }),
      ],
    })] }) },
    children: [
      para('Label', [run('PROPOSAL')]),
      para('Title', [run('AI enablement for your Polarion team')]),
      para('Subtitle', [run('Draft · 6 December 2026')]),
      para('Heading1', [run('Scope and approach')]),
      para('Normal', [run('This proposal describes how Bösger Digital supports your Polarion team with practical AI tools, starting with the work people already do every week.')]),
      para('Normal', [run('Each step is small, reviewed by your team, and measured before the next one starts.')]),
      para('Normal', [run('We focus on three areas:')]),
      para('Normal', [run('Triage of incoming work items')], { numbering: { reference: 'bullets', level: 0 } }),
      para('Normal', [run('Drafting of reports and release notes')], { numbering: { reference: 'bullets', level: 0 } }),
      para('Normal', [run('Traceability checks before reviews')], { numbering: { reference: 'bullets', level: 0 } }),
      para('Normal', [run('Plan the pilot with the team')], { numbering: { reference: 'numbers', level: 0 } }),
      para('Normal', [run('Run the pilot for two sprints')], { numbering: { reference: 'numbers', level: 0 } }),
      para('Normal', [run('Decide on rollout with measured results')], { numbering: { reference: 'numbers', level: 0 } }),
      para('Heading2', [run('Estimate')]),
      invoiceTable,
      para('Quote', [run('Calm software is software people trust.')]),
      para('Heading2', [run('Assumptions')]),
      para('Heading3', [run('Commercial terms')]),
      para('Normal', [run('Rates are per day, excluding VAT. More information is available at '), link('boesger.com', 'https://boesger.com'), run('.')]),
    ],
  }],
});

// ---------------------------------------------------------------- write
mkdirSync(dirname(PPTX_OUT), { recursive: true });
mkdirSync(dirname(DOCX_OUT), { recursive: true });
await pptx.writeFile({ fileName: PPTX_OUT });
writeFileSync(DOCX_OUT, await Packer.toBuffer(doc));
console.log(PPTX_OUT);
console.log(DOCX_OUT);
