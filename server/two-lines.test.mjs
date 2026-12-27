// CaramOS 2.x beside 1.x: the daily report's later fields, notices by line and audience, the offer, the kept line.
import assert from 'node:assert/strict';
import test from 'node:test';
import { handleReport, parseReport } from './active.js';
import { parseForm, publicNotice } from './notices.js';
import { CLOSED, handleOfferGet, offerOf, parseOfferForm, setOffer } from './offer.js';
import { KEPT, keptVersion } from './lines.js';
import { VERSION } from './release.js';
import { handleKeptDownload } from './downloads.js';
import { readLines, renderStats } from './stats.js';
import { sqliteD1 } from './sqlite-d1.mjs';

const ID = 'a'.repeat(64);
const ALL = ['0002_active_machines.sql', '0006_active_setting.sql', '0007_active_wait.sql', '0010_two_lines.sql'];
const NOW = new Date('2026-12-24T03:00:00Z');
const post = (body) => new Request('https://caramos.example/api/active', { method: 'POST', body: JSON.stringify(body) });

test('the fields of the 1.x release with the offer: series, the codes of the look, the end of an upgrade', () => {
  const base = { id: ID, version: '1.7.0.3', edition: 'xfce' };
  assert.deepEqual(parseReport({ ...base, series: 'noble', up: [] }),
    { ...base, setting: null, role: null, org: null, wait: null, series: 'noble', up: '' });
  assert.equal(parseReport({ ...base, up: ['nvidia470', 'boot', 'boot', 'something-new'] }).up, 'boot nvidia470 other');
  assert.equal(parseReport({ ...base, series: 'plucky' }).series, 'other');
  assert.equal(parseReport({ ...base, version: '2.0.0', series: 'resolute', upgrade: 'upgraded' }).upgrade, 'upgraded');
  assert.equal(parseReport({ ...base, upgrade: 'new-ending' }).upgrade, 'other');
  for (const bad of [{ series: 'Noble' }, { series: '' }, { series: 1 }, { up: 'boot' }, { up: [1] }, { up: ['Boot'] },
    { up: Array.from({ length: 17 }, (_, i) => `c${i}`) }, { upgrade: '' }, { upgrade: ['upgraded'] }, { look: true }]) {
    assert.equal(parseReport({ ...base, ...bad }), null, JSON.stringify(bad));
  }
});

test('the later fields reach the table, and a database without them still counts the computer', async () => {
  const db = sqliteD1(ALL);
  assert.equal((await handleReport(post({ id: ID, version: '1.7.0.3', edition: 'cinnamon', series: 'noble', up: ['disk', 'held'] }), db, NOW)).status, 204);
  assert.equal((await handleReport(post({ id: 'b'.repeat(64), version: '2.0.0', edition: 'xfce', series: 'resolute', upgrade: 'upgraded' }), db, NOW)).status, 204);
  assert.deepEqual(db.sqlite.prepare('SELECT version, series, up, upgrade FROM active_machines ORDER BY version').all().map((r) => ({ ...r })), [
    { version: '1.7.0.3', series: 'noble', up: 'disk held', upgrade: null },
    { version: '2.0.0', series: 'resolute', up: null, upgrade: 'upgraded' },
  ]);
  const before = sqliteD1(ALL.slice(0, 3));
  assert.equal((await handleReport(post({ id: ID, version: '1.7.0.3', edition: 'cinnamon', series: 'noble', up: [] }), before, NOW)).status, 204);
  assert.equal(before.sqlite.prepare('SELECT COUNT(*) AS n FROM active_machines').get().n, 1);
});

