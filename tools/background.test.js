/**
 * Clean Copy — background script flows with a fake `chrome`.
 * Run: node --test tools/background.test.js
 */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const KEY = '0123456789abcdef0123456789abcdef';
const DAY = 24 * 60 * 60 * 1000;
const CONSENT = ['authenticationInfo', 'technicalAndInteraction'];
const settle = () => new Promise((r) => setTimeout(r, 30));

/** Load the background scripts the way the manifest does. */
function load({ stored = {}, consent = CONSENT, api, clipboard, selection = [] } = {}) {
  const env = { store: { ...stored }, copied: [], requests: [], on: {} };
  const event = (name) => ({ addListener: (fn) => { env.on[name] = fn; } });
  const get = (keys, cb) => {
    const out = Object.fromEntries(keys.filter((k) => k in env.store).map((k) => [k, env.store[k]]));
    // Always asynchronous, like the real API.
    const p = new Promise((r) => setTimeout(() => r(out), 5));
    return cb ? void p.then(cb) : p;
  };
  const sandbox = {
    console: { ...console, error() {} }, setTimeout, clearTimeout, crypto,
    navigator: { clipboard: { writeText: clipboard || (async (t) => { env.copied.push(t); }) } },
    fetch: async (url, init) => {
      env.requests.push({ url, body: JSON.parse(init.body) });
      if (!api) throw new TypeError('offline');
      return { status: api.status, json: async () => api.data };
    },
    // No `offscreen`: Firefox does not have it.
    chrome: {
      runtime: { onInstalled: event('installed'), onMessage: event('message') },
      contextMenus: { create() {}, removeAll() {}, onClicked: event('menu') },
      commands: { onCommand: event('command') },
      permissions: { getAll: async () => ({ data_collection: consent }) },
      scripting: { executeScript: async () => selection },
      tabs: { query: async () => [{ id: 1 }] },
      storage: {
        local: {
          get,
          set: async (v) => { Object.assign(env.store, v); },
          remove: async (ks) => { ks.forEach((k) => delete env.store[k]); },
        },
        onChanged: { addListener() {} },
      },
    },
  };
  vm.createContext(sandbox);
  for (const f of JSON.parse(read('manifest.json')).background.scripts) vm.runInContext(read(f), sandbox);
  env.sandbox = sandbox;
  env.send = (msg) => new Promise((resolve) => env.on.message(msg, {}, resolve));
  return env;
}

test('copies through navigator.clipboard, without chrome.offscreen', async () => {
  const env = load();
  assert.strictEqual(await env.sandbox.copyToClipboard('# hi'), true);
  assert.deepStrictEqual(env.copied, ['# hi']);
  const failing = load({ clipboard: async () => { throw new Error('denied'); } });
  assert.strictEqual(await failing.sandbox.copyToClipboard('x'), false);
});

test('free version makes no request', async () => {
  const env = load();
  await env.send({ type: 'process-pasted', text: '<b>x</b>', mode: 'markdown' });
  await settle();
  assert.strictEqual(env.requests.length, 0);
});

test('Pro state is right for a message that wakes the event page', async () => {
  const env = load({ stored: { proLicense: KEY, validatedAt: Date.now(), customRules: [{ find: 'foo', replace: 'bar' }] } });
  const [state, pasted] = await Promise.all([
    env.send({ type: 'get-pro-state' }),
    env.send({ type: 'process-pasted', text: 'foo', mode: 'plain' }),
  ]);
  assert.strictEqual(state.active, true);
  assert.strictEqual(pasted.content, 'bar');
});

test('daily re-validation sends key, device ID and product, and nothing else', async () => {
  const before = Date.now() - 2 * DAY;
  const env = load({
    stored: { proLicense: KEY, validatedAt: before, deviceId: 'd1' },
    api: { status: 200, data: { ok: true, valid: true, expires_at: '2027-12-22T00:00:00Z' } },
  });
  await settle();
  assert.deepStrictEqual(env.requests, [{
    url: 'https://mahope.tools/api/license/validate',
    body: { license_key: KEY, device_id: 'd1', product: 'clean-copy-pro' },
  }]);
  assert.ok(env.store.validatedAt > before);
});

test('no re-validation when consent is withdrawn', async () => {
  const env = load({ stored: { proLicense: KEY, validatedAt: Date.now() - 2 * DAY }, consent: ['technicalAndInteraction'] });
  await settle();
  assert.strictEqual(env.requests.length, 0);
  assert.strictEqual(env.store.proLicense, KEY);
});

test('503 and offline keep the license, 403 drops it', async () => {
  const stored = { proLicense: KEY, validatedAt: Date.now() - 2 * DAY, deviceId: 'd1' };
  for (const api of [undefined, { status: 503, data: { ok: false } }]) {
    const env = load({ stored, api });
    await settle();
    assert.strictEqual(env.requests.length, 1);
    assert.strictEqual(env.store.proLicense, KEY);
    assert.strictEqual((await env.send({ type: 'get-pro-state' })).active, true);
  }
  const env = load({ stored, api: { status: 403, data: { ok: false, error: 'This license has been revoked.' } } });
  await settle();
  assert.strictEqual(env.store.proLicense, undefined);
});
