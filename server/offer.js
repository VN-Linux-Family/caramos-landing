// The offer to move CaramOS 1.7 computers to CaramOS 2 (migrations/0010_two_lines.sql), in the stages of the design of
// the upgrade: the daily look first, then volunteers (a lab, the test computer), then 5, 25 and 100 % of the computers
// whose look found nothing that stops.
//
// From the caramos-ota of 1.x that carries the offer on (not 1.7.0.3), a computer asks once a day, and again right before it shows the offer or starts:
//   GET /api/upgrade-offer?to=2  ->  200 {"schema": 1, "to": "2", "look": false, "volunteers": false, "percent": 0}
//   look        true: run the daily look and send its codes in the daily count ("up", server/active.js)
//   volunteers  true: a computer whose owner has asked for the offer on that computer sees it
//   percent     the offer is shown to a computer whose fixed number (0 to 99, the one of the rollout) is below it, if
//               its own look found nothing that stops. volunteers and percent imply look.
// The request carries nothing about the computer, and nothing about it is stored.
//
// Unlike a rollout row, NO ROW MEANS CLOSED: nothing is looked at and nothing is offered. That is also what a computer
// must do with any answer it cannot use (a failed database is 503, a malformed answer, no answer): the offer is a
// choice, never an update that someone waits for, so in doubt it is not shown. Deleting the row or setting it to
// nothing is the emergency stop; a computer that has not started the upgrade yet asks again before it starts.
//
// The offer is set at /quan-tri (server/admin.js), section "Lời mời lên CaramOS 2". There is no token that can change it.
import { nowUtc } from './notices.js';

// The lines that can be offered. Only 2 for now: the move from 1.7 (Ubuntu 24.04) to 2.x (Ubuntu 26.04).
export const TARGETS = ['2'];
const HEADERS = { 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' };
export const CLOSED = { look: false, volunteers: false, percent: 0 };

function reply(status, body, extra = {}) {
  return new Response(JSON.stringify(body), {
    status, headers: { ...HEADERS, 'Content-Type': 'application/json; charset=utf-8', ...extra },
  });
}

// What a row says, as the computers get it; CLOSED for no row. null for a row that breaks its own rules.
export function offerOf(row) {
  if (!row) return { ...CLOSED };
  const flag = (value) => value === 0 || value === 1;
  if (!flag(row.look) || !flag(row.volunteers) || !Number.isInteger(row.percent) || row.percent < 0 || row.percent > 100) return null;
  const volunteers = row.volunteers === 1;
  const percent = row.percent;
  return { look: row.look === 1 || volunteers || percent > 0, volunteers, percent };
}

export async function getOffer(db, target) {
  return db.prepare('SELECT * FROM upgrade_offer WHERE target = ?1').bind(target).first();
}

// GET /api/upgrade-offer?to=<target>.
export async function handleOfferGet(request, db) {
  const asked = new URL(request.url).searchParams.getAll('to');
  if (asked.length !== 1 || !TARGETS.includes(asked[0])) return reply(400, { error: 'bad target' });
  const to = asked[0];
  if (!db) return reply(503, { error: 'not configured' });
  let row;
  try {
    row = await getOffer(db, to);
  } catch {
    return reply(503, { error: 'database unavailable' });
  }
  const offer = offerOf(row);
  if (!offer) return reply(500, { error: 'bad row' });
  return reply(200, { schema: 1, to, ...offer });
}

export function methodNotAllowed() {
  return reply(405, { error: 'method not allowed' }, { Allow: 'GET' });
}

// ---------------------------------------------------------------------------------------------------------------------
// For /quan-tri

// "look volunteers percent" of a row, '' for none: what the list of changes keeps.
export function stateText(row) {
  return row ? `${row.look} ${row.volunteers} ${row.percent}` : '';
}

// The form: {offer} or {errors} (in Vietnamese). An empty percentage is an error, never 0.
export function parseOfferForm(form) {
  const errors = [];
  const target = String(form.get('to') ?? '');
  if (!TARGETS.includes(target)) errors.push('Không có dòng CaramOS này.');
  const typed = String(form.get('percent') ?? '').trim().replace(/\s*%$/, '');
  let percent = null;
  if (!typed) errors.push('Cần nhập tỷ lệ, từ 0 đến 100. Ô trống không có nghĩa là 0.');
  else if (!/^\d{1,3}$/.test(typed) || Number(typed) > 100) errors.push('Tỷ lệ phải là số nguyên từ 0 đến 100.');
  else percent = Number(typed);
  if (errors.length) return { errors };
  const volunteers = form.get('volunteers') ? 1 : 0;
  // Volunteers and a percentage need the look: the computer decides by it.
  const look = form.get('look') || volunteers || percent > 0 ? 1 : 0;
  return { offer: { target, look, volunteers, percent } };
}

// Sets the offer and lists the change, in one transaction. seen is stateText of what the person saw; when the row says
// something else by now, nothing is changed. A stop (everything off) always goes through. {saved, row}.
export async function setOffer(db, offer, who, now = new Date(), seen = undefined) {
  const at = nowUtc(now);
  const stop = !offer.look && !offer.volunteers && !offer.percent;
  const current = "COALESCE((SELECT look || ' ' || volunteers || ' ' || percent FROM upgrade_offer WHERE target = ?1), '')";
  const check = seen !== undefined && !stop;
  // ?1 target ... ?6 at, ?7 the state after, ?8 the state seen (only when checked).
  const values = [offer.target, offer.look, offer.volunteers, offer.percent, who, at, stateText(offer), ...(check ? [seen] : [])];
  const unchanged = check ? `${current} = ?8` : '?7 = ?7';
  const results = await db.batch([
    db.prepare('INSERT INTO upgrade_offer_changes (target, before, after, changed_by, changed_at) '
      + `SELECT ?1, ${current}, ?7, ?5, ?6 WHERE ${unchanged}`).bind(...values),
    db.prepare('INSERT INTO upgrade_offer (target, look, volunteers, percent, changed_by, changed_at) '
      + `SELECT ?1, ?2, ?3, ?4, ?5, ?6 WHERE ${unchanged} `
      + 'ON CONFLICT (target) DO UPDATE SET look = excluded.look, volunteers = excluded.volunteers, percent = excluded.percent, '
      + 'changed_by = excluded.changed_by, changed_at = excluded.changed_at').bind(...values),
    db.prepare('SELECT * FROM upgrade_offer WHERE target = ?1').bind(offer.target),
  ]);
  return { saved: results[1].meta?.changes === 1, row: results[2].results?.[0] || null };
}

// The last changes, newest first.
export async function offerChanges(db, limit = 20) {
  const { results } = await db.prepare('SELECT * FROM upgrade_offer_changes ORDER BY id DESC LIMIT ?1').bind(limit).all();
  return results || [];
}

// In words, for the page: what the computers do with a row.
export function offerWords(row) {
  const offer = offerOf(row);
  if (!offer) return 'Dòng này sai, máy coi như đang tắt.';
  if (!offer.look) return 'Đang tắt: máy 1.7 không xem gì và không thấy lời mời.';
  const parts = ['máy 1.7 xem mỗi ngày có gì cản việc nâng cấp và báo mã về trang thống kê'];
  if (offer.volunteers) parts.push('máy tự nguyện thấy lời mời');
  if (offer.percent > 0) parts.push(`${offer.percent}% số máy không có gì cản thấy lời mời`);
  else parts.push('chưa máy nào khác thấy lời mời');
  return `Đang bật: ${parts.join('; ')}.`;
}
