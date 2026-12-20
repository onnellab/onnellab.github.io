import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { readBrandPaths, BRAND_VERSION, BRAND_MARKER, OLD_BRAND_MARKER, IVORY } from './brand-mark.mjs';

const root = process.cwd();
const read = (p) => fs.readFile(path.join(root, p), 'utf8');
const pngDimensions = async (p) => {
  const b = await fs.readFile(path.join(root, p));
  assert.equal(b.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', p);
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
};
const pathMarkup = (svg) => (svg.match(/<path\b[^>]*\/>/g) ?? []).join('');
const pixelAt = async (filename, x = 0, y = 0) => {
  const {data, info} = await sharp(path.join(root, filename)).ensureAlpha().raw().toBuffer({resolveWithObject: true});
  const start = (y * info.width + x) * info.channels;
  return Array.from(data.subarray(start, start + 4));
};
const rgba = (hex) => [...hex.slice(1).match(/../g).map(s => parseInt(s, 16)), 255];

test('the approved three-colour ring has three background variants with identical vector geometry', async () => {
  const original = await readBrandPaths(root);
  for (const [name, background] of [['transparent', null], ['ivory', IVORY], ['white', '#FFFFFF']]) {
    const base = `public/brand/mark-${name}`;
    const svg = await read(base + '.svg');
    assert.equal(pathMarkup(svg), original, base);
    assert.ok(svg.includes('viewBox="0 0 160 160"'), base);
    assert.equal(svg.includes('<rect'), Boolean(background), base);
    if (background) assert.ok(svg.includes(`fill="${background}"`), base);
    assert.deepEqual(await pngDimensions(base + '.png'), [1024, 1024]);
    assert.equal((await pixelAt(base + '.png'))[3], background ? 255 : 0, base);
    if (background) assert.deepEqual(await pixelAt(base + '.png'), rgba(background), base);
    // The exact same background/alpha at the hollow centre; three solid colours on the ring.
    assert.equal((await pixelAt(base + '.png', 512, 512))[3], background ? 255 : 0, base);
    assert.deepEqual(await pixelAt(base + '.png', 182, 512), rgba('#B5A2DB'), base);
    assert.deepEqual(await pixelAt(base + '.png', 842, 512), rgba('#AFC8E8'), base);
    assert.deepEqual(await pixelAt(base + '.png', 512, 842), rgba('#F2C0B1'), base);
  }
});

test('website header and favicon use the same ring; touch and Ops icons retain ivory backdrops', async () => {
  const original = await readBrandPaths(root);
  for (const file of ['public/favicon.svg', 'public/brand/onnellab-symbol.svg']) {
    const svg = await read(file);
    assert.equal(pathMarkup(svg), original);
    assert.ok(!svg.includes('<rect'));
  }
  assert.deepEqual(await pngDimensions('public/favicon-32x32.png'), [32, 32]);
  assert.equal((await pixelAt('public/favicon-32x32.png'))[3], 0);
  assert.deepEqual(await pngDimensions('public/apple-touch-icon.png'), [180, 180]);
  assert.deepEqual(await pixelAt('public/apple-touch-icon.png'), rgba(IVORY));
  for (const n of [180, 192, 512]) {
    const source = `public/brand/ops-mark-${n}.png`;
    const published = `public/ops/icon-${n}.png`;
    assert.deepEqual(await pngDimensions(source), [n, n]);
    assert.deepEqual(await pixelAt(source), rgba(IVORY));
    assert.deepEqual(await fs.readFile(path.join(root, published)),
                     await fs.readFile(path.join(root, source)), published);
  }
});

test('website and static icon cache references use the current version and social card is branded', async () => {
  const entries = await fs.readdir(path.join(root, 'public'));
  assert.ok(!entries.some(e => e.startsWith('favicon-ol-') || e.startsWith('apple-touch-icon-ol-')));
  for (const file of ['src/components/GlobalSiteHeader.astro', 'src/layouts/BaseLayout.astro', 'public/site.webmanifest', 'public/ops/manifest.webmanifest', 'scripts/ops-live/lock.html']) {
    assert.ok((await read(file)).includes(BRAND_VERSION), file);
  }
  const social = await read('public/social-card.svg');
  assert.ok(social.includes(BRAND_MARKER));
  assert.ok(social.includes(await readBrandPaths(root)));
  assert.deepEqual(await pngDimensions('public/social-card.png'), [1200, 630]);
});

async function allSvgs(dir) {
  const out = [];
  for (const e of await fs.readdir(path.join(root, dir), { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...await allSvgs(p));
    else if (p.endsWith('.svg')) out.push(p);
  }
  return out;
}

test('all blog SVGs use the current three-colour mark; paired published social PNGs keep their approved dimensions', async () => {
  const files = await allSvgs('public/blog-assets');
  assert.ok(files.length >= 65);
  const logo = await readBrandPaths(root);
  const pairedTopics = { en: new Set(), ko: new Set() };
  for (const file of files) {
    const text = await read(file);
    assert.ok(text.includes(BRAND_MARKER), file);
    assert.ok(!text.includes(OLD_BRAND_MARKER), file);
    assert.ok(text.includes(logo), file);
    const match = file.match(/^public\/blog-assets\/(en|ko)\/([^/]+)\/workflow-diagram\.svg$/);
    if (match) {
      assert.deepEqual(await pngDimensions(path.join(path.dirname(file), 'social-card.png')), [1200, 675], file);
      pairedTopics[match[1]].add(match[2]);
    }
  }
  assert.ok(pairedTopics.en.size >= 16, 'Approved historical blog diagrams are missing');
  assert.deepEqual([...pairedTopics.en].sort(), [...pairedTopics.ko].sort(),
                   'EN/KO blog diagram topics diverged');
});

test('all remaining static HTML pages use the approved brand cache version', async () => {
  let pages = 0;
  async function inspect(dir) {
    for (const e of await fs.readdir(path.join(root, dir), { withFileTypes: true })) {
      const p = path.join(dir, e.name);
      if (e.isDirectory()) await inspect(p);
      else if (e.isFile() && p.endsWith('.html')) {
        pages++;
        const html = await read(p);
        assert.ok(html.includes('rel="icon"') && html.includes('favicon.svg'), p);
        assert.ok(html.includes(BRAND_VERSION), p);
        assert.ok(!html.includes('20260712-ol-transparent-v2'), p);
        assert.ok(!html.includes('20261008-open-monogram-v1'), p);
      }
    }
  }
  await inspect('public');
  assert.ok(pages > 0, 'Expected public static HTML documents to validate');
});
