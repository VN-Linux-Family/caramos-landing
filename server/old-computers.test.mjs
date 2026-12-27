// The computers out there, by the code of their own release: what caramos-ota of each tag sends and does with the
// notices was made by scripts/old-computers.py into fixtures/old-computers.json. These tests give that to this site.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { handleReport } from './active.js';
import { publicNotice } from './notices.js';
import { noticeRows } from './fixtures/notice-rows.mjs';
import { sqliteD1 } from './sqlite-d1.mjs';

const old = JSON.parse(readFileSync(new URL('./fixtures/old-computers.json', import.meta.url), 'utf8'));
const ALL = ['0002_active_machines.sql', '0006_active_setting.sql', '0007_active_wait.sql', '0010_two_lines.sql'];
const BEFORE = ['0002_active_machines.sql', '0006_active_setting.sql', '0007_active_wait.sql'];

function post(body) {
  return new Request('https://caramos.example/api/active', { method: 'POST', body: JSON.stringify(body), headers: { 'Content-Type': 'application/json' } });
}

test('the notices that were tried are those this site makes now', () => {
  assert.deepEqual(old.document, { schema: 1, notices: noticeRows.map(publicNotice) });
  for (const name of ['ota-1.5.2.1', 'ota-1.5.4.2', 'v1.6.0', 'v1.7.0']) assert.ok(old.refs[name], name);
});

test('every report of every release is counted as sent, with and without migration 0010', async () => {
  let count = 0;
  for (const [ref, { bodies }] of Object.entries(old.refs)) {
    for (const body of bodies) {
      for (const migrations of [ALL, BEFORE]) {
        const db = sqliteD1(migrations);
        const response = await handleReport(post(body), db, new Date('2026-12-24T03:00:00Z'));
        assert.equal(response.status, 204, `${ref} ${JSON.stringify(body)}`);
        const row = { ...db.sqlite.prepare('SELECT * FROM active_machines').get() };
        assert.equal(row.version, body.version);
        assert.equal(row.edition, body.edition);
        assert.equal(row.setting, body.setting ?? null);
        assert.equal(row.wait, body.wait ?? null, `${ref}: ${body.wait} is kept under its own name`);
        if (migrations === ALL) assert.deepEqual([row.series, row.up, row.upgrade], [null, null, null]);
        count += 1;
      }
    }
  }
  assert.ok(count > 300);
});

test('notices for one line or one state of the move reach only the computers meant', () => {
  for (const [ref, { parsed, shown }] of Object.entries(old.refs)) {
    // The audiences stand in the condition: every release up to now leaves those notices out.
    assert.deepEqual(parsed, [1, 2, 3, 8, 9], ref);
    for (const [computer, ids] of Object.entries(shown)) {
      const [version, edition, state] = computer.split(' ');
      const expected = [1];
      if (version.startsWith('1.')) expected.push(2);
      if (version.startsWith('2.')) expected.push(3);
      if (version.startsWith('1.') && state === 'waiting') expected.push(8);
      if (version === '1.7.0.2' && edition === 'xfce') expected.push(9);
      assert.deepEqual(ids, expected, `${ref}: ${computer}`);
    }
  }
});
