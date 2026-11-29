import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export function verifyAnalyticsBuild(dist, rawId = '') {
  const id = rawId.trim();
  assert.ok(!id || /^G-[A-Z0-9]+$/.test(id), 'PUBLIC_GA_MEASUREMENT_ID must be a GA4 measurement ID');
  const pages = ['index.html', 'apps/tagweaver/index.html'];
  for (const page of pages) {
    const html = fs.readFileSync(path.join(dist, page), 'utf8');
    const loaders = [...html.matchAll(/https:\/\/www\.googletagmanager\.com\/gtag\/js\?id=([^"'\s<>]+)/g)].map(match => match[1]);
    assert.deepEqual(loaders, id ? [id] : [], `Analytics build configuration mismatch: ${page}`);
  }
  return { configuration: id ? 'configured' : 'unconfigured', checked_pages: pages, event_receipt: 'unknown' };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const result = verifyAnalyticsBuild('dist', process.env.PUBLIC_GA_MEASUREMENT_ID);
  console.log(JSON.stringify(result));
  const summary = result.configuration === 'configured'
    ? 'GA4 loader matches the configured measurement ID. Actual event receipt still needs verification in the existing property.'
    : 'GA4 is unconfigured: no measurement ID was supplied and no analytics loader was emitted. Traffic and store-click collection are unverified.';
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `\n### Website analytics\n\n${summary}\n`);
}