test('a notice for one line gets the bounds every caramos-ota compares; an audience stands in the condition', () => {
  const form = (fields) => new URLSearchParams({ level: 'info', title_vi: 'T', body_vi: 'B', ...fields });
  assert.equal(parseForm(form({ line: '1' })).notice.max_version, '1.999');
  assert.equal(parseForm(form({ line: '2' })).notice.min_version, '2.0');
  assert.equal(parseForm(form({ line: '1', max_version: '1.7.0.2' })).notice.max_version, '1.7.0.2');
  assert.deepEqual(parseForm(form({ line: '1', max_version: '2.0.1' })).errors, ['Dòng 1.x chỉ tới phiên bản 1.999.']);
  assert.deepEqual(parseForm(form({ line: '2', min_version: '1.7' })).errors, ['Dòng 2.x bắt đầu từ phiên bản 2.0.']);
  assert.deepEqual(parseForm(form({ line: '3' })).errors, ['Dòng CaramOS không hợp lệ.']);
  assert.equal(parseForm(form({ audience: 'up-ready' })).notice.audience, 'up-ready');
  assert.equal(parseForm(form({ audience: 'everyone' })).errors.length, 1);
  assert.equal(parseForm(form({ audience: 'up-ready', condition: 'update-waiting' })).errors.length, 1);
  const row = { id: 3, level: 'info', title_vi: 'T', body_vi: 'B', editions: 'all', condition: 'all', audience: 'up-byhand', starts_at: '2026-12-01T00:00:00Z' };
  assert.equal(publicNotice(row).condition, 'up-byhand');
  assert.equal(publicNotice({ ...row, audience: '' }).condition, 'all');
  assert.equal(publicNotice({ ...row, audience: undefined }).condition, 'all');
});

const ask = (query) => new Request(`https://caramos.example/api/upgrade-offer${query}`);

test('the offer: no row is closed, a row says what it says, a failure is never an open offer', async () => {
  const db = sqliteD1(ALL);
  const answer = async (query = '?to=2', on = db) => {
    const response = await handleOfferGet(ask(query), on);
    return [response.status, await response.json(), response.headers.get('Cache-Control')];
  };
  assert.deepEqual(await answer(), [200, { schema: 1, to: '2', ...CLOSED }, 'no-store']);
  for (const bad of ['', '?to=3', '?to=2&to=2', '?to=2.0', '?release=2.0.0']) assert.equal((await answer(bad))[0], 400, bad);
  assert.equal((await answer('?to=2', null))[0], 503);
  assert.equal((await answer('?to=2', sqliteD1([])))[0], 503);
  await setOffer(db, { target: '2', look: 1, volunteers: 0, percent: 0 }, 'caramos', NOW);
  assert.deepEqual((await answer())[1], { schema: 1, to: '2', look: true, volunteers: false, percent: 0 });
  await setOffer(db, { target: '2', look: 0, volunteers: 1, percent: 5 }, 'caramos', NOW);
  assert.deepEqual((await answer())[1], { schema: 1, to: '2', look: true, volunteers: true, percent: 5 });
  // A page opened before a change does not overwrite it; turning everything off always goes through.
  assert.equal((await setOffer(db, { target: '2', look: 1, volunteers: 1, percent: 25 }, 'caramos', NOW, '1 0 0')).saved, false);
  assert.equal((await setOffer(db, { target: '2', look: 1, volunteers: 1, percent: 25 }, 'caramos', NOW, '0 1 5')).saved, true);
  assert.equal((await setOffer(db, { target: '2', look: 0, volunteers: 0, percent: 0 }, 'caramos', NOW, '1 0 0')).saved, true);
  assert.deepEqual((await answer())[1], { schema: 1, to: '2', ...CLOSED });
  assert.deepEqual(db.sqlite.prepare('SELECT before, after FROM upgrade_offer_changes ORDER BY id').all().map((r) => [r.before, r.after]),
    [['', '1 0 0'], ['1 0 0', '0 1 5'], ['0 1 5', '1 1 25'], ['1 1 25', '0 0 0']]);
  assert.equal(offerOf({ look: 2, volunteers: 0, percent: 0 }), null);
});

test('the offer form: an empty percentage is an error, volunteers and a percentage need the look', () => {
  const form = (fields) => new URLSearchParams({ to: '2', ...fields });
  assert.deepEqual(parseOfferForm(form({ percent: '' })).errors, ['Cần nhập tỷ lệ, từ 0 đến 100. Ô trống không có nghĩa là 0.']);
  assert.equal(parseOfferForm(form({ percent: '101' })).errors.length, 1);
  assert.equal(parseOfferForm(form({ to: '3', percent: '0' })).errors.length, 1);
  assert.deepEqual(parseOfferForm(form({ percent: '5%' })).offer, { target: '2', look: 1, volunteers: 0, percent: 5 });
  assert.deepEqual(parseOfferForm(form({ volunteers: '1', percent: '0' })).offer, { target: '2', look: 1, volunteers: 1, percent: 0 });
  assert.deepEqual(parseOfferForm(form({ percent: '0' })).offer, { target: '2', look: 0, volunteers: 0, percent: 0 });
});

