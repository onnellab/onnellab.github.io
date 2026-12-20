import fs from 'node:fs/promises';
import path from 'node:path';
import { readBrandPaths, embeddedBrand, BRAND_MARKER, OLD_BRAND_MARKER } from './brand-mark.mjs';

const root = process.cwd();
const paths = await readBrandPaths(root);
const logo = (x, y, size, height = size) =>
  `${BRAND_MARKER}\n  ${embeddedBrand(paths, x, y, size, height)}`;

async function listSvgs(dir) {
  const files = [];
  for (const item of await fs.readdir(dir, { withFileTypes: true })) {
    const filename = path.join(dir, item.name);
    if (item.isDirectory()) files.push(...await listSvgs(filename));
    else if (item.isFile() && filename.endsWith('.svg')) files.push(filename);
  }
  return files;
}

function branded(svg, filename) {
  if (svg.includes(BRAND_MARKER)) {
    if (!svg.includes(paths)) throw new Error('Stale curved-ring brand: ' + filename);
    return svg;
  }
  // Migrate only the explicit approved legacy logo, preserving position and
  // all article-specific artwork, text, and footer spacing.
  if (svg.includes(OLD_BRAND_MARKER)) {
    const old = /<!-- ONNELLAB approved monogram -->\s*<svg x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)" viewBox="0 0 1254 1254">\s*<path\b[^>]*\/>\s*<\/svg>/;
    if (!old.test(svg)) throw new Error('Unknown legacy brand placement: ' + filename);
    return svg.replace(old, (_, x, y, size, height) => logo(x, y, size, height));
  }
  if (filename.endsWith('social-card.svg')) {
    const footer = '<text x="1048" y="552"';
    if (!svg.includes(footer)) throw new Error('Blog social card footer missing: ' + filename);
    return svg.replace(footer, logo(908, 512, 66) + '\n  <text x="1080" y="552"');
  }
  if (filename.endsWith('workflow-diagram.svg')) {
    for (const [old, replacement, x, y, size] of [
      ['<text x="92" y="588"', '<text x="148" y="588"', 85, 548, 64],
      ['<text x="96" y="584"', '<text x="149" y="584"', 91, 548, 62],
      ['<text x="78" y="586"', '<text x="128" y="586"', 76, 562, 42],
    ]) {
      if (svg.includes(old)) return svg.replace(old, logo(x, y, size) + '\n  ' + replacement);
    }
    throw new Error('Blog workflow footer missing: ' + filename);
  }
  return svg;
}

let changed = 0;
let checked = 0;
for (const filename of await listSvgs(path.join(root, 'public/blog-assets'))) {
  const original = await fs.readFile(filename, 'utf8');
  const updated = branded(original, filename);
  checked++;
  if (updated !== original) { await fs.writeFile(filename, updated); changed++; }
}
console.log(`ONNELLAB blog SVG branding: ${changed} changed, ${checked} inspected`);
