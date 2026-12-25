// How many CaramOS computers are switched on each day.
//
// Once a day, the daily update check of each computer (caramos-ota) posts to /api/active:
//   {"id": "<64 hex>", "version": "1.5.2", "edition": "cinnamon" | "xfce"}
// and from caramos-ota 1.5.4.1 on also where the computer is used (migrations/0006_active_setting.sql):
//   "setting": "home" | "school" | "business", "role": "teacher" | "student" | "admin" | "employee" (not at home),
//   "org": "<16 hex>" shared on that day by the computers of one lab or one business (optional).
// and from caramos-ota 1.5.4.2 on, only while a newer CaramOS version waits to install, why the last automatic try did
// not install it (migrations/0007_active_wait.sql): "wait": one of WAITS, e.g. "no-network" (the start had no network)
// or "in-use" (someone was logged in), and from caramos-ota 1.7.0 on also why it has not taken the newer version yet:
// "rollout" (not its turn yet, server/rollout.js), "rollout-unreachable" (it could not ask this site), "not-published",
// "not-downloaded", "ppa-disabled", "held" or "boot-fat" (/boot is FAT); from
// 1.7.0.2 on "half-installed" (another package is, and apt installs nothing until it is repaired) and "up-byhand" (Linux
// Mint's own tool moved the computer to a newer Mint). An unknown code from a newer caramos-ota is kept as "other".
// id is a SHA-256 made on the computer of its /etc/machine-id, the UTC day and a fixed word; from caramos-ota 1.7.0 on
// also of the permanent address of one network card, so that computers installed from one disk image (one machine id)
// count one by one. It changes every day, so the days of one computer cannot be linked and no computer can be
// identified; counting the distinct ids of a day gives the number of computers switched on that day. Users can turn
// the report off on their computer (`sudo caramos-ota --stats off`). Nothing else is kept: no IP address, no time of
// day, no other field.
//
// The numbers are read with wrangler (package.json "stats:active"); there is no public read endpoint.

export const MAX_BODY = 1024;
const ID = /^[0-9a-f]{64}$/;
const VERSION = /^[0-9]{1,3}(\.[0-9]{1,3}){1,3}([~+-][0-9A-Za-z.~+-]{1,24})?$/;
export const EDITIONS = new Set(['cinnamon', 'xfce']);
// The roles of each setting; a computer at home has none.
export const ROLES = { home: new Set(), school: new Set(['teacher', 'student']), business: new Set(['admin', 'employee']) };
const ORG = /^[0-9a-f]{16}$/;
// caramos_ota.auto_update.REASONS, "failed" (the try failed), and the codes of caramos-ota 1.7.0 and 1.7.0.2.
export const WAITS = new Set(['live', 'overlayroot', 'metered', 'battery', 'disk', 'apt-busy', 'ota-busy', 'failed-before',
  'in-use', 'no-network', 'time-limit', 'gave-up', 'failed',
  'rollout', 'rollout-unreachable', 'not-published', 'not-downloaded', 'ppa-disabled', 'held', 'boot-fat',
  'half-installed', 'up-byhand']);
const WAIT = /^[a-z][a-z-]{0,31}$/;
const FIELDS = new Set(['id', 'version', 'edition', 'setting', 'role', 'org', 'wait']);

// "YYYY-MM-DD" of a moment in UTC, the day the computer's id is made for.
export function utcDay(now = new Date()) {
  return now.toISOString().slice(0, 10);
}

// The report, checked: {id, version, edition, setting, role, org, wait} (the last four null when not sent), or null
// when anything is missing, extra, malformed or does not fit together.
export function parseReport(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const keys = Object.keys(value);
  if (keys.some((key) => !FIELDS.has(key)) || !['id', 'version', 'edition'].every((key) => key in value)) return null;
  const { id, version, edition } = value;
  if (typeof id !== 'string' || !ID.test(id)) return null;
  if (typeof version !== 'string' || version.length > 32 || !VERSION.test(version)) return null;
  if (typeof edition !== 'string' || !EDITIONS.has(edition)) return null;
  const report = { id, version, edition, setting: null, role: null, org: null, wait: null };
  if ('wait' in value) {
    if (typeof value.wait !== 'string' || !WAIT.test(value.wait)) return null;
    report.wait = WAITS.has(value.wait) ? value.wait : 'other';
  }
  if (!('setting' in value)) return ('role' in value || 'org' in value) ? null : report;
  const { setting } = value;
  if (typeof setting !== 'string' || !Object.hasOwn(ROLES, setting)) return null;
  report.setting = setting;
  if (setting === 'home') return ('role' in value || 'org' in value) ? null : report;
  if (typeof value.role !== 'string' || !ROLES[setting].has(value.role)) return null;
  report.role = value.role;
  if ('org' in value) {
    if (typeof value.org !== 'string' || !ORG.test(value.org)) return null;
    report.org = value.org;
  }
  return report;
}

function reply(status, body) {
  const headers = { 'Cache-Control': 'no-store' };
  if (body === undefined) return new Response(null, { status, headers });
  return new Response(JSON.stringify(body), { status, headers: { ...headers, 'Content-Type': 'application/json' } });
}

// The POST handler, apart from Pages so that tests can give it a request and a fake D1.
export async function handleReport(request, db, now = new Date()) {
  if (!db) return reply(503, { error: 'not configured' });
  const declared = Number(request.headers.get('Content-Length') || 0);
  if (declared > MAX_BODY) return reply(413, { error: 'too large' });
  const raw = await request.text();
  if (raw.length > MAX_BODY) return reply(413, { error: 'too large' });
  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return reply(400, { error: 'bad json' });
  }
  const report = parseReport(value);
  if (!report) return reply(400, { error: 'bad report' });
  await db.prepare('INSERT OR IGNORE INTO active_machines (day, id, version, edition, setting, role, org, wait) '
    + 'VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .bind(utcDay(now), report.id, report.version, report.edition, report.setting, report.role, report.org, report.wait)
    .run();
  return reply(204);
}

export function methodNotAllowed() {
  return new Response(JSON.stringify({ error: 'method not allowed' }), {
    status: 405,
    headers: { Allow: 'POST', 'Cache-Control': 'no-store', 'Content-Type': 'application/json' },
  });
}
