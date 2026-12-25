import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { MAX_BODY, handleReport, methodNotAllowed, parseReport, utcDay } from './active.js';
import { sqliteD1 } from './sqlite-d1.mjs';

const ID = createHash('sha256').update('0123456789abcdef0123456789abcdef:2026-11-25:caramos-active').digest('hex');
const GOOD = { id: ID, version: '1.5.2', edition: 'cinnamon' };
const NONE = { setting: null, role: null, org: null, wait: null };
const ORG = 'a1b2c3d4e5f60718';

function fakeDb() {
  const rows = new Map();
  return {
    rows,
    prepare(sql) {
      assert.match(sql, /^INSERT OR IGNORE INTO active_machines/);
      return {
        bind(day, id, version, edition, setting, role, org, wait) {
          return {
            async run() {
              const key = `${day}|${id}`;
              if (!rows.has(key)) rows.set(key, { day, id, version, edition, setting, role, org, wait });
            },
          };
        },
      };
    },
  };
}

function post(body, headers = {}) {
  const text = typeof body === 'string' ? body : JSON.stringify(body);
  return new Request('https://caramos.example/api/active', {
    method: 'POST', body: text, headers: { 'Content-Type': 'application/json', ...headers },
  });
}

test('utcDay is the UTC date', () => {
  assert.equal(utcDay(new Date('2026-11-25T23:30:00+07:00')), '2026-11-25');
  assert.equal(utcDay(new Date('2026-11-26T06:59:59+07:00')), '2026-11-25');
  assert.equal(utcDay(new Date('2026-11-26T07:00:00+07:00')), '2026-11-26');
});

test('a well-formed report is accepted as it is', () => {
  assert.deepEqual(parseReport(GOOD), { ...GOOD, ...NONE });
  assert.deepEqual(parseReport({ ...GOOD, edition: 'xfce', version: '1.5.2+test1' }), { ...GOOD, ...NONE, edition: 'xfce', version: '1.5.2+test1' });
  assert.deepEqual(parseReport({ ...GOOD, version: '1.5.1~rc1' }), { ...GOOD, ...NONE, version: '1.5.1~rc1' });
});

test('where the computer is used (1.5.4.1 on)', () => {
  assert.deepEqual(parseReport({ ...GOOD, setting: 'home' }), { ...GOOD, ...NONE, setting: 'home' });
  assert.deepEqual(parseReport({ ...GOOD, setting: 'school', role: 'student', org: ORG }),
    { ...GOOD, setting: 'school', role: 'student', org: ORG, wait: null });
  assert.deepEqual(parseReport({ ...GOOD, setting: 'business', role: 'admin', org: ORG }),
    { ...GOOD, setting: 'business', role: 'admin', org: ORG, wait: null });
  // A business computer whose admin key could not be read still says where it is.
  assert.deepEqual(parseReport({ ...GOOD, setting: 'business', role: 'employee' }),
    { ...GOOD, setting: 'business', role: 'employee', org: null, wait: null });
  for (const bad of [
    { ...GOOD, setting: 'office' },
    { ...GOOD, setting: 'home', role: 'admin' },
    { ...GOOD, setting: 'home', org: ORG },
    { ...GOOD, setting: 'school' },
    { ...GOOD, setting: 'school', role: 'admin', org: ORG },
    { ...GOOD, setting: 'business', role: 'teacher', org: ORG },
    { ...GOOD, setting: 'business', role: 'admin', org: ORG.toUpperCase() },
    { ...GOOD, setting: 'business', role: 'admin', org: `${ORG}00` },
    { ...GOOD, setting: 'business', role: 'admin', org: 42 },
    { ...GOOD, role: 'admin' },
    { ...GOOD, org: ORG },
  ]) {
    assert.equal(parseReport(bad), null, JSON.stringify(bad));
  }
});

test('anything else in a report is refused', () => {
  for (const bad of [
    null, [], 'x', {},
    { ...GOOD, extra: 1 },
    { id: GOOD.id, version: GOOD.version },
    { ...GOOD, id: GOOD.id.toUpperCase() },
    { ...GOOD, id: GOOD.id.slice(1) },
    { ...GOOD, id: 42 },
    { ...GOOD, version: '' },
    { ...GOOD, version: 'abc' },
    { ...GOOD, version: '1.5.2; DROP TABLE' },
    { ...GOOD, version: '1.' + '1'.repeat(40) },
    { ...GOOD, edition: 'kde' },
    { ...GOOD, edition: 'Cinnamon' },
  ]) {
    assert.equal(parseReport(bad), null, JSON.stringify(bad));
  }
});

