// After each build: writes a Markdown copy of every page (index.md beside index.html) for AI agents,
// and works out when the words on each page last changed, for the <lastmod> dates in the sitemap.
// The dates are kept in src/data/lastmod.json. Commit that file when a build changes it.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import domino from '@mixmark-io/domino';
import TurndownService from 'turndown';
import { gfm } from 'turndown-plugin-gfm';

const STORE = new URL('../src/data/lastmod.json', import.meta.url);
// Controls and decoration that mean nothing as text.
const SKIP = 'script, style, template, noscript, svg, img, picture, video, button, input, select, textarea, output, form, dialog, nav, [role="listbox"], [aria-hidden="true"]';

const turndown = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', codeBlockStyle: 'fenced' });
turndown.use(gfm);

export function toMarkdown(html) {
  const doc = domino.createDocument(html);
  const url = doc.querySelector('link[rel="canonical"]')?.getAttribute('href');
  const main = doc.querySelector('#main');
  if (!url || !main) return null; // pages kept out of search engines have no canonical address
  const all = (selector) => Array.from(main.querySelectorAll(selector)); // domino's own list cannot always be looped over
  for (const el of all(SKIP)) el.remove();
  for (const a of all('a[href]')) {
    // WhatsApp links lose their long prefilled text here. Links that only held a photo are dropped.
    if (a.textContent.trim()) a.setAttribute('href', new URL(a.getAttribute('href'), url).href.replace(/^(https:\/\/wa\.me\/\d+)\?.*/, '$1'));
    else a.remove();
  }
  // Pieces that only the styling keeps apart need a space, and questions read better as headings.
  for (const el of all('small, span, b, strong, em')) if (el.previousSibling?.nodeType === 1) el.parentNode.insertBefore(doc.createTextNode(' '), el);
  for (const q of all('summary')) {
    const h = doc.createElement('h3');
    h.textContent = q.textContent;
    q.parentNode.replaceChild(h, q);
  }
  const about = doc.querySelector('meta[name="description"]')?.getAttribute('content');
  const text = turndown.turndown(main.innerHTML).replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
  return { url, text: `${text}\n`, head: `---\ntitle: ${JSON.stringify(doc.title)}\ndescription: ${JSON.stringify(about)}\nurl: ${url}\n---\n\n` };
}

export default function agentFiles() {
  const dates = new Map();
  return {
    lastmod: (url) => dates.get(url),
    integration: {
      name: 'agent-files',
      hooks: {
        'astro:build:done': async ({ dir, logger }) => {
          const before = JSON.parse(await readFile(STORE, 'utf8').catch(() => '{}'));
          const after = {};
          const today = new Date().toISOString().slice(0, 10);
          const files = (await readdir(fileURLToPath(dir), { recursive: true })).map((f) => f.replaceAll('\\', '/')).filter((f) => /(^|\/)index\.html$/.test(f)).sort();
          for (const f of files) {
            const page = toMarkdown(await readFile(new URL(f, dir), 'utf8'));
            if (!page) continue;
            await writeFile(new URL(f.replace(/html$/, 'md'), dir), page.head + page.text);
            const path = new URL(page.url).pathname;
            const hash = createHash('sha256').update(page.head + page.text).digest('hex').slice(0, 16);
            after[path] = before[path]?.hash === hash ? before[path] : { date: today, hash };
            dates.set(page.url, after[path].date);
          }
          const text = JSON.stringify(after, null, 2) + '\n';
          if (text !== JSON.stringify(before, null, 2) + '\n') {
            await writeFile(STORE, text);
            logger.info('Page dates changed: commit src/data/lastmod.json.');
          }
          logger.info(`${dates.size} Markdown pages written.`);
        },
      },
    },
  };
}
