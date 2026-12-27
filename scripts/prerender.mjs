// Puts the page text and structured data into dist/index.html, so search engines can read it without running JavaScript.
import { readFile, writeFile, rm } from 'node:fs/promises';
import { render, schema } from '../dist-ssr/entry-server.js';

const file = new URL('../dist/index.html', import.meta.url);
const json = JSON.stringify(schema('https://nishutech.in/')).replace(/</g, '\\u003c');
const html = (await readFile(file, 'utf8'))
  .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`)
  .replace('</head>', () => `<script type="application/ld+json">${json}</script>\n  </head>`);
await writeFile(file, html);
await rm(new URL('../dist-ssr', import.meta.url), { recursive: true, force: true });