test('why a newer version waits (1.5.4.2 on)', () => {
  assert.deepEqual(parseReport({ ...GOOD, version: '1.0.16', wait: 'no-network' }), { ...GOOD, ...NONE, version: '1.0.16', wait: 'no-network' });
  assert.deepEqual(parseReport({ ...GOOD, wait: 'failed', setting: 'home' }), { ...GOOD, ...NONE, setting: 'home', wait: 'failed' });
  assert.deepEqual(parseReport({ ...GOOD, wait: 'in-use', setting: 'school', role: 'student', org: ORG }),
    { ...GOOD, setting: 'school', role: 'student', org: ORG, wait: 'in-use' });
  // A reason a newer caramos-ota adds is counted, as "other", rather than losing the computer.
  assert.deepEqual(parseReport({ ...GOOD, wait: 'something-new' }), { ...GOOD, ...NONE, wait: 'other' });
  for (const wait of ['', 'NO-NETWORK', 'no network', '-x', 'a'.repeat(33), 42, null, ['no-network']]) {
    assert.equal(parseReport({ ...GOOD, wait }), null, JSON.stringify(wait));
  }
});

test('the reason reaches the table (real SQL)', async () => {
  const db = sqliteD1(['0002_active_machines.sql', '0006_active_setting.sql', '0007_active_wait.sql']);
  const now = new Date('2026-12-04T15:00:00Z');
  const other = createHash('sha256').update('another').digest('hex');
  assert.equal((await handleReport(post({ ...GOOD, version: '1.0.16', wait: 'no-network' }), db, now)).status, 204);
  assert.equal((await handleReport(post({ ...GOOD, id: other, setting: 'home' }), db, now)).status, 204);
  assert.deepEqual(db.sqlite.prepare('SELECT version, wait FROM active_machines ORDER BY version').all().map((row) => ({ ...row })),
    [{ version: '1.0.16', wait: 'no-network' }, { version: '1.5.2', wait: null }]);
});

test('a report is counted once per computer per day', async () => {
  const db = fakeDb();
  const now = new Date('2026-11-25T03:00:00Z');
  assert.equal((await handleReport(post(GOOD), db, now)).status, 204);
  assert.equal((await handleReport(post(GOOD), db, now)).status, 204);
  assert.equal(db.rows.size, 1);
  assert.deepEqual([...db.rows.values()][0], { day: '2026-11-25', ...GOOD, ...NONE });
  const other = createHash('sha256').update('another').digest('hex');
  await handleReport(post({ ...GOOD, id: other, edition: 'xfce' }), db, now);
  assert.equal(db.rows.size, 2);
});

test('the setting reaches the table (real SQL)', async () => {
  const db = sqliteD1(['0002_active_machines.sql', '0006_active_setting.sql', '0007_active_wait.sql']);
  const now = new Date('2026-12-03T15:00:00Z');
  const other = createHash('sha256').update('another').digest('hex');
  assert.equal((await handleReport(post(GOOD), db, now)).status, 204);
  assert.equal((await handleReport(post({ ...GOOD, id: other, setting: 'business', role: 'employee', org: ORG }), db, now)).status, 204);
  assert.deepEqual(db.sqlite.prepare('SELECT id, setting, role, org FROM active_machines ORDER BY setting').all().map((row) => ({ ...row })),
    [{ id: GOOD.id, setting: null, role: null, org: null }, { id: other, setting: 'business', role: 'employee', org: ORG }]);
});

test('the answer says nothing and is never cached', async () => {
  const response = await handleReport(post(GOOD), fakeDb());
  assert.equal(response.status, 204);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  assert.equal(await response.text(), '');
});

test('bad bodies are refused without touching the database', async () => {
  const db = fakeDb();
  assert.equal((await handleReport(post('{not json'), db)).status, 400);
  assert.equal((await handleReport(post({ ...GOOD, edition: 'kde' }), db)).status, 400);
  assert.equal((await handleReport(post('x'.repeat(MAX_BODY + 1)), db)).status, 413);
  assert.equal(db.rows.size, 0);
});

test('without the database binding the API says so', async () => {
  assert.equal((await handleReport(post(GOOD), undefined)).status, 503);
});

test('other methods answer 405', async () => {
  const response = methodNotAllowed();
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('Allow'), 'POST');
});

test('the codes of caramos-ota 1.7 are kept under their own names (real SQL)', async () => {
  const codes = ['rollout', 'rollout-unreachable', 'not-published', 'not-downloaded', 'ppa-disabled', 'held', 'boot-fat',
    'half-installed', 'up-byhand'];
  const db = sqliteD1(['0002_active_machines.sql', '0006_active_setting.sql', '0007_active_wait.sql']);
  const now = new Date('2026-12-23T03:00:00Z');
  for (const wait of codes) {
    assert.deepEqual(parseReport({ ...GOOD, version: '1.7.0', wait, setting: 'home' }),
      { ...GOOD, ...NONE, version: '1.7.0', setting: 'home', wait }, wait);
    const id = createHash('sha256').update(wait).digest('hex');
    assert.equal((await handleReport(post({ ...GOOD, id, version: '1.7.0', wait, setting: 'home' }), db, now)).status, 204);
  }
  assert.equal((await handleReport(post({ ...GOOD, version: '1.7.0', wait: 'from-the-future' }), db, now)).status, 204);
  assert.deepEqual(db.sqlite.prepare('SELECT wait FROM active_machines ORDER BY wait').all().map((row) => row.wait),
    [...codes, 'other'].sort());
});
