// Erzeugt die App-Icons (PNG) aus einer SVG-Vorlage mit Playwright/Chromium.
// Aufruf: npm run icons   (Ergebnis liegt in public/icons/)
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';

// Playwright ist in der Entwicklungsumgebung global installiert (require findet es über NODE_PATH).
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const OUT = new URL('../public/icons/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const PETROL = '#0E5E63';
const CREAM = '#FBF8F3';
const AMBER = '#E0A43A';

// „ES“ aus Linien (unabhängig von Schriftarten) + Tilde wie beim „ñ“ als Akzent.
function glyph(scale = 1) {
  const s = (v) => 256 + (v - 256) * scale;
  const w = 46 * scale;
  return `
    <g fill="none" stroke="${CREAM}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="${s(214)},${s(200)} ${s(120)},${s(200)} ${s(120)},${s(390)} ${s(214)},${s(390)}" />
      <line x1="${s(120)}" y1="${s(295)}" x2="${s(198)}" y2="${s(295)}" />
      <path d="M ${s(384)} ${s(230)} C ${s(369)} ${s(202)}, ${s(284)} ${s(196)}, ${s(282)} ${s(244)} C ${s(280)} ${s(292)}, ${s(390)} ${s(284)}, ${s(390)} ${s(340)} C ${s(390)} ${s(398)}, ${s(294)} ${s(402)}, ${s(276)} ${s(366)}" />
    </g>
    <path d="M ${s(168)} ${s(142)} C ${s(188)} ${s(112)}, ${s(218)} ${s(112)}, ${s(256)} ${s(132)} C ${s(294)} ${s(152)}, ${s(324)} ${s(152)}, ${s(344)} ${s(122)}"
      fill="none" stroke="${AMBER}" stroke-width="${28 * scale}" stroke-linecap="round" />`;
}

const svgRounded = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" rx="112" fill="${PETROL}"/>${glyph(0.92)}</svg>`;
const svgFull = (scale) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <rect width="512" height="512" fill="${PETROL}"/>${glyph(scale)}</svg>`;

writeFileSync(new URL('favicon.svg', OUT), svgRounded);

const targets = [
  { file: 'icon-192.png', size: 192, svg: svgRounded, transparent: true },
  { file: 'icon-512.png', size: 512, svg: svgRounded, transparent: true },
  { file: 'maskable-512.png', size: 512, svg: svgFull(0.7), transparent: false },
  { file: 'apple-touch-icon.png', size: 180, svg: svgFull(0.86), transparent: false },
];

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const t of targets) {
  await page.setViewportSize({ width: t.size, height: t.size });
  await page.setContent(
    `<html><body style="margin:0;background:transparent">${t.svg.replace('<svg ', `<svg width="${t.size}" height="${t.size}" `)}</body></html>`,
  );
  await page.screenshot({ path: new URL(t.file, OUT).pathname, omitBackground: t.transparent });
  console.log('✓', t.file);
}
await browser.close();
