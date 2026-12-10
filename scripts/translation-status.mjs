/**
 * Kinyarwanda translation status.
 *
 * Walks the English dictionary and the Kinyarwanda one (src/i18n/rw.ts, which
 * assembles src/i18n/rw/*.ts), plus the article collections, and reports:
 *
 *   - MISSING   keys with no Kinyarwanda value. The type check already makes
 *               these a build error; this is the human-readable list.
 *   - SAME      Kinyarwanda values identical to the English. Most are
 *               deliberate (brand and product names, figures, e-mail
 *               addresses), but each one is listed so a reviewer can confirm.
 *   - ARTICLES  English articles with no Kinyarwanda version.
 *   - SEASON    the Christmas and New Year copy (src/config/season.ts, kept
 *               out of the dictionaries so the season lives in one file) and
 *               its festive safety article, string by string, for review.
 *
 * It also writes docs/translation-checklist.md: every string with its English
 * and Kinyarwanda side by side, which is what a native-speaker review works
 * from.
 *
 *   npm run i18n:status
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = resolve(fileURLToPath(new URL('../', import.meta.url)));

/** Bundle a TS entry to an in-memory ES module and import it. */
async function loadModule(entry, contents) {
  const result = await build({
    stdin: { contents, resolveDir: join(root, 'src/i18n'), sourcefile: entry, loader: 'ts' },
    bundle: true,
    write: false,
    format: 'esm',
    platform: 'neutral',
    logLevel: 'silent',
  });
  const code = result.outputFiles[0].text;
  return import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);
}

const NAMESPACES = ['common', 'home', 'products', 'services', 'companyPages', 'industries', 'solutions', 'seo', 'images'];

const en = await loadModule(
  'en.ts',
  `
  export { common } from './en/common';
  export { home } from './en/home';
  export { products } from './en/products';
  export { services } from './en/services';
  export { companyPages } from './en/company';
  export { industries } from './en/industries';
  export { solutions } from './en/solutions';
  export { seo } from './en/seo';
  export { images } from './en/images';
`,
);
const { rw } = await loadModule('rw-entry.ts', `export { rw } from './rw';`);

/** Every leaf string path in an object tree. */
function leaves(node, prefix = '') {
  if (typeof node === 'string') return [[prefix, node]];
  if (Array.isArray(node)) return node.flatMap((v, i) => leaves(v, `${prefix}[${i}]`));
  if (node && typeof node === 'object') return Object.entries(node).flatMap(([k, v]) => leaves(v, prefix ? `${prefix}.${k}` : k));
  return [];
}

const enMap = new Map(leaves(Object.fromEntries(NAMESPACES.map((n) => [n, en[n]]))));
const rwMap = new Map(leaves(rw));

const missing = [...enMap.keys()].filter((path) => !rwMap.has(path));
const same = [...enMap.entries()].filter(([path, value]) => rwMap.get(path) === value && value.trim() !== '');

/* Articles: one Kinyarwanda file per English file, same slug. */
const enArticles = readdirSync(join(root, 'src/content/articles')).filter((f) => f.endsWith('.md'));
const rwDir = join(root, 'src/content/articles-rw');
const rwArticles = new Set(existsSync(rwDir) ? readdirSync(rwDir).filter((f) => f.endsWith('.md')) : []);
const missingArticles = enArticles.filter((f) => !rwArticles.has(f));

/* The Christmas season: its copy, and its article paired block by block
   (the two files share their structure: same headings, paragraphs and list
   items in the same order). */
const { season } = await loadModule('season-entry.ts', `export { season } from '../config/season';`);
const seasonRw = new Map(leaves(season.copy.rw, 'season'));
const seasonRows = leaves(season.copy.en, 'season')
  .filter(([path]) => !path.endsWith('.icon')) // icon names, not copy
  .map(([path, value]) => [path, value, seasonRw.get(path)]);

