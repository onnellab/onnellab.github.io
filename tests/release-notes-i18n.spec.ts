import { expect, test } from '@playwright/test';

import {
  allLocaleDefinitions,
  allSiteLocales,
  type AllSiteLocale
} from '../src/lib/extended-site-i18n';
import {
  getExtendedReleaseCopy,
  releaseNoteLocalePath,
  type ReleaseLocale
} from '../src/lib/extended-release-notes';
import {
  releaseNoteKoPath,
  releaseNotePath,
  releaseNotes,
  latestReleaseNoteForApp,
  type ReleaseNote
} from '../src/lib/releaseNotes';

const canonical = (path: string) => `https://onnellab.com${path}`;

const deploymentStatusTerms: Record<AllSiteLocale, RegExp> = {
  en: /\b(?:submitted|review|approval|store availability|distributed through)\b/i,
  ko: /심사|승인|스토어 공개|배포/,
  ja: /審査|承認|ストア公開|配信/,
  'zh-Hans': /审核|批准|商店上架|分发/,
  'zh-Hant': /審核|批准|商店上架|分發/,
  'pt-BR': /análise|aprovação|status nas lojas|distribuída pela/i,
  de: /zur Prüfung eingereicht|nach (?:der jeweiligen )?Freigabe|Store-Status|öffentlichen App-Store-Eintrag/i,
  fr: /validation|approbation|disponibilité dans les stores|distribuée/i,
  es: /revisión|aprobación|estado en las tiendas|se distribuye/i
};

// App features, not the app's store status: a purchase awaiting approval (Ask to Buy)
// and applying a revised manuscript (Papira). Keep each phrase exact.
const appFeatureTerms: Partial<Record<AllSiteLocale, RegExp>> = {
  en: /\bpurchase is waiting for approval\b/gi,
  ko: /구매가 승인을 기다리는 중/g,
  ja: /購入が承認待ち/g,
  'zh-Hans': /购买正在等待批准/g,
  'pt-BR': /compra aguarda aprovação/gi,
  fr: /achat attend une approbation/gi,
  es: /compra espera aprobación|editarla y aplicar la revisión/gi
};

function withoutAppFeatures(text: string, locale: AllSiteLocale): string {
  const terms = appFeatureTerms[locale];
  return terms ? text.replace(terms, '') : text;
}

function releasePathFor(note: ReleaseNote, locale: AllSiteLocale): string {
  if (locale === 'en') return releaseNotePath(note);
  if (locale === 'ko') return releaseNoteKoPath(note);
  return releaseNoteLocalePath(note, locale as ReleaseLocale);
}

function localizedCopy(note: ReleaseNote, locale: AllSiteLocale) {
  if (locale === 'en') {
    return { summary: note.summary, changes: note.changes };
  }
  if (locale === 'ko') {
    return { summary: note.summaryKo, changes: note.changesKo };
  }
  return getExtendedReleaseCopy(note, locale as ReleaseLocale);
}

test('latest public releases have actual changes in all nine localized versions', () => {
  const releasedApps = ['aligna', 'clipnest', 'melivra', 'papira',
    'quivra', 'segra', 'tagweaver', 'vaultxt'];

  for (const slug of releasedApps) {
    const note = latestReleaseNoteForApp(slug);
    expect(note, slug).toBeDefined();
    const copies = allSiteLocales.map((locale) => {
      const text = note?.localizations?.[locale];
      expect(text, `${slug}/${locale} versioned changes`).toBeDefined();
      expect(text?.changes.length, `${slug}/${locale} changes`).toBeGreaterThan(0);
      const combined = (text?.changes ?? []).join(' ');
      expect(combined).not.toMatch(/\bis now available on\b|store update detected|공개됐어요/i);
      return combined;
    });
    expect(new Set(copies).size, `${slug}: independent localized copy`).toBe(9);
  }
});

test('English status detection preserves preview feature descriptions', () => {
  expect('Preview changes before saving.').not.toMatch(deploymentStatusTerms.en);
  for (const status of ['Submitted for review', 'Pending approval', 'Store availability', 'Distributed through the store']) {
    expect(status).toMatch(deploymentStatusTerms.en);
  }
});

