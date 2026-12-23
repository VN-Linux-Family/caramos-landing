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

// The percentage typed into a form: {percent} or {error} (in Vietnamese, for the form). An empty field is an error,
// never 0: Number('') is 0 in JavaScript, and 0 stops a release.
export function parsePercent(value) {
  const text = typeof value === 'string' ? value.trim() : '';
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
  if (Number(request.headers.get('Content-Length') || 0) > MAX_BODY) return reply(413, { error: 'too large' });
  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, { error: 'too large' });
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

export async function listRollout(db) {
  const { results } = await db.prepare('SELECT * FROM rollout ORDER BY changed_at DESC, release').all();
  return results || [];
}

export async function getRollout(db, release) {
  return db.prepare('SELECT * FROM rollout WHERE release = ?1').bind(release).first();
}

// The latest changes, newest first: release, old_percent (null: the row was made), new_percent (null: deleted), who, when.
export async function recentChanges(db, limit = 30) {
  const { results } = await db.prepare('SELECT * FROM rollout_changes ORDER BY id DESC LIMIT ?1').bind(limit).all();
  return results || [];
}

// Sets the percentage of a release, made or changed, and lists the change.
export async function setPercent(db, release, percent, who, now = new Date()) {
  const at = nowUtc(now);
  await db.batch([
    db.prepare('INSERT INTO rollout_changes (release, old_percent, new_percent, changed_by, changed_at) '
      + 'SELECT ?1, (SELECT percent FROM rollout WHERE release = ?1), ?2, ?3, ?4').bind(release, percent, who, at),
    db.prepare('INSERT INTO rollout (release, percent, changed_by, changed_at) VALUES (?1, ?2, ?3, ?4) '
      + 'ON CONFLICT (release) DO UPDATE SET percent = excluded.percent, changed_by = excluded.changed_by, '
      + 'changed_at = excluded.changed_at').bind(release, percent, who, at),
  ]);
}

// Deletes the row of a release, which opens it to every computer, and lists the change. The row that was there, or
// null when there was none.
export async function deletePercent(db, release, who, now = new Date()) {
  const at = nowUtc(now);
  const results = await db.batch([
    db.prepare('SELECT * FROM rollout WHERE release = ?1').bind(release),
    db.prepare('INSERT INTO rollout_changes (release, old_percent, new_percent, changed_by, changed_at) '
      + 'SELECT release, percent, NULL, ?2, ?3 FROM rollout WHERE release = ?1').bind(release, who, at),
    db.prepare('DELETE FROM rollout WHERE release = ?1').bind(release),
  ]);
  return results[0].results?.[0] || null;
}
