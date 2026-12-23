// At how many percent a CaramOS release is open (migrations/0008_rollout.sql).
//
// From caramos-ota 1.7.0 on, a computer asks before it takes a new CaramOS version:
//   GET /api/rollout?release=1.7.0.2  ->  200 {"schema": 1, "release": "1.7.0.2", "percent": 5}
// Each computer has a fixed number from 0 to 99 and takes the release when its number is below the percentage. So a
// risky release goes to 5% of the computers first, and a bad one is stopped with 0. A release without a row is open to
// every computer (100). The request carries nothing about the computer, and nothing about it is stored.
//
// No row and a failed query are two different answers: no row is 100, a missing database, a missing table or an error of
// D1 is 503. A made-up 100 would open a release that was stopped; a made-up 0 would stop one that is open.
//
// The percentages are set, changed and deleted at /quan-tri (server/admin.js). The upload command of a handover release
// makes the 5% row with POST /api/rollout and a token (ROLLOUT_TOKEN, a Pages secret): the token can only create a 5% row
// for a release that has none. It cannot change, raise, stop or delete a row, so a stolen one opens nothing.
import { sameText } from './admin.js';
import { nowUtc } from './notices.js';

// What caramos-ota sends: the CaramOS version without the Debian revision, e.g. 1.7.0.2 or 1.7.0~test5.
const RELEASE = /^\d{1,3}(\.\d{1,3}){1,3}(~test\d{1,4})?$/;
// The percentage the upload command may set, and how its rows are signed.
export const UPLOAD_PERCENT = 5;
export const BY_UPLOAD = 'lệnh tải lên';
const MAX_BODY = 1024;
// ROLLOUT_TOKEN: at least 32 random bytes, so at least 32 characters in any spelling. A shorter one opens nothing.
const MIN_TOKEN = 32;
const HEADERS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };

export function validRelease(value) {
  return typeof value === 'string' && RELEASE.test(value);
}

// How a release with a leading zero in a part ("1.07.0.2") is written without it, or null when it has none. The contract
// allows one at the address, but no CaramOS version has one: a number set for it would reach no computer.
export function withoutLeadingZeros(release) {
  const plain = release.replace(/(^|\.|~test)0+(?=\d)/g, '$1');
  return plain === release ? null : plain;
}

// The percentage typed into a form, "5" or "5%": {percent} or {error} (in Vietnamese, for the form). An empty field is an error,
// never 0: Number('') is 0 in JavaScript, and 0 stops a release.
export function parsePercent(value) {
  const text = typeof value === 'string' ? value.trim().replace(/\s*%$/, '') : '';
  if (!text) return { error: 'Cần nhập tỷ lệ, từ 0 đến 100. Ô trống không có nghĩa là 0.' };
  if (!/^\d{1,3}$/.test(text) || Number(text) > 100) return { error: 'Tỷ lệ phải là số nguyên từ 0 đến 100.' };
  return { percent: Number(text) };
}

function reply(status, body, extra = {}) {
  return new Response(JSON.stringify(body), {
    status, headers: { ...HEADERS, 'Content-Type': 'application/json; charset=utf-8', ...extra },
  });
}

function isPercent(value) {
  return Number.isInteger(value) && value >= 0 && value <= 100;
}

// GET /api/rollout?release=<release>.
export async function handleRolloutGet(request, db) {
  const asked = new URL(request.url).searchParams.getAll('release');
  if (asked.length !== 1 || !validRelease(asked[0])) return reply(400, { error: 'bad release' });
  const release = asked[0];
  if (!db) return reply(503, { error: 'not configured' });
  let row;
  try {
    row = await db.prepare('SELECT percent FROM rollout WHERE release = ?1').bind(release).first();
  } catch {
    return reply(503, { error: 'database unavailable' });
  }
  if (!row) return reply(200, { schema: 1, release, percent: 100 });
  if (!isPercent(row.percent)) return reply(500, { error: 'bad row' });
  return reply(200, { schema: 1, release, percent: row.percent });
}

// POST /api/rollout from the upload command: {"schema": 1, "release": "1.7.0.2", "percent": 5} with
// "Authorization: Bearer <ROLLOUT_TOKEN>". 201: made. 409 with the percentage now: there is one, left alone. 401: wrong
// token, or none in the deployment. 400: anything else. 503: the database failed.
export async function handleRolloutPost(request, env, now = new Date()) {
  // The token first, so that a request without it learns nothing about the rows.
  const token = typeof env.ROLLOUT_TOKEN === 'string' ? env.ROLLOUT_TOKEN : '';
  const given = /^Bearer (\S+)$/.exec(request.headers.get('Authorization') || '')?.[1] || '';
  if (token.length < MIN_TOKEN || !sameText(given, token)) return reply(401, { error: 'unauthorized' });
  if (Number(request.headers.get('Content-Length') || 0) > MAX_BODY) return reply(400, { error: 'too large' });
  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(400, { error: 'too large' });
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return reply(400, { error: 'bad json' });
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)
      || Object.keys(value).sort().join(',') !== 'percent,release,schema'
      || value.schema !== 1 || !validRelease(value.release) || value.percent !== UPLOAD_PERCENT) {
    return reply(400, { error: 'bad request' });
  }
  const { release } = value;
  const db = env.DB;
  if (!db) return reply(503, { error: 'not configured' });
  const at = nowUtc(now);
  let results;
  try {
    // One transaction: the change is listed only when the row is made, and a row that is there is left alone.
    results = await db.batch([
      db.prepare('INSERT INTO rollout_changes (release, old_percent, new_percent, changed_by, changed_at) '
        + 'SELECT ?1, NULL, ?2, ?3, ?4 WHERE NOT EXISTS (SELECT 1 FROM rollout WHERE release = ?1)')
        .bind(release, UPLOAD_PERCENT, BY_UPLOAD, at),
      db.prepare('INSERT INTO rollout (release, percent, changed_by, changed_at) VALUES (?1, ?2, ?3, ?4) '
        + 'ON CONFLICT (release) DO NOTHING').bind(release, UPLOAD_PERCENT, BY_UPLOAD, at),
      db.prepare('SELECT percent FROM rollout WHERE release = ?1').bind(release),
    ]);
  } catch {
    return reply(503, { error: 'database unavailable' });
  }
  const percent = results[2].results?.[0]?.percent;
  if (!isPercent(percent)) return reply(500, { error: 'bad row' });
  return reply(results[1].meta?.changes === 1 ? 201 : 409, { schema: 1, release, percent });
}

