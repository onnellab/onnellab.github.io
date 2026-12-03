import fs from 'node:fs';
import path from 'node:path';
import { expect, test } from '@playwright/test';
import {
  allPrivacyAppSlugs,
  getPrivacyPolicyDocument,
  type PolicyDocument
} from '../src/lib/privacy-policy-documents';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const pagesDir = path.join(root, 'src/pages');
const siteUrl = 'https://onnellab.com';
const locales = [
  { code: 'en', suffix: '' }, { code: 'ko', suffix: 'ko/' },
  { code: 'ja', suffix: 'ja/' }, { code: 'zh-Hans', suffix: 'zh-hans/' },
  { code: 'zh-Hant', suffix: 'zh-hant/' }, { code: 'pt-BR', suffix: 'pt-br/' },
  { code: 'de', suffix: 'de/' }, { code: 'fr', suffix: 'fr/' },
  { code: 'es', suffix: 'es/' }
] as const;

type PolicyElement = { tag: string; text: string };
function policyElements(document: PolicyDocument): PolicyElement[] {
  return document.sections.flatMap(section => [
    { tag: 'H3', text: section.title },
    ...section.blocks.flatMap((block): PolicyElement[] => block.kind === 'paragraph'
      ? [{ tag: 'P', text: block.value }]
      : block.items.map(text => ({ tag: 'LI', text })))
  ]);
}

function staticPages(directory: string): string[] {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    if (entry.name.startsWith('_') || entry.name.includes('[')) return [];
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? staticPages(file) : /\.(astro|md|mdx|html)$/.test(entry.name) ? [file] : [];
  });
}

test('static page routes do not compete with public HTML', () => {
  // This site's build.format is directory. Dynamic routes are checked by the built-page tests.
  const conflicts = staticPages(pagesDir).flatMap(file => {
    const stem = path.relative(pagesDir, file).replace(/\.(astro|md|mdx|html)$/, '');
    const output = stem === 'index' || stem.endsWith(`${path.sep}index`)
      ? `${stem}.html` : path.join(stem, 'index.html');
    return fs.existsSync(path.join(publicDir, output)) ? [output] : [];
  });
  expect(conflicts, 'A URL must have one publishing source; public HTML shadows Astro routes.').toEqual([]);
});

test('dynamic app privacy canonical routes have one Astro publishing source', () => {
  for (const entry of ['privacy/[app]/index.astro', 'privacy/[app]/[locale]/index.astro']) {
    expect(fs.existsSync(path.join(pagesDir, entry)), entry).toBe(true);
  }
  const conflicts = allPrivacyAppSlugs.flatMap(app => locales.flatMap(({ suffix }) => {
    const relative = `privacy/${app}/${suffix}index.html`;
    return fs.existsSync(path.join(publicDir, relative)) ? [relative] : [];
  }));
  expect(conflicts, 'Public HTML must not shadow shared dynamic app privacy routes.').toEqual([]);
});

for (const { code, suffix } of locales) {
  const canonical = `/privacy/segra/${suffix}`;
  test(`Segra ${code}: generated canonical preserves its policy source and nine-language contract`, async ({ page, request }) => {
    // EN/KO use app-specific JSON; the other seven use app-specific localized copy.
    const policy = getPrivacyPolicyDocument('segra', code);
    const relative = `${canonical.slice(1)}index.html`;
    expect(fs.existsSync(path.join(publicDir, relative))).toBe(false);
    const built = fs.readFileSync(path.join(root, 'dist', relative));
    const response = await request.get(canonical);
    expect(response.status()).toBe(200);
    expect(await response.body()).toEqual(built);

    await page.goto(canonical);
    const main = page.locator('main.privacy-shell');
    await expect(main).toHaveAttribute('data-app-privacy', 'segra');
    await expect(main).toHaveAttribute('data-policy-locale', code);
    await expect(page.locator('html')).toHaveAttribute('lang', code);
    await expect(page).toHaveTitle(policy.title);
    await expect(main.locator('header h1')).toHaveText(policy.title);
    await expect(main.locator('header .intro')).toHaveText(policy.intro);
    expect(policy.updatedAt).toBe('2026-12-03');
    await expect(main.locator('header time')).toHaveAttribute('datetime', policy.updatedAt);
    await expect(main.locator('header time')).toHaveText(policy.updatedAt);
    await expect(main.locator('h2')).toHaveText(policy.heading);
    await expect(main.locator('.opening')).toHaveText(policy.opening);
    await expect(main.locator('section')).toHaveCount(8);
    const displayed = await main.locator('section h3, section p, section li').evaluateAll(nodes =>
      nodes.map(node => ({ tag: node.tagName, text: node.textContent ?? '' }))
    );
    expect(displayed).toEqual(policyElements(policy));

    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', policy.description);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute('content', `${siteUrl}${canonical}`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${siteUrl}${canonical}`);
    const alternates = await page.locator('link[rel="alternate"][hreflang]').evaluateAll(nodes =>
      nodes.map(node => ({ lang: node.getAttribute('hreflang'), href: node.getAttribute('href') }))
    );
    expect(alternates).toEqual([
      ...locales.map(locale => ({ lang: locale.code, href: `${siteUrl}/privacy/segra/${locale.suffix}` })),
      { lang: 'x-default', href: `${siteUrl}/privacy/segra/` }
    ]);
    await expect(page.locator('[data-site-header] [data-locale-choice]')).toHaveCount(9);
    for (const locale of locales) {
      const link = page.locator(`[data-site-header] [data-locale-choice="${locale.code}"]`);
      await expect(link).toHaveAttribute('href', `/privacy/segra/${locale.suffix}`);
      await expect(link).toHaveAttribute('hreflang', locale.code);
    }
    const sitemapResponse = await request.get('/sitemap.xml');
    expect(sitemapResponse.status()).toBe(200);
    const sitemap = await sitemapResponse.text();
    expect(sitemap.split(`<loc>${siteUrl}${canonical}</loc>`)).toHaveLength(2);
  });
}

for (const locale of ['en', 'ko'] as const) {
  const suffix = locale === 'ko' ? 'ko/' : '';
  test(`Historical ${locale} routes publish a redirect to the current canonical policy`, async ({ page, request }) => {
    for (const app of ['aligna', 'melivra', 'quivra', 'segra', 'tagweaver', 'vaultxt']) {
      const canonical = `/privacy/${app}/${suffix}`;
      const paths = [`/apps/${app}/privacy/${suffix}`, `/${app}/privacy/${suffix}`];
      for (const route of paths) {
        const relative = `${route.slice(1)}index.html`;
        expect(fs.existsSync(path.join(publicDir, relative)), route).toBe(false);
        const response = await request.get(route);
        expect(response.status()).toBe(200);
        expect(await response.body()).toEqual(fs.readFileSync(path.join(root, 'dist', relative)));

        await page.goto(route);
        await expect(page).toHaveURL(canonical);
        await expect(page.locator('main.privacy-shell')).toHaveAttribute('data-app-privacy', app);
        await expect(page.locator('main.privacy-shell')).toHaveAttribute('data-policy-locale', locale);
        await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${siteUrl}${canonical}`);
      }
      const sitemap = await (await request.get('/sitemap.xml')).text();
      for (const route of paths) expect(sitemap).not.toContain(`<loc>${siteUrl}${route}</loc>`);
    }
  });
}
