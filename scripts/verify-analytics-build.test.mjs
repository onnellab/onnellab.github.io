import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { verifyAnalyticsBuild } from './verify-analytics-build.mjs';

function fixture(t, id = '') {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'onnellab-analytics-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const html = id ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${id}"></script>` : '<html></html>';
  fs.mkdirSync(path.join(root, 'apps/tagweaver'), { recursive: true });
  for (const file of ['index.html', 'apps/tagweaver/index.html']) fs.writeFileSync(path.join(root, file), html);
  return root;
}

test('missing configuration stays unconfigured, never a zero-traffic observation', t => {
  const result = verifyAnalyticsBuild(fixture(t));
  assert.equal(result.configuration, 'unconfigured');
  assert.equal(result.event_receipt, 'unknown');
});

test('a configured build requires the same loader on both sampled pages', t => {
  const root = fixture(t, 'G-EXAMPLE01');
  assert.equal(verifyAnalyticsBuild(root, ' G-EXAMPLE01 ').configuration, 'configured');
  fs.writeFileSync(path.join(root, 'apps/tagweaver/index.html'), '<html></html>');
  assert.throws(() => verifyAnalyticsBuild(root, 'G-EXAMPLE01'), /configuration mismatch/);
});

test('unexpected collection and invalid or mismatched IDs fail verification', t => {
  const root = fixture(t, 'G-EXAMPLE01');
  assert.throws(() => verifyAnalyticsBuild(root), /configuration mismatch/);
  assert.throws(() => verifyAnalyticsBuild(root, 'G-OTHER01'), /configuration mismatch/);
  assert.throws(() => verifyAnalyticsBuild(root, 'not-an-id'), /measurement ID/);
});
