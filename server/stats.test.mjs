import assert from 'node:assert/strict';
import test from 'node:test';
import { escapeHtml, handleStats, readStats, renderStats, sameKey } from './stats.js';
import { sqliteD1 } from './sqlite-d1.mjs';

const KEY = 'k'.repeat(32);

function stats(overrides = {}) {
  return {
    today: '2026-11-25',
    from30: '2026-10-27',
    totals: { total: 12, today: 3, week: 9, month: 12 },
    editions: [{ edition: 'cinnamon', mirror: 'r2', n: 8 }, { edition: 'xfce', mirror: 'sourceforge', n: 4 }],
    versions: [{ version: '1.5.1', n: 12 }],
    daily: [{ day: '2026-11-25', edition: 'cinnamon', n: 2 }, { day: '2026-11-25', edition: 'xfce', n: 1 }],
    places: [{ country: 'VN', region: 'Hanoi', city: 'Hanoi', n: 7 }, { country: 'US', region: null, city: null, n: 1 }],
    sources: [{ source: 'hero', n: 6 }, { source: 'facebook.com', n: 3 }],
    systems: [{ os: 'windows', n: 9 }, { os: 'linux', n: 3 }],
    filtered: [{ reason: 'may-chu', n: 5, month: 5 }, { reason: 'bam-lai', n: 2, month: 1 }],
    recent: [{ at: '2026-11-25T03:04:05Z', edition: 'xfce', version: '1.5.1', mirror: 'r2', country: 'VN', region: 'Hanoi', city: 'Hanoi', source: 'edu', os: 'windows', kind: 'nguoi', reason: null },
      { at: '2026-11-25T03:00:00Z', edition: 'cinnamon', version: '1.5.1', mirror: 'r2', country: 'US', region: 'Virginia', city: 'Ashburn', source: 'hero', os: 'mac', kind: 'bot', reason: 'may-chu' }],
    active: [{ day: '2026-11-25', total: 40, cinnamon: 30, xfce: 10, home: 6, school: 25, business: 7, unknown: 2, labs: 1, businesses: 2 }],
    activePlaces: [{ setting: 'school', n: 25, heads: 1, members: 24 }, { setting: 'business', n: 5, heads: 1, members: 4 },
      { setting: 'business', n: 2, heads: 0, members: 2 }],
    activeVersions: [{ version: '1.5.1', n: 35 }, { version: '1.5.0', n: 5 }],
    activeWaits: [{ version: '1.0.16', wait: 'no-network', n: 4 }, { version: '1.0.16', wait: 'something', n: 1 }],
    activeCodes: [{ wait: 'no-network', n: 4 }, { wait: 'rollout', n: 2 }],
    ...overrides,
  };
}

function fakeDb(data) {
  const order = ['totals', 'editions', 'versions', 'daily', 'places', 'sources', 'systems', 'filtered', 'recent', 'active', 'activePlaces', 'activeVersions', 'activeWaits', 'activeCodes'];
  const statement = { bind: () => statement };
  return {
    prepare: () => statement,
    batch: async (statements) => {
      assert.equal(statements.length, order.length);
      return order.map((name) => ({ results: name === 'totals' ? [data.totals] : data[name] }));
    },
  };
}

test('keys are compared whole, and short keys never open the page', () => {
  assert.equal(sameKey(KEY, KEY), true);
  assert.equal(sameKey(KEY.slice(1), KEY), false);
  assert.equal(sameKey(`${KEY}x`, KEY), false);
  assert.equal(sameKey('short', 'short'), false);
  assert.equal(sameKey(KEY, undefined), false);
});

test('a wrong key answers 404 and is never indexed', async () => {
  const response = await handleStats('nope', { STATS_KEY: KEY, DB: fakeDb(stats()) });
  assert.equal(response.status, 404);
  assert.match(response.headers.get('X-Robots-Tag'), /noindex/);
  assert.equal((await handleStats(KEY, { DB: fakeDb(stats()) })).status, 404);
});

