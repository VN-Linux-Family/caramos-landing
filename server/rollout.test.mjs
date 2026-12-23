import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BY_UPLOAD, deletePercent, getRollout, handleRolloutGet, handleRolloutPost, listRollout, methodNotAllowed, parsePercent,
  recentChanges, setPercent, validRelease,
} from './rollout.js';
import { sqliteD1 } from './sqlite-d1.mjs';

const NOW = new Date('2026-12-23T03:00:00Z');
const TOKEN = 't'.repeat(43);

function database() {
  return sqliteD1(['0008_rollout.sql']);
}

function get(query) {
  return new Request(`https://caramos.example/api/rollout${query}`, { headers: { 'User-Agent': 'caramos-ota', Accept: 'application/json' } });
}

function post(body, { token = TOKEN, headers = {} } = {}) {
  const all = { 'Content-Type': 'application/json', ...headers };
  if (token !== null) all.Authorization = `Bearer ${token}`;
  return new Request('https://caramos.example/api/rollout', {
    method: 'POST', headers: all, body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

// A D1 whose every statement fails, as when the table is missing or D1 is down.
function throwingDb() {
  const fail = async () => { throw new Error('D1_ERROR: no such table: rollout'); };
  const statement = { bind: () => statement, run: fail, first: fail, all: fail };
  return { prepare: () => statement, batch: fail };
}

async function json(response) {
  return JSON.parse(await response.text());
}

test('a release is the one caramos-ota sends, without the Debian revision', () => {
  for (const good of ['1.7.0', '1.7.0.2', '1.7.0~test5', '999.999.999.999~test9999', '1.7']) assert.equal(validRelease(good), true, good);
  for (const bad of ['', '1', 'x', '1.7.0.2.1', '1.7.0.2-0caramos1', '1.7.0~beta1', '1.7.0~test12345', '1234.0', ' 1.7.0',
    '1.7.0\n', undefined, null, 17]) {
    assert.equal(validRelease(bad), false, String(bad));
  }
});

test('a percentage is a whole number from 0 to 100, and an empty field is not 0', () => {
  assert.deepEqual(parsePercent('0'), { percent: 0 });
  assert.deepEqual(parsePercent(' 25 '), { percent: 25 });
  assert.deepEqual(parsePercent('100'), { percent: 100 });
  for (const bad of ['', '   ', null, undefined]) assert.match(parsePercent(bad).error, /Cần nhập tỷ lệ/, String(bad));
  for (const bad of ['-1', '101', '5.5', '1e1', '0x10', 'năm', '+5', '1000']) {
    assert.equal(parsePercent(bad).percent, undefined, bad);
    assert.match(parsePercent(bad).error, /số nguyên từ 0 đến 100/, bad);
  }
});

test('GET: the row\'s percentage, 100 without a row, the release as asked, never cached', async () => {
  const db = database();
  await setPercent(db, '1.7.0.2', 5, 'caramos', NOW);
  const row = await handleRolloutGet(get('?release=1.7.0.2'), db);
  assert.equal(row.status, 200);
  assert.equal(row.headers.get('Cache-Control'), 'no-store');
  assert.match(row.headers.get('Content-Type'), /^application\/json/);
  assert.equal(row.headers.get('Location'), null);
  const text = await row.text();
  assert.ok(text.length <= 4096);
  assert.deepEqual(JSON.parse(text), { schema: 1, release: '1.7.0.2', percent: 5 });
  // Compared as text: 1.7.0.2.0 is not asked, 1.7.0 and 1.7.0.0 are two releases.
  await setPercent(db, '1.7.0', 0, 'caramos', NOW);
  assert.deepEqual(await json(await handleRolloutGet(get('?release=1.7.0.0'), db)), { schema: 1, release: '1.7.0.0', percent: 100 });
  assert.deepEqual(await json(await handleRolloutGet(get('?release=1.7.0'), db)), { schema: 1, release: '1.7.0', percent: 0 });
  const none = await handleRolloutGet(get('?release=999.999.999.999~test9999'), db);
  assert.equal(none.status, 200);
  assert.equal(none.headers.get('Cache-Control'), 'no-store');
  assert.deepEqual(await json(none), { schema: 1, release: '999.999.999.999~test9999', percent: 100 });
});

test('GET: a missing, empty, repeated or malformed release is 400, not 100', async () => {
  const db = database();
  for (const query of ['', '?release=', '?release=1', '?release=x', '?release=1.7.0.2.1', '?release=1.7.0.2-0caramos1',
    '?release=1.7.0~beta1', '?release=1.7.0.2&release=1.7.0.3', '?ban=1.7.0.2']) {
    const response = await handleRolloutGet(get(query), db);
    assert.equal(response.status, 400, query);
    assert.equal(response.headers.get('Cache-Control'), 'no-store', query);
    assert.equal((await json(response)).percent, undefined, query);
  }
});

test('GET: a database that fails is 503, never a made-up 100 or 0', async () => {
  for (const db of [throwingDb(), undefined, null, sqliteD1([])]) {
    const response = await handleRolloutGet(get('?release=1.7.0.2'), db);
    assert.ok([500, 503].includes(response.status), String(response.status));
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
    assert.equal((await json(response)).percent, undefined);
  }
});

test('GET: a stored value that is not a percentage is an error, not passed on', async () => {
  const statement = { bind: () => statement, first: async () => ({ percent: 'x' }) };
  const response = await handleRolloutGet(get('?release=1.7.0.2'), { prepare: () => statement });
  assert.equal(response.status, 500);
});

test('other methods answer 405', async () => {
  const response = methodNotAllowed();
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('Allow'), 'GET, POST');
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
});

test('set, change and delete: every change is listed with who, when, old and new', async () => {
  const db = database();
  await setPercent(db, '1.7.0.2', 5, 'caramos', NOW);
  await setPercent(db, '1.7.0.2', 25, 'caramos', new Date('2026-12-23T03:05:00Z'));
  assert.deepEqual(await getRollout(db, '1.7.0.2'),
    { release: '1.7.0.2', percent: 25, changed_by: 'caramos', changed_at: '2026-12-23T03:05:00Z' });
  const deleted = await deletePercent(db, '1.7.0.2', 'caramos', new Date('2026-12-23T03:10:00Z'));
  assert.equal(deleted.row.percent, 25);
  assert.equal(await getRollout(db, '1.7.0.2'), null);
  assert.deepEqual(await deletePercent(db, '1.7.0.2', 'caramos', NOW), { deleted: false, row: null }, 'nothing left to delete');
  assert.deepEqual((await listRollout(db)), { rows: [], more: false });
  const changes = await recentChanges(db);
  assert.deepEqual(changes.map(({ release, old_percent, new_percent, changed_by, changed_at }) => [release, old_percent, new_percent,
    changed_by, changed_at]), [
    ['1.7.0.2', 25, null, 'caramos', '2026-12-23T03:10:00Z'],
    ['1.7.0.2', 5, 25, 'caramos', '2026-12-23T03:05:00Z'],
    ['1.7.0.2', null, 5, 'caramos', '2026-12-23T03:00:00Z'],
  ]);
});

test('the table refuses what the form would refuse', async () => {
  const db = database();
  for (const percent of [-1, 101, 5.5, 'five']) {
    await assert.rejects(db.prepare('INSERT INTO rollout (release, percent, changed_by, changed_at) VALUES (?1, ?2, ?3, ?4)')
      .bind('1.7.0.2', percent, 'x', 'y').run(), String(percent));
  }
});

test('POST: the upload command creates a 5% row once, and the row says who made it', async () => {
  const db = database();
  const env = { DB: db, ROLLOUT_TOKEN: TOKEN };
  const made = await handleRolloutPost(post({ schema: 1, release: '1.7.0.2', percent: 5 }), env, NOW);
  assert.equal(made.status, 201);
  assert.equal(made.headers.get('Cache-Control'), 'no-store');
  assert.deepEqual(await json(made), { schema: 1, release: '1.7.0.2', percent: 5 });
  assert.deepEqual(await getRollout(db, '1.7.0.2'),
    { release: '1.7.0.2', percent: 5, changed_by: BY_UPLOAD, changed_at: '2026-12-23T03:00:00Z' });
  assert.equal(BY_UPLOAD, 'lệnh tải lên');
  assert.deepEqual(await json(await handleRolloutGet(get('?release=1.7.0.2'), db)), { schema: 1, release: '1.7.0.2', percent: 5 });
  // There is one: unchanged, and its percentage now; also when someone stopped it at 0.
  await setPercent(db, '1.7.0.2', 0, 'caramos', NOW);
  const again = await handleRolloutPost(post({ schema: 1, release: '1.7.0.2', percent: 5 }), env, NOW);
  assert.equal(again.status, 409);
  assert.deepEqual(await json(again), { schema: 1, release: '1.7.0.2', percent: 0 });
  assert.equal((await getRollout(db, '1.7.0.2')).percent, 0);
  const changes = await recentChanges(db);
  assert.equal(changes.length, 2, 'the 409 changed nothing');
  assert.equal(changes[1].changed_by, BY_UPLOAD);
});

test('POST: two requests at once cannot both create the row', async () => {
  const db = database();
  const env = { DB: db, ROLLOUT_TOKEN: TOKEN };
  const answers = await Promise.all([1, 2].map(() => handleRolloutPost(post({ schema: 1, release: '1.7.0.3', percent: 5 }), env, NOW)));
  assert.deepEqual(answers.map((r) => r.status).sort(), [201, 409]);
  assert.equal((await recentChanges(db)).length, 1);
});

test('POST: without the right token every request is 401, before anything is read', async () => {
  const db = throwingDb();
  const body = { schema: 1, release: '1.7.0.2', percent: 5 };
  for (const [env, token] of [[{ DB: db }, TOKEN], [{ DB: db, ROLLOUT_TOKEN: '' }, ''], [{ DB: db, ROLLOUT_TOKEN: TOKEN }, null],
    [{ DB: db, ROLLOUT_TOKEN: TOKEN }, `${TOKEN}x`], [{ DB: db, ROLLOUT_TOKEN: TOKEN }, TOKEN.slice(1)],
    [{ DB: db, ROLLOUT_TOKEN: 'short' }, 'short']]) {
    const response = await handleRolloutPost(post(body, { token }), env, NOW);
    assert.equal(response.status, 401, `${env.ROLLOUT_TOKEN} ${token}`);
    assert.equal(response.headers.get('Cache-Control'), 'no-store');
  }
  const basic = await handleRolloutPost(post(body, { token: null, headers: { Authorization: `Basic ${TOKEN}` } }),
    { DB: db, ROLLOUT_TOKEN: TOKEN }, NOW);
  assert.equal(basic.status, 401);
});

test('POST: anything but a 5% row for a valid release is 400, and nothing is stored', async () => {
  const db = database();
  const env = { DB: db, ROLLOUT_TOKEN: TOKEN };
  for (const body of [
    { schema: 1, release: '1.7.0.2', percent: 0 },
    { schema: 1, release: '1.7.0.2', percent: 100 },
    { schema: 1, release: '1.7.0.2', percent: '5' },
    { schema: 1, release: '1.7.0.2', percent: 5.5 },
    { schema: 2, release: '1.7.0.2', percent: 5 },
    { release: '1.7.0.2', percent: 5 },
    { schema: 1, release: '1.7.0.2-0caramos1', percent: 5 },
    { schema: 1, release: '', percent: 5 },
    { schema: 1, percent: 5 },
    { schema: 1, release: '1.7.0.2', percent: 5, extra: 1 },
    [1, 2], 'null', '{', 'x'.repeat(5000),
  ]) {
    const response = await handleRolloutPost(post(body), env, NOW);
    assert.equal(response.status, 400, JSON.stringify(body).slice(0, 80));
  }
  assert.deepEqual((await listRollout(db)).rows, []);
  assert.deepEqual(await recentChanges(db), []);
});

test('POST: a database that fails is 503', async () => {
  for (const DB of [throwingDb(), undefined]) {
    const response = await handleRolloutPost(post({ schema: 1, release: '1.7.0.2', percent: 5 }), { DB, ROLLOUT_TOKEN: TOKEN }, NOW);
    assert.equal(response.status, 503);
  }
});

test('a leading zero stays allowed at the address, as the contract says', async () => {
  const db = database();
  const response = await handleRolloutGet(get('?release=1.07.0.2'), db);
  assert.equal(response.status, 200);
  assert.equal((await json(response)).percent, 100);
});

test('a number is changed only while it is what the caller saw; the check and the change are one step', async () => {
  const db = database();
  assert.equal((await setPercent(db, '1.7.0.2', 5, 'a', NOW, null)).saved, true, 'no row, as seen');
  const refused = await setPercent(db, '1.7.0.2', 50, 'a', NOW, null);
  assert.equal(refused.saved, false);
  assert.equal(refused.row.percent, 5);
  assert.equal((await setPercent(db, '1.7.0.2', 50, 'a', NOW, 25)).saved, false);
  const both = await Promise.all([25, 50].map((percent) => setPercent(db, '1.7.0.2', percent, 'a', NOW, 5)));
  assert.deepEqual(both.map((r) => r.saved), [true, false]);
  assert.equal((await setPercent(db, '1.7.0.2', 0, 'a', NOW)).saved, true, 'without a number seen it always goes through');
  assert.equal((await deletePercent(db, '1.7.0.2', 'a', NOW, 25)).deleted, false);
  assert.equal((await getRollout(db, '1.7.0.2')).percent, 0);
  assert.equal((await deletePercent(db, '1.7.0.2', 'a', NOW, 0)).deleted, true);
  assert.equal((await recentChanges(db)).length, 4, 'what was refused is not in the list');
});

test('the English answer about counting keeps its limit: from the number alone', async () => {
  const { copy } = await import('../src/content.js');
  assert.match(JSON.stringify(copy.en), /neither can be worked out from the number alone\./);
});
