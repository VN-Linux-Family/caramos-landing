// The database change of this branch (migrations 0009 and 0010) and the order of deploy and migration: the code of this
// branch must work on the real database as it is today (0001 to 0008) and after the two migrations.
import assert from 'node:assert/strict';
import test from 'node:test';
import { readdirSync } from 'node:fs';
import { handleReport } from './active.js';
import { handleAdmin, hashPassword, cookieValue } from './admin.js';
import { handlePublic } from './notices.js';
import { handleOfferGet } from './offer.js';
import { handleRolloutGet } from './rollout.js';
import { handleStats } from './stats.js';
import { sqliteD1 } from './sqlite-d1.mjs';

const NOW = new Date('2026-12-26T03:00:00Z');
const ORIGIN = 'https://caramos.vietnamlinuxfamily.net';
const PASSWORD = 'mật khẩu thật dài 2026';
const KEY = 'k'.repeat(32);
const ALL = readdirSync(new URL('../migrations/', import.meta.url)).filter((name) => name.endsWith('.sql')).sort();
const TODAY = ALL.filter((name) => name < '0009');

async function environment(migrations) {
  return {
    DB: sqliteD1(migrations), STATS_KEY: KEY, ADMIN_USER: 'caramos', ADMIN_SESSION_SECRET: 's'.repeat(40),
    ADMIN_PASSWORD_HASH: await hashPassword(PASSWORD, new Uint8Array(16).fill(7), 10000),
  };
}
const admin = (path, { form, cookie } = {}) => new Request(`${ORIGIN}/quan-tri${path ? `/${path}` : ''}`, {
  method: form ? 'POST' : 'GET',
  headers: { 'CF-Connecting-IP': '203.0.113.9', ...(form ? { Origin: ORIGIN, 'Content-Type': 'application/x-www-form-urlencoded' } : {}),
    ...(cookie ? { Cookie: `caramos_admin=${cookie}` } : {}) },
  body: form ? new URLSearchParams(form).toString() : undefined,
});
const post = (body) => new Request(`${ORIGIN}/api/active`, { method: 'POST', body: JSON.stringify(body) });

test('the migrations are the two of this branch, additive only', () => {
  assert.deepEqual(ALL.filter((name) => name >= '0009'), ['0009_notice_audience.sql', '0010_two_lines.sql']);
});

for (const [when, migrations] of [['before the migrations (the database of today)', TODAY], ['after them', ALL]]) {
  test(`the site works ${when}`, async () => {
    const env = await environment(migrations);
    // The computers: today's count, the count of the coming 1.x release with series, a 2.0 computer.
    const reports = [{ id: 'a'.repeat(64), version: '1.7.0.2', edition: 'cinnamon', setting: 'home' },
      { id: 'b'.repeat(64), version: '1.7.0.4', edition: 'xfce', series: 'noble', up: ['disk'] },
      { id: 'c'.repeat(64), version: '2.0.0', edition: 'cinnamon', series: 'resolute', upgrade: 'upgraded' }];
    for (const report of reports) assert.equal((await handleReport(post(report), env.DB, NOW)).status, 204);
    assert.equal(env.DB.sqlite.prepare('SELECT COUNT(*) AS n FROM active_machines').get().n, 3);
    // The rollout of 1.x releases: no row is 100 %, as before.
    const rollout = await handleRolloutGet(new Request(`${ORIGIN}/api/rollout?release=1.7.0.4`), env.DB);
    assert.deepEqual(await rollout.json(), { schema: 1, release: '1.7.0.4', percent: 100 });
    assert.equal((await handlePublic(env.DB, NOW)).status, 200);
    // The offer: closed after the migration; before it an error, which every caramos-ota takes as closed.
    const offer = await handleOfferGet(new Request(`${ORIGIN}/api/upgrade-offer?to=2`), env.DB);
    if (migrations === ALL) assert.deepEqual(await offer.json(), { schema: 1, to: '2', look: false, volunteers: false, percent: 0 });
    else assert.equal(offer.status, 503);
    const stats = await handleStats(KEY, env, NOW);
    assert.equal(stats.status, 200);
    const html = await stats.text();
    if (migrations === ALL) assert.match(html, /CaramOS 1\.x và 2\.x/);
    else assert.doesNotMatch(html, /CaramOS 1\.x và 2\.x/);
    // The admin page opens, and a notice for every computer is saved, as today.
    const signed = await handleAdmin(admin('dang-nhap', { form: { user: 'caramos', password: PASSWORD } }), env, 'dang-nhap', NOW);
    const cookie = cookieValue(signed.headers.get('Set-Cookie'));
    assert.equal((await handleAdmin(admin('', { cookie }), env, '', NOW)).status, 200);
    const saved = await handleAdmin(admin('luu', { cookie, form: { level: 'info', title_vi: 'Tiêu đề', body_vi: 'Nội dung',
      editions: 'all', condition: 'all', active: '1', starts_at: '2026-12-01T00:00' } }), env, 'luu', NOW);
    assert.ok([200, 303].includes(saved.status), `notice saved: ${saved.status}`);
  });
}