test('the right key shows the page, private and without scripts', async () => {
  const response = await handleStats(KEY, { STATS_KEY: KEY, DB: fakeDb(stats()) }, new Date('2026-11-25T05:00:00Z'));
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('Cache-Control'), 'no-store');
  assert.equal(response.headers.get('Referrer-Policy'), 'no-referrer');
  assert.match(response.headers.get('X-Robots-Tag'), /noindex/);
  assert.match(response.headers.get('Content-Security-Policy'), /default-src 'none'/);
  const html = await response.text();
  assert.match(html, /<meta name="robots" content="noindex, nofollow, noarchive">/);
  assert.doesNotMatch(html, /<script/i);
  for (const text of ['Phòng máy 1', '1 máy giáo viên, 24 máy học sinh', 'Doanh nghiệp 2', '2 máy nhân viên', '2 doanh nghiệp',
    'chưa lên CaramOS 1.5.4.1', 'Lúc khởi động chưa có mạng', 'something']) {
    assert.ok(html.includes(text), text);
  }
  for (const text of ['Thống kê CaramOS', 'Hanoi (Việt Nam)', 'SourceForge (dự phòng)', 'facebook.com', 'Windows', '40 máy', '12:00 25/11',
    'Máy chủ trong trung tâm dữ liệu', 'Không: máy']) {
    assert.ok(html.includes(text), text);
  }
});

test('what visitors send is escaped', () => {
  assert.equal(escapeHtml('<img src=x onerror=alert(1)>&"\''), '&lt;img src=x onerror=alert(1)&gt;&amp;&quot;&#39;');
  const html = renderStats(stats({ sources: [{ source: '<script>alert(1)</script>', n: 1 }],
    places: [{ country: 'VN', region: '"><b>', city: '<i>', n: 1 }] }));
  assert.doesNotMatch(html, /<script>alert/);
  assert.doesNotMatch(html, /<i>|"><b>/);
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));
});

test('an empty database still renders', () => {
  const html = renderStats(stats({ totals: { total: 0, today: 0, week: 0, month: 0 }, editions: [], versions: [], daily: [],
    places: [], sources: [], systems: [], recent: [], active: [], activePlaces: [], activeVersions: [], activeWaits: [], activeCodes: [] }));
  assert.ok(html.includes('Chưa có số liệu.'));
});

test('only people are counted; the rest is listed by reason (real SQL)', async () => {
  const db = sqliteD1(['0002_active_machines.sql', '0003_downloads.sql', '0005_download_kinds.sql', '0006_active_setting.sql', '0007_active_wait.sql']);
  const insert = db.sqlite.prepare('INSERT INTO downloads (at, day, edition, version, mirror, country, region, city, source, os, kind, reason) '
    + "VALUES (?, ?, ?, '1.5.2', 'r2', ?, NULL, NULL, 'hero', 'windows', ?, ?)");
  insert.run('2026-11-27T03:00:00Z', '2026-11-27', 'cinnamon', 'VN', 'nguoi', null);
  insert.run('2026-11-27T03:01:00Z', '2026-11-27', 'cinnamon', 'VN', 'lap', 'bam-lai');
  insert.run('2026-11-27T03:02:00Z', '2026-11-27', 'xfce', 'US', 'bot', 'may-chu');
  insert.run('2026-11-27T03:02:01Z', '2026-11-27', 'xfce', 'US', 'bot', 'may-chu');
  const result = await readStats(db, new Date('2026-11-27T05:00:00Z'));
  assert.deepEqual(result.totals, { total: 1, today: 1, week: 1, month: 1 });
  assert.deepEqual(result.editions, [{ edition: 'cinnamon', mirror: 'r2', n: 1 }]);
  assert.deepEqual(result.places, [{ country: 'VN', region: null, city: null, n: 1 }]);
  assert.deepEqual(result.filtered, [{ reason: 'may-chu', n: 2, month: 2 }, { reason: 'bam-lai', n: 1, month: 1 }]);
  assert.deepEqual(result.recent.map((row) => row.kind), ['bot', 'bot', 'lap', 'nguoi']);
});

