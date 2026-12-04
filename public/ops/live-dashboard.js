/* The old domain serves only the lock. The existing Pages publisher serves encrypted data. */
(async () => {
  'use strict';
  const source = 'https://onnellab-ops.pages.dev';
  const routes = new Set([
    '/ops/', '/ops/apps/', '/ops/apps/aligna/', '/ops/apps/clipnest/',
    '/ops/apps/combina/', '/ops/apps/melivra/', '/ops/apps/papira/', '/ops/apps/quivra/',
    '/ops/apps/segra/', '/ops/apps/tagweaver/', '/ops/apps/vaultxt/', '/ops/legacy/',
    '/ops/media/', '/ops/monitoring/', '/ops/publishing/', '/ops/sales/', '/ops/settings/',
  ]);
  const form = document.getElementById('unlock');
  form.addEventListener('submit', event => event.preventDefault());
  const input = document.getElementById('password');
  const button = document.getElementById('submit');
  const message = document.getElementById('message');
  const limit = 8 * 1024 * 1024;
  const path = location.pathname.replace(/\/index\.html$/, '/').replace(/\/?$/, '/');
  const packetUrl = source + path;
  const recordPath = path.slice('/ops/'.length) + 'index.html';
  const bytes = (value, max) => {
    if (typeof value !== 'string' || value.length > Math.ceil(max / 3) * 4 ||
        !/^[A-Za-z0-9+/]+={0,2}$/.test(value)) throw Error('Invalid encrypted record');
    const result = Uint8Array.from(atob(value), c => c.charCodeAt(0));
    if (result.length > max) throw Error('Record too large');
    return result;
  };
  const b64 = data => btoa(String.fromCharCode(...data));
  const encode = value => new TextEncoder().encode(value);
  const clearOldWorker = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.filter(reg => reg.scope === location.origin + '/ops/').map(reg => reg.unregister()));
      }
    } catch { /* Private browsing can deny this API. */ }
  };
  const showNetworkError = () => {
    message.textContent = '최신 운영 데이터를 불러오지 못했어요. 잠시 후 새로고침해 주세요.';
  };
  // Never insert fetched markup into the DOM or load its scripts. Only accept the encrypted record.
  let packet;
  try {
    if (!routes.has(path)) throw Error('Unknown dashboard route');
    await clearOldWorker();
    const response = await fetch(packetUrl, {
      cache: 'no-store', mode: 'cors', redirect: 'error', credentials: 'omit',
      referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(12000),
    });
    if (!response.ok || response.url !== packetUrl ||
        !response.headers.get('content-type')?.startsWith('text/html')) throw Error('Invalid source');
    const raw = await response.text();
    if (raw.length > limit) throw Error('Invalid response size');
    const found = [...raw.matchAll(/<script type="application\/json" id="ops-sealed-data">([^<]+)<\/script>/g)];
    if (found.length !== 1) throw Error('Invalid response');
    const r = JSON.parse(found[0][1]);
    if (r.v !== 1 || r.it !== 600000 || r.path !== recordPath) throw Error('Unexpected record identity');
    const salt = bytes(r.salt, 16), iv = bytes(r.iv, 12), tag = bytes(r.tag, 16), ciphertext = bytes(r.data, limit);
    if (salt.length !== 16 || iv.length !== 12 || tag.length !== 16 || !ciphertext.length) throw Error('Invalid record');
    const combined = new Uint8Array(ciphertext.length + 16);
    combined.set(ciphertext);
    combined.set(tag, ciphertext.length);
    packet = { salt, iv, combined };
  } catch {
    showNetworkError();
    return;
  }
  const storageKey = 'onnellab-ops-session-' + b64(packet.salt);
  const unlock = async (raw, remember) => {
    const key = await crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
    const plaintext = await crypto.subtle.decrypt({
      name: 'AES-GCM', iv: packet.iv, additionalData: encode(recordPath),
    }, key, packet.combined);
    const stream = new Blob([plaintext]).stream().pipeThrough(new DecompressionStream('gzip'));
    const body = await new Response(stream).text();
    if (!/^<!doctype html>/i.test(body.trimStart())) throw Error('Invalid decrypted page');
    if (remember) {
      try { sessionStorage.setItem(storageKey, b64(raw)); } catch { /* Read-only storage is supported. */ }
    }
    input.value = '';
    document.open();
    document.write(body);
    document.close();
  };
  try {
    const cached = sessionStorage.getItem(storageKey);
    if (cached) {
      try { await unlock(bytes(cached, 32), false); return; }
      catch { sessionStorage.removeItem(storageKey); }
    }
  } catch { /* Read-only storage is supported. */ }
  button.disabled = false;
  message.textContent = '';
  form.addEventListener('submit', async event => {
    event.preventDefault();
    button.disabled = true;
    message.textContent = '';
    try {
      const master = await crypto.subtle.importKey('raw', encode(input.value), 'PBKDF2', false, ['deriveBits']);
      const key = await crypto.subtle.deriveBits(
        { name: 'PBKDF2', salt: packet.salt, iterations: 600000, hash: 'SHA-256' }, master, 256);
      await unlock(new Uint8Array(key), true);
    } catch {
      input.value = '';
      message.textContent = '비밀번호가 올바르지 않거나 데이터를 열 수 없어요.';
    } finally { button.disabled = false; }
  });
})();
