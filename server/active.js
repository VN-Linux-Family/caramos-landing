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
// From the caramos-ota of 1.x that carries the offer to 2.x on (not 1.7.0.3; migrations/0010_two_lines.sql), three more fields, each only when it has something to say:
// "series", the Ubuntu series ("noble", "resolute"); "up", the codes of the daily look before an upgrade to 2.x (a list,
// [] when nothing stops it), sent only while the offer of server/offer.js asks for the look; "upgrade", how the last
// upgrade to 2.x ended (one code of UPGRADES), for 30 days after it. Unknown values are kept as "other", as for "wait".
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
const FIELDS = new Set(['id', 'version', 'edition', 'setting', 'role', 'org', 'wait', 'series', 'up', 'upgrade']);
// caramos_ota.series: the Ubuntu series of CaramOS 1.x and 2.x.
export const SERIES = new Set(['noble', 'resolute']);
const SERIES_WORD = /^[a-z]{1,16}$/;
// What the daily look of that caramos-ota can find, and every other code of caramos-upgrade's own look, so that the
// probe on 1.7 and the look of the upgrade speak of one thing with one word. As of caramos-upgrade d643fdf52:
// caramos_ota/upgrade_look.py (the codes it sends), caramos_upgrade/texts.py PROBLEMS (checks.py, packages.py, room.py,
// stages.py) and REFUSALS (support.py), and "up-byhand" of caramos-ota. Some of them only tell (finding.NOTES); which
// ones stop may change from one caramos-upgrade to the next ("veyon-lab" stops in d643fdf52 and becomes a note once a lab
// on Veyon 4.11 may move one computer at a time; veyon-pupil is a note), so the site stores and counts them alike and judges none.
export const UPS = new Set([
  // caramos_ota/upgrade_look.py
  'handover', 'edition', 'live', 'file-system', 'cgroup1', 'veyon-lab', 'epoptes-lab', 'home', 'efi', 'dpkg-broken',
  'nvidia470', 'dkms', 'disk', 'boot', 'held', 'mixed',
  // caramos_upgrade/texts.py PROBLEMS, the rest
  'untried', 'veyon-old', 'dkms-kernel', 'encrypted-home', 'unseen-home', 'offline', 'source', 'lists', 'foreign-src',
  'old-address', 'new-address', 'behind', 'stays', 'dropped', 'foreign-pkg', 'local-pkg', 'missing', 'removes', 'solver',
  'unmeasured', 'no-way', 'battery', 'metered', 'metered-unknown',
  // caramos_upgrade/texts.py REFUSALS, the rest
  'arch', 'not-caramos', 'done', 'byhand', 'converting', 'mint-older', 'base',
  // caramos-ota: Linux Mint's own tool moved the computer
  'up-byhand',
  // caramos-upgrade of code-2.0-up3-u (27c58c4c3): a student computer of a Veyon lab, which goes up only when its
  // administrator starts it; a note. Its 1.x look sends nothing for a lab on Veyon 4.11 and veyon-old for one on 4.7.
  'veyon-pupil']);
const MAX_UPS = 16;
// A code of the look or of an upgrade's end: like a wait code, digits allowed (nvidia470, cgroup1).
const CODE = /^[a-z][a-z0-9-]{0,31}$/;
// How an upgrade to 2.x ended: the codes caramos-upgrade keeps in upgraded.json (endings.ENDS, "armed", "disarmed",
// "problems", "rehearsal", "dpkg-broken", the fetch-* ends of fetch.py, a refusal of support.py), and "went-back" when the
// way back to 1.7 was taken (caramos-ota renames caramos-upgrade's "returned").
export const UPGRADES = new Set(['upgraded', 'armed', 'disarmed', 'half', 'changed', 'damaged', 'weak', 'room', 'interrupted',
  'other-update', 'closed', 'no-way-back', 'snapshot-failed', 'problems', 'rehearsal', 'other-offer', 'stopped', 'busy',
  'internal', 'dpkg-broken', 'fetch-metered', 'fetch-offline', 'fetch-room', 'fetch-renewed', 'fetch-damaged', 'fetch-failed',
  'arch', 'not-caramos', 'done', 'byhand', 'converting', 'handover', 'edition', 'mint-older', 'base', 'went-back',
  // back.py of caramos-upgrade: the way back failed before it changed anything, so the computer is still on 2.x.
  'return-failed']);

// "YYYY-MM-DD" of a moment in UTC, the day the computer's id is made for.
export function utcDay(now = new Date()) {
  return now.toISOString().slice(0, 10);
}

// The report, checked: {id, version, edition, setting, role, org, wait} (the last four null when not sent) and, only
// when sent, series, up and upgrade; or null when anything is missing, extra, malformed or does not fit together.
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
  if ('series' in value) {
    if (typeof value.series !== 'string' || !SERIES_WORD.test(value.series)) return null;
    report.series = SERIES.has(value.series) ? value.series : 'other';
  }
  if ('up' in value) {
    const codes = value.up;
    if (!Array.isArray(codes) || codes.length > MAX_UPS || codes.some((code) => typeof code !== 'string' || !CODE.test(code))) return null;
    report.up = [...new Set(codes.map((code) => (UPS.has(code) ? code : 'other')))].sort().join(' ');
  }
  if ('upgrade' in value) {
    if (typeof value.upgrade !== 'string' || !CODE.test(value.upgrade)) return null;
    report.upgrade = UPGRADES.has(value.upgrade) ? value.upgrade : 'other';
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
  // A report without them (every release up to 1.7.0.3) is written as before. One with the later fields is written without them when the
  // database does not have their columns yet (migration 0010 not applied): the computer is still counted.
  const values = [utcDay(now), report.id, report.version, report.edition, report.setting, report.role, report.org, report.wait];
  const insert = (columns, row) => db.prepare(`INSERT OR IGNORE INTO active_machines (${columns}) VALUES (${row.map(() => '?').join(', ')})`)
    .bind(...row).run();
  const before = 'day, id, version, edition, setting, role, org, wait';
  const later = [report.series, report.up, report.upgrade].map((value) => value ?? null);
  if (later.every((value) => value === null)) {
    await insert(before, values);
  } else {
    try {
      await insert(`${before}, series, up, upgrade`, [...values, ...later]);
    } catch {
      await insert(before, values);
    }
  }
  return reply(204);
}

export function methodNotAllowed() {
  return new Response(JSON.stringify({ error: 'method not allowed' }), {
    status: 405,
    headers: { Allow: 'POST', 'Cache-Control': 'no-store', 'Content-Type': 'application/json' },
  });
}