function articleBlocks(file) {
  const text = readFileSync(file, 'utf8');
  const [, front = '', body = text] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(text) ?? [];
  const blocks = [];
  for (const key of ['title', 'seoTitle', 'description']) {
    const m = new RegExp(`^${key}:\\s*"(.*)"\\s*$`, 'm').exec(front);
    if (m) blocks.push([key, m[1]]);
  }
  let n = 0;
  for (const chunk of body.split(/\n\s*\n/)) {
    const lines = chunk.trim().split('\n').filter(Boolean);
    if (!lines.length) continue;
    if (lines.every((l) => l.startsWith('- '))) {
      for (const l of lines) blocks.push([`body ${++n} (list item)`, l.slice(2)]);
    } else if (lines[0].startsWith('#')) {
      blocks.push([`body ${++n} (heading)`, lines.join(' ').replace(/^#+\s*/, '')]);
    } else {
      blocks.push([`body ${++n}`, lines.join(' ')]);
    }
  }
  return blocks;
}
const guideFile = `${season.guideSlug}.md`;
const guideEn = articleBlocks(join(root, 'src/content/articles', guideFile));
const guideRw = existsSync(join(rwDir, guideFile)) ? articleBlocks(join(rwDir, guideFile)) : [];

/** A cell shown in full: the season rows are short enough, and a reviewer
    needs every word. */
const fullCell = (text) => String(text ?? '—').replace(/\|/g, '\\|').replace(/\n/g, ' ');

const cell = (text) => {
  const t = String(text).replace(/\|/g, '\\|').replace(/\n/g, ' ');
  return t.length > 220 ? `${t.slice(0, 220)}...` : t;
};

const GROUP_TITLES = {
  common: 'Site chrome (navigation, footer, buttons, forms)',
  home: 'Homepage',
  products: 'Product pages',
  services: 'Service pages',
  companyPages: 'Company, legal and blog pages',
  industries: 'Industry pages',
  solutions: 'Solution pages',
  seo: 'Page titles and meta descriptions (Kinyarwanda pages only)',
  images: 'Image alt text (Kinyarwanda pages only)',
};

const lines = [
  '# Kinyarwanda translation checklist',
  '',
  'Generated by `npm run i18n:status`. Do not edit by hand.',
  '',
  `**Interface: ${enMap.size - missing.length} of ${enMap.size} strings have a Kinyarwanda value. ${missing.length} missing.**`,
  `**Articles: ${enArticles.length - missingArticles.length} of ${enArticles.length} have a Kinyarwanda version.**`,
  '',
  '## Status',
  '',
  'Every string on the site has a Kinyarwanda translation, enforced by the type',
  'checker: `src/i18n/rw.ts` is typed as the complete shape of the English',
  'dictionary, so a string added in English and not in Kinyarwanda fails the build.',
  '',
  'The translations have NOT yet been confirmed by a native speaker. Until they are,',
  'the English version of each legal page (terms of service, privacy policy,',
  'warranty) is the authoritative one. The table below is the review sheet.',
  '',
  '## How to correct a translation',
  '',
  'Edit the value in the matching file under `src/i18n/rw/` (same file name and key',
  'path as the English in `src/i18n/en/`). Articles live in `src/content/articles-rw/`,',
  'one file per English article, same file name. The Christmas season copy is in',
  '`src/config/season.ts` (`copy.rw`). Re-run `npm run i18n:status`.',
  '',
  '## Christmas and New Year season (new, awaiting review)',
  '',
  'Added December 2026. Every Kinyarwanda string the season brings: the greetings bar,',
  'the line above the homepage heading and the homepage section (from',
  '`src/config/season.ts`), then the festive safety article',
  `(\`src/content/articles-rw/${guideFile}\`), which is live all year. All are drafts`,
  'that a native speaker has not yet seen. Noheli = Christmas, Ubunani = New Year’s Day.',
  '',
  '### Season copy',
  '',
  '| Key | English | Kinyarwanda |',
  '| --- | --- | --- |',
  ...seasonRows.map(([path, value, translated]) => `| \`${path}\` | ${fullCell(value)} | ${fullCell(translated)} |`),
  '',
  '### Festive safety article',
  '',
  ...(guideEn.length === guideRw.length
    ? []
    : ['**The two versions no longer have the same number of blocks: pair them by eye.**', '']),
  '| Part | English | Kinyarwanda |',
  '| --- | --- | --- |',
  ...Array.from({ length: Math.max(guideEn.length, guideRw.length) }, (_, i) => {
    const part = (guideEn[i] ?? guideRw[i])[0];
    return `| ${part} | ${fullCell(guideEn[i]?.[1])} | ${fullCell(guideRw[i]?.[1])} |`;
  }),
  '',
];

if (missing.length) {
  lines.push('## Missing', '', '| Key | English |', '| --- | --- |');
  for (const path of missing) lines.push(`| \`${path}\` | ${cell(enMap.get(path))} |`);
  lines.push('');
}

lines.push(
  '## Identical to the English',
  '',
  'Usually deliberate: brand and product names, figures, addresses. Confirm each.',
  '',
  '| Key | Value |',
  '| --- | --- |',
);
for (const [path, value] of same) lines.push(`| \`${path}\` | ${cell(value)} |`);
lines.push('');

if (missingArticles.length) {
  lines.push('## Articles without a Kinyarwanda version', '');
  for (const f of missingArticles) lines.push(`- \`${f}\``);
  lines.push('');
}

lines.push('## Review sheet', '');
const groups = new Map();
for (const [path, value] of enMap) {
  const group = path.split('.')[0];
  if (!groups.has(group)) groups.set(group, []);
  groups.get(group).push([path, value, rwMap.get(path)]);
}
for (const [group, entries] of groups) {
  lines.push(`### ${GROUP_TITLES[group] ?? group}  (${entries.length})`, '');
  lines.push('| Key | English | Kinyarwanda |', '| --- | --- | --- |');
  for (const [path, value, translated] of entries) lines.push(`| \`${path}\` | ${cell(value)} | ${cell(translated ?? '—')} |`);
  lines.push('');
}

mkdirSync(join(root, 'docs'), { recursive: true });
writeFileSync(join(root, 'docs/translation-checklist.md'), lines.join('\n'));

console.log(`Kinyarwanda interface: ${enMap.size - missing.length}/${enMap.size} strings, ${missing.length} missing, ${same.length} identical to English (see checklist).`);
console.log(`Kinyarwanda articles:  ${enArticles.length - missingArticles.length}/${enArticles.length}.`);
console.log(`Christmas season:      ${seasonRows.length} strings, festive article ${guideRw.length}/${guideEn.length} blocks.`);
console.log('\nWritten: docs/translation-checklist.md');