test('purchase approval wording does not hide store status wording', () => {
  const samples: Partial<Record<AllSiteLocale, [purchase: string, status: string]>> = {
    en: ['a purchase is waiting for approval', 'The update is waiting for approval'],
    ko: ['구매가 승인을 기다리는 중', '업데이트가 승인을 기다리는 중'],
    ja: ['購入が承認待ち', 'アップデートが承認待ち'],
    'zh-Hans': ['购买正在等待批准', '更新正在等待批准'],
    'pt-BR': ['uma compra aguarda aprovação', 'a atualização aguarda aprovação'],
    fr: ['un achat attend une approbation', 'la mise à jour attend une approbation'],
    es: ['una compra espera aprobación', 'la actualización espera aprobación']
  };
  for (const [locale, [purchase, status]] of Object.entries(samples) as [AllSiteLocale, [string, string]][]) {
    expect(withoutAppFeatures(purchase, locale), locale).not.toMatch(deploymentStatusTerms[locale]);
    expect(withoutAppFeatures(`${purchase}. ${status}`, locale), locale).toMatch(deploymentStatusTerms[locale]);
  }
});

test('manuscript revision wording does not hide store review wording', () => {
  const feature = 'compartir una copia, editarla y aplicar la revisión.';
  expect(withoutAppFeatures(feature, 'es')).not.toMatch(deploymentStatusTerms.es);
  for (const status of ['La actualización está en revisión', 'Enviada a revisión', 'Aplicar la revisión de la tienda']) {
    expect(withoutAppFeatures(`${feature} ${status}`, 'es'), status).toMatch(deploymentStatusTerms.es);
  }
});

test('every release note has complete copy in all nine languages', () => {
  expect(releaseNotes.length).toBeGreaterThan(0);

  for (const note of releaseNotes) {
    for (const locale of allSiteLocales) {
      const copy = localizedCopy(note, locale);
      expect(copy.summary.trim(), `${note.appSlug}/${note.version}/${locale} summary`).not.toBe('');
      expect(copy.changes.length, `${note.appSlug}/${note.version}/${locale} changes`).toBeGreaterThan(0);
      for (const change of copy.changes) {
        expect(change.trim(), `${note.appSlug}/${note.version}/${locale} change`).not.toBe('');
      }

      const combinedCopy = [copy.summary, ...copy.changes].join('\n');
      expect(
        withoutAppFeatures(combinedCopy, locale),
        `${note.appSlug}/${note.version}/${locale} must not describe store review or availability`
      ).not.toMatch(deploymentStatusTerms[locale]);
    }
  }
});

for (const locale of allSiteLocales) {
  test(`${locale}: every release note exposes the same evergreen page contract`, async ({ page }) => {
    for (const note of releaseNotes) {
      const definition = allLocaleDefinitions[locale];
      const path = releasePathFor(note, locale);
      const copy = localizedCopy(note, locale);
      const context = `${note.appSlug}/${note.version}/${locale}`;

      await page.goto(path);
      await expect.soft(page.locator('html'), `${context} html lang`).toHaveAttribute(
        'lang',
        definition.htmlLang
      );
      await expect.soft(page.locator('link[rel="canonical"]'), `${context} canonical`).toHaveAttribute(
        'href',
        canonical(path)
      );
      await expect.soft(page.locator('.locale-menu-panel a'), `${context} locale menu`).toHaveCount(9);
      await expect.soft(
        page.locator('link[rel="alternate"][hreflang]'),
        `${context} alternate links`
      ).toHaveCount(10);
      await expect.soft(
        page.locator('.locale-menu-panel a[aria-current="page"]'),
        `${context} current locale`
      ).toHaveAttribute('href', path);
      await expect.soft(page.locator('.summary'), `${context} summary`).toHaveText(copy.summary);
      await expect.soft(
        page.locator('.release-note section').first().locator('li'),
        `${context} changes`
      ).toHaveText(copy.changes);
      await expect.soft(
        page.locator('.release-note .facts > div'),
        `${context} stable facts`
      ).toHaveCount(2);
      await expect.soft(
        page.locator('.release-note > section'),
        `${context} changes-only sections`
      ).toHaveCount(1);

      const renderedCopy = await page.locator('.release-note').innerText();
      expect(
        withoutAppFeatures(renderedCopy, locale),
        `${context} page must not describe store review or availability`
      ).not.toMatch(deploymentStatusTerms[locale]);

      const techArticle = await page.locator('script[type="application/ld+json"]').evaluateAll((scripts) =>
        scripts
          .flatMap((script) => {
            const value = JSON.parse(script.textContent ?? 'null');
            return Array.isArray(value) ? value : [value];
          })
          .find((entry) => entry?.['@type'] === 'TechArticle')
      );
      expect.soft(techArticle?.inLanguage, `${context} schema language`).toBe(definition.htmlLang);
      expect.soft(techArticle?.mainEntityOfPage, `${context} schema canonical`).toBe(canonical(path));
    }
  });
}