test('computers by setting and place, newest day (real SQL)', async () => {
  const db = sqliteD1(['0002_active_machines.sql', '0003_downloads.sql', '0005_download_kinds.sql', '0006_active_setting.sql', '0007_active_wait.sql']);
  const insert = db.sqlite.prepare("INSERT INTO active_machines (day, id, version, edition, setting, role, org) VALUES (?, ?, '1.5.4.1', 'xfce', ?, ?, ?)");
  const lab = '0123456789abcdef';
  const firm = 'fedcba9876543210';
  insert.run('2026-12-04', 't', 'school', 'teacher', lab);
  for (const id of ['s1', 's2', 's3']) insert.run('2026-12-04', id, 'school', 'student', lab);
  insert.run('2026-12-04', 'a', 'business', 'admin', firm);
  insert.run('2026-12-04', 'e1', 'business', 'employee', firm);
  insert.run('2026-12-04', 'e2', 'business', 'employee', null);
  insert.run('2026-12-04', 'h', 'home', null, null);
  insert.run('2026-12-04', 'old', null, null, null);
  insert.run('2026-12-03', 'yesterday', 'business', 'employee', 'aaaaaaaaaaaaaaaa');
  const result = await readStats(db, new Date('2026-12-04T05:00:00Z'));
  assert.deepEqual({ ...result.active[0] }, { day: '2026-12-04', total: 9, cinnamon: 0, xfce: 9, home: 1, school: 4, business: 3, unknown: 1,
    labs: 1, businesses: 2 });
  assert.deepEqual(result.activePlaces.map((row) => ({ ...row })), [
    { setting: 'school', n: 4, heads: 1, members: 3 },
    { setting: 'business', n: 2, heads: 1, members: 1 },
    { setting: 'business', n: 1, heads: 0, members: 1 },
  ]);
  const html = renderStats(result, new Date('2026-12-04T05:00:00Z'));
  assert.ok(html.includes('Phòng máy 1'));
  assert.ok(html.includes('1 máy giáo viên, 3 máy học sinh'));
});

test('one line per code with its computers, newest day, whatever version they run (real SQL)', async () => {
  const db = sqliteD1(['0002_active_machines.sql', '0003_downloads.sql', '0005_download_kinds.sql', '0006_active_setting.sql', '0007_active_wait.sql']);
  const insert = db.sqlite.prepare("INSERT INTO active_machines (day, id, version, edition, setting, wait) VALUES (?, ?, ?, 'cinnamon', 'home', ?)");
  insert.run('2026-12-23', 'a', '1.7.0', 'rollout');
  insert.run('2026-12-23', 'b', '1.6.0', 'rollout');
  insert.run('2026-12-23', 'c', '1.7.0', 'rollout-unreachable');
  insert.run('2026-12-23', 'd', '1.7.0', 'held');
  insert.run('2026-12-23', 'e', '1.7.0', null);
  insert.run('2026-12-22', 'f', '1.7.0', 'failed');
  const result = await readStats(db, new Date('2026-12-23T05:00:00Z'));
  assert.deepEqual(result.activeCodes, [{ wait: 'rollout', n: 2 }, { wait: 'held', n: 1 }, { wait: 'rollout-unreachable', n: 1 }]);
  const html = renderStats(result, new Date('2026-12-23T05:00:00Z'));
  const section = html.slice(html.indexOf('<section id="ly-do">'), html.indexOf('</section>', html.indexOf('<section id="ly-do">')));
  assert.match(section, /Máy theo lý do chờ \(ngày 23\/12\)/);
  const line = (label, code, n) => `<tr><td>${label}</td><td>${code}</td><td class="num">${n}</td></tr>`;
  for (const [label, code, n] of [['Chưa tới lượt nhận bản mới', 'rollout', 2], ['Chưa hỏi được trang CaramOS', 'rollout-unreachable', 1],
    ['Bản mới chưa sẵn sàng để tải', 'not-published', 0], ['Chưa tải xong bản mới', 'not-downloaded', 0],
    ['Nguồn cập nhật của CaramOS đang bị tắt', 'ppa-disabled', 0], ['Có gói đang bị giữ ở bản cũ (apt-mark hold)', 'held', 1],
    ['Phân vùng khởi động (/boot) có định dạng FAT', 'boot-fat', 0],
    ['Có gói phần mềm cài dở dang', 'half-installed', 0], ['Đã lên Linux Mint mới bằng công cụ của Mint', 'up-byhand', 0],
    ['Cập nhật bị lỗi', 'failed', 0], ['Lý do khác', 'other', 0], ['Lúc khởi động chưa có mạng', 'no-network', 0]]) {
    assert.ok(section.includes(line(label, code, n)), `${code} ${n}`);
  }
  // Each code once, in the order of the page: every code this site knows and "other".
  assert.equal((section.match(/<tr><td>/g) || []).length, 23);
});

test('a code the page has no words for still gets its line', () => {
  const html = renderStats(stats({ activeCodes: [{ wait: 'from-the-future', n: 3 }] }));
  assert.ok(html.includes('<tr><td>from-the-future</td><td>from-the-future</td><td class="num">3</td></tr>'));
});
