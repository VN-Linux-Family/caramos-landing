// The codes of the way from CaramOS 1.x to 2.0, as the programs send them today (caramos-upgrade and caramos-ota at
// d643fdf52): each is stored as itself and has words on the statistics page; only a code nobody knows is "other". And
// the daily count of the coming 1.x release (with "series") and of today's (without it) are both counted, by line.
import assert from 'node:assert/strict';
import test from 'node:test';
import { handleReport, parseReport, UPGRADES, UPS } from './active.js';
import { readLines, renderStats, UP, UPGRADE } from './stats.js';
import { sqliteD1 } from './sqlite-d1.mjs';

const ID = (n) => n.toString(16).padStart(64, '0');
const NOW = new Date('2026-12-26T03:00:00Z');
const ALL = ['0002_active_machines.sql', '0006_active_setting.sql', '0007_active_wait.sql', '0010_two_lines.sql'];
const post = (body) => new Request('https://caramos.example/api/active', { method: 'POST', body: JSON.stringify(body) });

// caramos_ota/upgrade_look.py look(): what a 1.x computer sends in "up" (d643fdf52; code-2.0-up3-u 27c58c4c3 sends
// veyon-old in place of veyon-lab).
const LOOK = ['handover', 'edition', 'live', 'file-system', 'cgroup1', 'veyon-lab', 'epoptes-lab', 'home', 'efi',
  'dpkg-broken', 'nvidia470', 'dkms', 'disk', 'boot', 'held', 'mixed'];
const LOOK_UP3U = LOOK.map((code) => (code === 'veyon-lab' ? 'veyon-old' : code));
// caramos_upgrade/texts.py PROBLEMS and REFUSALS: the words of caramos-upgrade's own look.
const PROBLEMS = ['untried', 'live', 'file-system', 'cgroup1', 'nvidia470', 'veyon-lab', 'veyon-pupil', 'epoptes-lab', 'veyon-old', 'dkms',
  'dkms-kernel', 'home', 'encrypted-home', 'unseen-home', 'dpkg-broken', 'offline', 'source', 'lists', 'foreign-src',
  'old-address', 'new-address', 'mixed', 'behind', 'stays', 'dropped', 'foreign-pkg', 'local-pkg', 'held', 'missing',
  'removes', 'solver', 'disk', 'boot', 'efi', 'unmeasured', 'no-way', 'battery', 'metered', 'metered-unknown'];
const REFUSALS = ['arch', 'not-caramos', 'done', 'byhand', 'converting', 'handover', 'edition', 'mint-older', 'base'];
// What upgraded.json can hold: endings.ENDS, the other results of engine.py and stages.py, fetch.py's ends, a refusal;
// "went-back" is caramos-ota's word for caramos-upgrade's "returned"; "return-failed" is written by back.py when the way
// back fails before it changes anything.
const ENDINGS = ['upgraded', 'half', 'changed', 'damaged', 'weak', 'room', 'interrupted', 'other-update', 'closed',
  'no-way-back', 'snapshot-failed', 'other-offer', 'stopped', 'busy', 'internal', 'armed', 'disarmed', 'problems',
  'rehearsal', 'dpkg-broken', 'fetch-metered', 'fetch-offline', 'fetch-room', 'fetch-renewed', 'fetch-damaged',
  'fetch-failed', ...REFUSALS, 'went-back', 'return-failed'];

test('every code of the look is learnt, with words, and only an unknown one is "other"', () => {
  const base = { id: ID(1), version: '1.7.0.4', edition: 'cinnamon', series: 'noble' };
  for (const code of new Set([...LOOK, ...LOOK_UP3U, ...PROBLEMS, ...REFUSALS, 'up-byhand'])) {
    assert.ok(UPS.has(code), code);
    assert.equal(parseReport({ ...base, up: [code] }).up, code);
    assert.ok(UP[code] && UP[code] !== code, `words for ${code}`);
  }
  assert.equal(parseReport({ ...base, up: ['epoptes-lab', 'veyon-lab'] }).up, 'epoptes-lab veyon-lab');
  assert.equal(parseReport({ ...base, up: ['a-code-of-tomorrow', 'disk'] }).up, 'disk other');
  // All sixteen of the 1.x look at once fit into one report.
  assert.equal(parseReport({ ...base, up: LOOK }).up.split(' ').length, 16);
  assert.equal(parseReport({ ...base, up: LOOK_UP3U }).up.split(' ').length, 16);
});

test('every ending of an upgrade is learnt, with words', () => {
  const base = { id: ID(1), version: '2.0.0', edition: 'xfce', series: 'resolute' };
  for (const code of ENDINGS) {
    assert.ok(UPGRADES.has(code), code);
    assert.equal(parseReport({ ...base, upgrade: code }).upgrade, code);
    assert.ok(UPGRADE[code] && UPGRADE[code] !== code, `words for ${code}`);
  }
  assert.equal(parseReport({ ...base, upgrade: 'returned' }).upgrade, 'other', 'caramos-ota renames it before sending');
});

// veyon-lab stops on d643fdf52 and only tells once a lab on Veyon 4.11 may go one computer at a time: the page must be
// right in both cases, so its words name what was found and nothing it implies.
test('the words for the labs say what was found, not that the whole lab must move', () => {
  for (const code of ['veyon-lab', 'veyon-pupil', 'epoptes-lab', 'veyon-old']) assert.doesNotMatch(UP[code], /cả phòng|cùng lúc|chặn|cản/i, code);
});

test('the count of the coming 1.x release with "series" and of today\'s without it are both counted, by line', async () => {
  const db = sqliteD1(ALL);
  const reports = [
    { id: ID(1), version: '1.7.0.2', edition: 'cinnamon' },
    { id: ID(2), version: '1.7.0.3', edition: 'xfce', setting: 'school', role: 'teacher', wait: 'rollout' },
    { id: ID(3), version: '1.7.0.4', edition: 'cinnamon', series: 'noble' },
    { id: ID(4), version: '1.7.0.4', edition: 'xfce', series: 'noble', up: ['veyon-lab'], setting: 'school', role: 'teacher' },
    { id: ID(5), version: '1.7.0.4', edition: 'cinnamon', series: 'noble', up: [] },
    { id: ID(6), version: '2.0.0', edition: 'cinnamon', series: 'resolute', upgrade: 'upgraded' },
  ];
  for (const report of reports) assert.equal((await handleReport(post(report), db, NOW)).status, 204, JSON.stringify(report));
  assert.equal(db.sqlite.prepare('SELECT COUNT(*) AS n FROM active_machines').get().n, 6);
  const lines = await readLines(db);
  assert.deepEqual(lines.lines.map((row) => ({ ...row })), [
    { line: '1', series: '', n: 2 }, { line: '1', series: 'noble', n: 3 }, { line: '2', series: 'resolute', n: 1 }]);
  const html = renderStats({ today: '2026-12-26', from30: '2026-11-27', totals: { total: 0, today: 0, week: 0, month: 0 },
    editions: [], versions: [], daily: [], places: [], sources: [], systems: [], filtered: [], recent: [],
    active: [{ day: '2026-12-26', total: 6, cinnamon: 4, xfce: 2, home: 0, school: 2, business: 0, unknown: 4 }],
    activePlaces: [], activeVersions: [], activeWaits: [], activeCodes: [], ...lines }, NOW);
  assert.match(html, /Chưa báo \(bản chưa có lời mời\)/);
  assert.match(html, /Ubuntu 24\.04 \(noble\)/);
  assert.match(html, /Thuộc phòng máy dùng Veyon/);
  assert.match(html, /2 máy 1\.7 đã xem/);
});
