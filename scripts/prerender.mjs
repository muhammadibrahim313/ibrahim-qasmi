// Puts the text of each page into its HTML file, so it can be read at once, by search engines too, before any script runs.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { pages } from '../.server/server.js';

const EMPTY = '<div id="root"></div>';
for (const [file, html] of Object.entries(pages)) {
  const path = new URL('../dist/' + file, import.meta.url), page = readFileSync(path, 'utf8');
  if (!page.includes(EMPTY)) throw new Error(`${file}: no empty root to fill`);
  writeFileSync(path, page.replace(EMPTY, () => `<div id="root">${html()}</div>`));
  console.log('filled', file);
}
rmSync(new URL('../.server', import.meta.url), { recursive: true });