test('the kept line 1.7 is closed until its version is set, then counted and sent to its own ISO', async () => {
  const get = (path) => new Request(`https://caramos.vietnamlinuxfamily.net${path}`, { headers: { 'User-Agent': 'Mozilla/5.0', 'Accept-Language': 'vi' } });
  assert.equal(KEPT['1.7'].version, null, 'the switch is off in this branch');
  assert.equal((await handleKeptDownload(get('/tai/1.7/cinnamon'), null, '1.7', 'cinnamon')).status, 404);
  assert.equal(keptVersion('1.6'), null);
  const saved = KEPT['1.7'].version;
  try {
    KEPT['1.7'].version = VERSION;
    assert.equal(keptVersion('1.7'), VERSION.startsWith('1.7') ? null : VERSION, 'never the newest line itself');
    KEPT['1.7'].version = '1.7.99.1'; // never the number that the site offers itself
    assert.equal(keptVersion('1.7'), '1.7.99.1');
    const db = sqliteD1(['0003_downloads.sql', '0005_download_kinds.sql']);
    const fetch = async () => new Response(null, { status: 404 });
    const response = await handleKeptDownload(get('/tai/1.7/xfce'), db, '1.7', 'xfce', { fetch, secret: 'x'.repeat(32) });
    assert.equal(response.status, 302);
    assert.equal(response.headers.get('Location'), 'https://sourceforge.net/projects/caramos/files/v1.7.99.1/CaramOS-1.7.99.1-xfce-amd64.iso/download');
    assert.equal(db.sqlite.prepare('SELECT version FROM downloads').get().version, '1.7.99.1');
    assert.equal((await handleKeptDownload(get('/tai/1.7/gnome'), db, '1.7', 'gnome', { fetch })).status, 404);
  } finally {
    KEPT['1.7'].version = saved;
  }
});

test('the statistics page shows the lines only when a computer has told something of them', async () => {
  const db = sqliteD1(['0002_active_machines.sql', '0003_downloads.sql', '0005_download_kinds.sql', '0006_active_setting.sql', '0007_active_wait.sql', '0010_two_lines.sql']);
  const base = { today: '2026-12-24', from30: '2026-11-25', totals: { total: 0, today: 0, week: 0, month: 0 }, editions: [], versions: [], daily: [],
    places: [], sources: [], systems: [], filtered: [], recent: [], active: [{ day: '2026-12-24', total: 3, cinnamon: 2, xfce: 1 }],
    activePlaces: [], activeVersions: [], activeWaits: [], activeCodes: [] };
  const insert = (id, version, series, up, upgrade) => db.sqlite.prepare('INSERT INTO active_machines (day, id, version, edition, series, up, upgrade) VALUES (?, ?, ?, ?, ?, ?, ?)')
    .run('2026-12-24', id, version, 'cinnamon', series, up, upgrade);
  insert('1', '1.7.0', null, null, null);
  assert.doesNotMatch(renderStats({ ...base, ...(await readLines(db)) }, NOW), /CaramOS 1.x và 2.x/);
  insert('2', '1.7.0.3', 'noble', 'boot nvidia470', null);
  insert('3', '1.7.0.3', 'noble', '', null);
  insert('4', '2.0.0', 'resolute', null, 'upgraded');
  const html = renderStats({ ...base, ...(await readLines(db)) }, NOW);
  assert.match(html, /CaramOS 1.x và 2.x/);
  assert.match(html, /<td>CaramOS 1\.x<\/td><td>Chưa báo \(bản chưa có lời mời\)<\/td><td class="num">1<\/td>/);
  assert.match(html, /<td>CaramOS 2\.x<\/td><td>Ubuntu 26\.04 \(resolute\)<\/td><td class="num">1<\/td>/);
  assert.match(html, /<td>Không có gì cản<\/td><td><\/td><td class="num">1<\/td>/);
  assert.match(html, /<td>Card NVIDIA cần driver 470 trở về trước<\/td><td>nvidia470<\/td><td class="num">1<\/td>/);
  assert.match(html, /<td>Đã lên CaramOS 2<\/td><td>upgraded<\/td><td class="num">1<\/td>/);
  assert.deepEqual(await readLines(sqliteD1(['0002_active_machines.sql'])), { lines: [], ups: [], upgrades: [] });
});
