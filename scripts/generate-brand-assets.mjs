import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { brandSvg, readBrandPaths, BRAND_VERSION, BRAND_MARKER, IVORY } from './brand-mark.mjs';

const root = process.cwd();
const brandDir = path.join(root, 'public', 'brand');
const paths = await readBrandPaths(root);
async function raster(svg, filepath) {
  await sharp(Buffer.from(svg)).png().toFile(path.join(root, filepath));
}
async function writeSvg(filepath, svg) {
  await fs.writeFile(path.join(root, filepath), svg);
}

// The transparent, three-colour vector is the sole canonical shape. The three
// background variants use identical geometry and colours; 1024px PNGs for social.
for (const [name, background] of [['transparent', null], ['ivory', IVORY], ['white', '#FFFFFF']]) {
  if (name !== 'transparent') await writeSvg(`public/brand/mark-${name}.svg`, brandSvg(paths, { background }));
  await raster(brandSvg(paths, { background, size: 1024 }), `public/brand/mark-${name}.png`);
}
await writeSvg('public/brand/onnellab-symbol.svg', brandSvg(paths));
await writeSvg('public/favicon.svg', brandSvg(paths));
await raster(brandSvg(paths, { size: 32 }), 'public/favicon-32x32.png');

for (const [filepath, size] of [
  ['public/apple-touch-icon.png', 180],
  ['public/brand/ops-mark-180.png', 180],
  ['public/brand/ops-mark-192.png', 192],
  ['public/brand/ops-mark-512.png', 512],
]) {
  await raster(brandSvg(paths, { background: IVORY, size }), filepath);
}
// The encrypted publisher copies these versioned source assets. Preserve the
// sealed dashboard itself, replacing only its public icons.
for (const size of [180, 192, 512]) {
  await fs.copyFile(path.join(brandDir, `ops-mark-${size}.png`),
                    path.join(root, 'public', 'ops', `icon-${size}.png`));
}

// Legacy monochrome endpoints still used by older tooling. Retain the old
// single-outline / 1254 viewBox contract, but never serve the old OL silhouette.
const outline = 'M 627 156.75 A 470.25 470.25 0 1 1 627 1097.25 A 470.25 470.25 0 1 1 627 156.75 Z M 627 289.9875 A 337.0125 337.0125 0 1 0 627 964.0125 A 337.0125 337.0125 0 1 0 627 289.9875 Z';
for (const [name, fill] of Object.entries({ charcoal: '#282723', lilac: '#B5A2DB', 'soft-peach': '#F2C0B1', 'baby-blue': '#AFC8E8' })) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 1254 1254" role="img" aria-label="ONNELLAB"><title>ONNELLAB</title><path d="${outline}" fill="${fill}" fill-rule="evenodd"/></svg>\n`;
  await writeSvg(`public/brand/mark-${name}.svg`, svg);
  await raster(svg, `public/brand/mark-${name}.png`);
}

// Preserve approved social artwork composition, updating only the explicit logo.
const social = await fs.readFile(path.join(root, 'public/social-card.svg'), 'utf8');
if (!social.includes(BRAND_MARKER) || !social.includes(paths)) {
  throw new Error('Approved social-card artwork does not match the curved-ring master');
}
const candidate = await sharp(Buffer.from(social)).png().toBuffer();
const destination = path.join(root, 'public/social-card.png');
let same = false;
try {
  const [current, next] = await Promise.all([
    sharp(destination).ensureAlpha().raw().toBuffer(),
    sharp(candidate).ensureAlpha().raw().toBuffer(),
  ]);
  same = current.equals(next);
} catch { /* rebuild missing or invalid raster */ }
if (!same) await fs.writeFile(destination, candidate);

let refreshed = 0;
async function updateCacheVersions(dir) {
  for (const item of await fs.readdir(dir, { withFileTypes: true })) {
    const filename = path.join(dir, item.name);
    if (item.isDirectory()) await updateCacheVersions(filename);
    else if (item.isFile() && /\.(html|webmanifest)$/.test(filename)) {
      const before = await fs.readFile(filename, 'utf8');
      const after = before.replaceAll('20260712-ol-transparent-v2', BRAND_VERSION)
                          .replaceAll('20261008-open-monogram-v1', BRAND_VERSION);
      if (after !== before) { await fs.writeFile(filename, after); refreshed++; }
    }
  }
}
await updateCacheVersions(path.join(root, 'public'));
console.log(`ONNELLAB curved ring: official backgrounds, header, favicon, Apple/Ops icons, social card; ${refreshed} static cache references refreshed`);