export function methodNotAllowed() {
  return reply(405, { error: 'method not allowed' }, { Allow: 'GET, POST' });
}

// ---------------------------------------------------------------------------------------------------------------------
// For /quan-tri

// What the page reads and shows at most. Rows of the upload command are counted apart: whoever stole its token can make
// thousands, and those must neither make the page heavy nor push out what people did.
const SHOWN_ROWS = 50;
const SHOWN_CHANGES = 30;
const SHOWN_UPLOAD_CHANGES = 10;

// {rows, more}: the rows changed last, newest first; more says that there are others.
export async function listRollout(db) {
  const part = (which) => `SELECT * FROM (SELECT * FROM rollout WHERE changed_by ${which} ?1 ORDER BY changed_at DESC, release LIMIT ?2)`;
  const { results } = await db.prepare(`${part('<>')} UNION ALL ${part('=')} ORDER BY changed_at DESC, release`)
    .bind(BY_UPLOAD, SHOWN_ROWS + 1).all();
  const count = { upload: 0, people: 0 };
  const rows = (results || []).filter((row) => {
    const who = row.changed_by === BY_UPLOAD ? 'upload' : 'people';
    count[who] += 1;
    return count[who] <= SHOWN_ROWS;
  });
  return { rows, more: rows.length < (results || []).length };
}

export async function getRollout(db, release) {
  return db.prepare('SELECT * FROM rollout WHERE release = ?1').bind(release).first();
}

// The latest changes, newest first: release, old_percent (null: the row was made), new_percent (null: deleted), who, when.
export async function recentChanges(db) {
  const part = (which, limit) => `SELECT * FROM (SELECT * FROM rollout_changes WHERE changed_by ${which} ?1 ORDER BY id DESC LIMIT ${limit})`;
  const { results } = await db.prepare(`${part('<>', '?2')} UNION ALL ${part('=', '?3')} ORDER BY id DESC`)
    .bind(BY_UPLOAD, SHOWN_CHANGES, SHOWN_UPLOAD_CHANGES).all();
  return results || [];
}

// Sets the percentage of a release, made or changed, and lists the change. seen is the percentage that the person saw
// before (null: no row): when the row says something else by now, nothing is changed. Without seen it always goes
// through, which is how a release is stopped. {saved, row}: row is what is there afterwards. One transaction, so nothing
// comes between the check and the change.
export async function setPercent(db, release, percent, who, now = new Date(), seen = undefined) {
  const values = [release, percent, who, nowUtc(now)];
  let unchanged = '1';
  if (seen !== undefined) {
    unchanged = '(SELECT percent FROM rollout WHERE release = ?1) IS ?5';
    values.push(seen);
  }
  const results = await db.batch([
    db.prepare('INSERT INTO rollout_changes (release, old_percent, new_percent, changed_by, changed_at) '
      + `SELECT ?1, (SELECT percent FROM rollout WHERE release = ?1), ?2, ?3, ?4 WHERE ${unchanged}`).bind(...values),
    db.prepare(`INSERT INTO rollout (release, percent, changed_by, changed_at) SELECT ?1, ?2, ?3, ?4 WHERE ${unchanged} `
      + 'ON CONFLICT (release) DO UPDATE SET percent = excluded.percent, changed_by = excluded.changed_by, '
      + 'changed_at = excluded.changed_at').bind(...values),
    db.prepare('SELECT * FROM rollout WHERE release = ?1').bind(release),
  ]);
  return { saved: results[1].meta?.changes === 1, row: results[2].results?.[0] || null };
}

// Deletes the row of a release, which opens it to every computer, and lists the change; seen as in setPercent.
// {deleted, row}: row is what was there before, null when there was none.
export async function deletePercent(db, release, who, now = new Date(), seen = undefined) {
  const only = seen === undefined ? [] : [seen];
  const results = await db.batch([
    db.prepare('SELECT * FROM rollout WHERE release = ?1').bind(release),
    db.prepare('INSERT INTO rollout_changes (release, old_percent, new_percent, changed_by, changed_at) '
      + `SELECT release, percent, NULL, ?2, ?3 FROM rollout WHERE release = ?1${only.length ? ' AND percent IS ?4' : ''}`)
      .bind(release, who, nowUtc(now), ...only),
    db.prepare(`DELETE FROM rollout WHERE release = ?1${only.length ? ' AND percent IS ?2' : ''}`).bind(release, ...only),
  ]);
  return { deleted: results[2].meta?.changes === 1, row: results[0].results?.[0] || null };
}
