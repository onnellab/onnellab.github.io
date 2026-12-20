import fs from 'node:fs/promises';
import path from 'node:path';

export const MASTER_PATH = 'public/brand/mark-transparent.svg';
export const BRAND_VERSION = '20261221-curved-ring-v1';
export const BRAND_MARKER = '<!-- ONNELLAB approved curved ring -->';
export const OLD_BRAND_MARKER = '<!-- ONNELLAB approved monogram -->';
export const IVORY = '#F6F4EF';
export const PALETTE = ['#B5A2DB', '#F2C0B1', '#AFC8E8'];

export async function readBrandPaths(root = process.cwd()) {
  const svg = await fs.readFile(path.join(root, MASTER_PATH), 'utf8');
  const paths = svg.match(/<path\b[^>]*\/>/g) ?? [];
  if (!svg.includes('viewBox="0 0 160 160"') || paths.length !== PALETTE.length ||
      paths.some((p, i) => !p.includes('fill="' + PALETTE[i] + '"')) ||
      svg.includes('<rect')) {
    throw new Error('Invalid approved transparent curved-ring master');
  }
  return paths.join('');
}

export function brandSvg(paths, { background = null, size = 160 } = {}) {
  const bg = background ? `<rect width="160" height="160" fill="${background}"/>` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 160 160" role="img" aria-label="ONNELLAB"><title>ONNELLAB</title>${bg}${paths}</svg>\n`;
}

export function embeddedBrand(paths, x, y, size, height = size) {
  return `<svg x="${x}" y="${y}" width="${size}" height="${height}" viewBox="0 0 160 160">${paths}</svg>`;
}
