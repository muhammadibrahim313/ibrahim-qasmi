// Puts the text of the page into index.html, so it can be read at once, by search engines too, before any script runs.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { html } from '../.server/server.js';

const EMPTY = '<div id="root"></div>', path = new URL('../dist/index.html', import.meta.url), page = readFileSync(path, 'utf8');
if (!page.includes(EMPTY)) throw new Error('no empty root to fill');
writeFileSync(path, page.replace(EMPTY, () => `<div id="root">${html()}</div>`));
rmSync(new URL('../.server', import.meta.url), { recursive: true });
console.log('index.html holds its text');
