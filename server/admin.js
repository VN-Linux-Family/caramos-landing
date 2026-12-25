// /quan-tri: where the CaramOS team writes the notices that every CaramOS computer shows (server/notices.js), and sets
// at how many percent a CaramOS release is open (Tỷ lệ phát hành, server/rollout.js). That section is the emergency
// stop of a bad release, used from a phone: it comes first, and a row is stopped with one button.
//
// One account. Its name and password hash are Pages secrets (ADMIN_USER, ADMIN_PASSWORD_HASH: "pbkdf2-sha256$<rounds>$
// <salt>$<hash>", made by scripts/admin-password.mjs), as is ADMIN_SESSION_SECRET, which signs the session cookie;
// nothing of it is in this public repository, and without them /quan-tri answers 404. A session lasts 12 hours. Eight
// failed sign-ins from one address in 15 minutes close the door for that address for 15 minutes; the address itself is
// not stored, only an HMAC of it. Every POST must come from this site (fromThisSite), and the cookie is SameSite=Strict.
// The pages have no script, no outside resource, and cannot be framed.
import { escapeHtml } from './stats.js';
import {
  CONDITIONS, EDITIONS, LEVELS, LIMITS, deleteNotice, getNotice, listNotices, parseForm, saveNotice, vietnamFromUtc,
} from './notices.js';
import {
  deletePercent, getRollout, listRollout, parsePercent, recentChanges, setPercent, validRelease, withoutLeadingZeros,
} from './rollout.js';
import { AUDIENCES, LINES } from './notices.js';
import { TARGETS, getOffer, offerChanges, offerOf, offerWords, parseOfferForm, setOffer, stateText } from './offer.js';

export const COOKIE = 'caramos_admin';
const SESSION_SECONDS = 12 * 3600;
const ROUNDS = 100000;
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 8;
const encoder = new TextEncoder();

export const LEVEL_LABEL = { info: 'Thông tin', warning: 'Cảnh báo', critical: 'Khẩn' };
export const EDITION_LABEL = { all: 'Cả hai bản', cinnamon: 'Cinnamon', xfce: 'Xfce' };
export const CONDITION_LABEL = { all: 'Mọi máy', 'update-waiting': 'Máy có bản cập nhật chưa cài',
  'update-failing': 'Máy cập nhật đang bị lỗi' };
// The audiences of migration 0009: only computers that know them get such a notice (server/notices.js).
export const AUDIENCE_LABEL = { '': 'Không chọn', 'up-ready': 'Máy 1.7 không có gì cản việc lên CaramOS 2 (bản 1.x có lời mời)',
  'up-blocked': 'Máy 1.7 có điều cản việc lên CaramOS 2 (bản 1.x có lời mời)', 'up-byhand': 'Máy đã lên Linux Mint 27 bằng công cụ của Mint (bản 1.x có lời mời)',
  upgraded: 'Máy đã nâng lên CaramOS 2 (không phải cài mới)' };
export const LINE_LABEL = { all: 'Mọi dòng', 1: 'Chỉ CaramOS 1.x (tới 1.999)', 2: 'Chỉ CaramOS 2.x (từ 2.0)' };

function base64(bytes) {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function unbase64(text) {
  return Uint8Array.from(atob(text), (c) => c.charCodeAt(0));
}

// Equal strings, compared in constant time for their length.
export function sameText(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function hashPassword(password, salt = crypto.getRandomValues(new Uint8Array(16)), rounds = ROUNDS) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: rounds }, key, 256);
  return `pbkdf2-sha256$${rounds}$${base64(salt)}$${base64(new Uint8Array(bits))}`;
}

export async function verifyPassword(password, stored) {
  const parts = String(stored || '').split('$');
  if (parts.length !== 4 || parts[0] !== 'pbkdf2-sha256' || typeof password !== 'string') return false;
  const rounds = Number(parts[1]);
  // Cloudflare's PBKDF2 stops at 100 000 rounds.
  if (!Number.isInteger(rounds) || rounds < 10000 || rounds > 100000) return false;
  let salt;
  try {
    salt = unbase64(parts[2]);
  } catch {
    return false;
  }
  return sameText(await hashPassword(password, salt, rounds), String(stored));
}

async function hmac(secret, message) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false,
    ['sign']);
  const signature = new Uint8Array(await crypto.subtle.sign('HMAC', key, encoder.encode(message)));
  return base64(signature).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function makeSession(secret, user, now = new Date()) {
  const expires = Math.floor(now.getTime() / 1000) + SESSION_SECONDS;
  return `${expires}.${await hmac(secret, `session:${user}:${expires}`)}`;
}

export function cookieValue(header, name = COOKIE) {
  for (const part of String(header || '').split(';')) {
    const [key, ...rest] = part.trim().split('=');
    if (key === name) return rest.join('=');
  }
  return '';
}

export async function validSession(value, secret, user, now = new Date()) {
  const [expires, signature] = String(value || '').split('.');
  if (!/^\d{9,11}$/.test(expires || '') || !signature) return false;
  if (Number(expires) <= Math.floor(now.getTime() / 1000)) return false;
  return sameText(await hmac(secret, `session:${user}:${expires}`), signature);
}

function configured(env) {
  return Boolean(env.DB && env.ADMIN_USER && env.ADMIN_PASSWORD_HASH && env.ADMIN_SESSION_SECRET
    && String(env.ADMIN_SESSION_SECRET).length >= 32);
}

async function visitor(request, env) {
  return hmac(env.ADMIN_SESSION_SECRET, `address:${request.headers.get('CF-Connecting-IP') || ''}`);
}

export async function tooManyFailures(db, who, now = new Date()) {
  const since = new Date(now.getTime() - WINDOW_MS).toISOString();
  const row = await db.prepare('SELECT COUNT(*) AS n FROM admin_attempts WHERE who = ?1 AND at > ?2').bind(who, since).first();
  return (row?.n || 0) >= MAX_FAILURES;
}

async function recordFailure(db, who, now = new Date()) {
  const dayAgo = new Date(now.getTime() - 24 * 3600 * 1000).toISOString();
  await db.batch([
    db.prepare('INSERT INTO admin_attempts (who, at) VALUES (?1, ?2)').bind(who, now.toISOString()),
    db.prepare('DELETE FROM admin_attempts WHERE at < ?1').bind(dayAgo),
  ]);
}

// ---------------------------------------------------------------------------------------------------------------------
// Pages

const HEADERS = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  // Not no-referrer: under it a browser sends "Origin: null" with the page's own forms, and fromThisSite refuses them.
  // same-origin still sends nothing to other sites (a notice's link).
  'Referrer-Policy': 'same-origin',
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
};

function page(title, body, status = 200, extra = {}) {
  const html = `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive"><meta name="referrer" content="same-origin">
<title>${escapeHtml(title)}</title>
<style>
:root{--bg:#f7f8f6;--fg:#1d2420;--dim:#5e6862;--line:#dfe4e0;--card:#fff;--accent:#2f7d4f;--warn:#b7791f;--bad:#b42318}
@media (prefers-color-scheme:dark){:root{--bg:#151a17;--fg:#e9eeea;--dim:#a2aca5;--line:#2c3530;--card:#1d2420;--accent:#4caf78;--bad:#f97066}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:860px;margin:0 auto;padding:24px 16px 48px}h1{font-size:24px;margin:0 0 4px}h2{font-size:18px;margin:28px 0 10px}
.dim{color:var(--dim)}a{color:var(--accent)}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px;margin:12px 0}
.notice h3{margin:0 0 6px;font-size:16px}.notice p{margin:0;white-space:pre-wrap}.meta{color:var(--dim);font-size:13px;margin-top:8px}
.tag{display:inline-block;font-size:12px;font-weight:600;border-radius:6px;padding:1px 8px;margin-right:6px;border:1px solid var(--line)}
.tag.warning{color:var(--warn)}.tag.critical{color:var(--bad)}.tag.off{color:var(--dim)}
.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:10px}
label{display:block;font-weight:600;margin:14px 0 4px}label small{font-weight:400;color:var(--dim)}
input[type=text],input[type=password],input[type=datetime-local],textarea,select{width:100%;font:inherit;color:inherit;background:var(--card);border:1px solid var(--line);border-radius:8px;padding:8px 10px}
textarea{min-height:120px;resize:vertical}.two{display:grid;grid-template-columns:1fr 1fr;gap:12px}@media (max-width:600px){.two{grid-template-columns:1fr}}
button,.button{font:inherit;font-weight:600;border-radius:8px;padding:8px 14px;border:1px solid var(--line);background:var(--card);color:var(--fg);cursor:pointer;text-decoration:none;display:inline-block}
button.primary{background:var(--accent);border-color:var(--accent);color:#fff}button.danger{color:var(--bad)}
.errors{border-color:var(--bad);color:var(--bad)}.ok{border-color:var(--accent)}
form.inline{display:inline}header{display:flex;justify-content:space-between;align-items:center;gap:12px}
.rollout-head{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap}.rollout-head strong{font-size:18px}.pct{font-size:24px;font-weight:700}
.stopped .pct{color:var(--bad)}.row input.narrow{width:5.5em}h3{font-size:16px;margin:20px 0 8px}
.scroll{overflow-x:auto}table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line);border-radius:12px;font-size:14px}
th,td{text-align:left;padding:6px 10px;border-bottom:1px solid var(--line);white-space:nowrap}th{color:var(--dim);font-weight:600}tr:last-child td{border-bottom:0}
@media (max-width:600px){th,td{white-space:normal;padding:6px}}
</style></head><body><main>${body}</main></body></html>`;
  return new Response(html, { status, headers: { ...HEADERS, 'Content-Type': 'text/html; charset=utf-8', ...extra } });
}

function redirect(location, cookie) {
  const headers = { ...HEADERS, Location: location };
  if (cookie) headers['Set-Cookie'] = cookie;
  return new Response(null, { status: 303, headers });
}

function notFound() {
  return new Response('Not found', { status: 404, headers: { ...HEADERS, 'Content-Type': 'text/plain; charset=utf-8' } });
}

// A change that came after the session had ended: which part it was for goes along through the sign-in (chua-luu), so that
// the page can say that it was not saved. Only these words are taken, and nothing of the form itself.
const LOST = {
  'ty-le': 'Phiên đăng nhập đã hết, nên thay đổi tỷ lệ vừa rồi CHƯA được lưu.',
  'thong-bao': 'Phiên đăng nhập đã hết, nên thay đổi thông báo vừa rồi CHƯA được lưu.',
  'nang-cap': 'Phiên đăng nhập đã hết, nên thay đổi lời mời lên CaramOS 2 vừa rồi CHƯA được lưu.',
};
const lostPart = (value) => (typeof value === 'string' && Object.hasOwn(LOST, value) ? value : '');

function lostBy(path) {
  if (path.startsWith('ty-le/')) return 'ty-le';
  if (path.startsWith('nang-cap/')) return 'nang-cap';
  return ['luu', 'xoa', 'bat-tat'].includes(path) ? 'thong-bao' : '';
}

function loginPage(message = '', status = 200, lost = '') {
  return page('Đăng nhập: quản trị CaramOS', `<h1>Quản trị CaramOS</h1>
<p class="dim">Đăng nhập để đặt tỷ lệ phát hành và viết thông báo gửi tới các máy đang dùng CaramOS.</p>
${lost ? `<div class="card errors">${LOST[lost]} Đăng nhập rồi làm lại.</div>` : ''}
${message ? `<div class="card errors">${escapeHtml(message)}</div>` : ''}
<form class="card" method="post" action="/quan-tri/dang-nhap">
${lost ? `<input type="hidden" name="chua-luu" value="${lost}">` : ''}
<label for="user">Tài khoản</label><input type="text" id="user" name="user" autocomplete="username" required>
<label for="password">Mật khẩu</label><input type="password" id="password" name="password" autocomplete="current-password" required>
<div class="row"><button class="primary" type="submit">Đăng nhập</button></div>
</form>`, status);
}

function target(row) {
  const parts = [EDITION_LABEL[row.editions] || row.editions];
  // The bounds of a whole line (LINES) in its name.
  if (!row.min_version && row.max_version === LINES[1].max) parts.push('mọi bản CaramOS 1.x');
  else if (row.min_version === LINES[2].min && !row.max_version) parts.push('mọi bản CaramOS 2.x');
  else if (row.min_version && row.max_version) parts.push(`bản ${row.min_version} đến ${row.max_version}`);
  else if (row.min_version) parts.push(`bản ${row.min_version} trở lên`);
  else if (row.max_version) parts.push(`bản ${row.max_version} trở về trước`);
  else parts.push('mọi phiên bản');
  parts.push(row.audience ? AUDIENCE_LABEL[row.audience] || row.audience : CONDITION_LABEL[row.condition] || row.condition);
  return parts.join(' · ');
}

function when(row) {
  const show = (utc) => vietnamFromUtc(utc).replace('T', ' ');
  return row.ends_at ? `Từ ${show(row.starts_at)} đến ${show(row.ends_at)} (giờ Việt Nam)` : `Từ ${show(row.starts_at)} (giờ Việt Nam), không hẹn ngày tắt`;
}

const showTime = (utc) => vietnamFromUtc(utc).replace('T', ' ');
const showPercent = (value) => (value === null || value === undefined ? '' : `${value}%`);

// Tỷ lệ phát hành: what a number does, the form for a new row, each row with its own form, and the latest changes.
// rollout is {rows, more, changes} or {failed: true}; form is what was typed when it was refused, with its errors, or the
// flash after a change, or the alert when a change was not saved. Each row's form carries the number it was opened with
// (seen), so that an old page does not overwrite a newer number; the form for a new row carries an empty one.
function rolloutSection(rollout, form = {}) {
  const errors = form.errors || [];
  // The answer to a change stands in the section: the browser scrolls to #ty-le, past anything above it.
  const head = `<h2>Tỷ lệ phát hành</h2>
${form.alert ? `<div class="card errors">${escapeHtml(form.alert)}</div>` : ''}
${form.flash ? `<div class="card ok">${escapeHtml(form.flash)}</div>` : ''}
<p class="dim">Trước khi nhận bản CaramOS mới, máy hỏi trang này bản đó đang mở cho bao nhiêu phần trăm số máy. 0% là dừng, 100% là mọi máy đều nhận. Bản không có dòng nào ở đây là 100%. Sau khi lưu một phút, máy nào hỏi cũng nhận số mới. Mỗi máy chỉ hỏi sau khi bật và mỗi ngày một lần.</p>`;
  if (rollout.failed) {
    return `<section id="ty-le">
${head}<div class="card errors">Không đọc được tỷ lệ phát hành từ cơ sở dữ liệu. Lúc này máy hỏi chỉ nhận được lỗi. Máy nào đã từng nhận con số của một bản thì theo con số nhận lần cuối, nên vẫn có máy cập nhật; nếu con số đó là 0% thì máy vẫn dừng. Máy chưa từng nhận con số nào của bản đó thì đợi, nhưng không quá 14 ngày.</div>
</section>`;
  }
  const rows = rollout.rows.map((row) => {
    const release = escapeHtml(row.release);
    const stop = row.percent === 0 ? '' : `<form class="inline" method="post" action="/quan-tri/ty-le/luu"><input type="hidden" name="release" value="${release}"><input type="hidden" name="percent" value="0"><button class="danger" type="submit">Dừng: đặt 0%</button></form>`;
    return `<div class="card${row.percent === 0 ? ' stopped' : ''}">
<div class="rollout-head"><strong>${release}</strong><span class="pct">${escapeHtml(row.percent)}%</span>${row.percent === 0 ? '<span class="tag critical">Đang dừng</span>' : ''}</div>
<p class="meta">Đổi lần cuối: ${escapeHtml(row.changed_by)}, ${escapeHtml(showTime(row.changed_at))} (giờ Việt Nam)</p>
<div class="row"><form class="inline" method="post" action="/quan-tri/ty-le/luu"><input type="hidden" name="release" value="${release}"><input type="hidden" name="seen" value="${escapeHtml(row.percent)}"><input class="narrow" type="text" inputmode="numeric" name="percent" value="${escapeHtml(row.percent)}" aria-label="Tỷ lệ mới cho bản ${release}"> <button type="submit">Lưu</button></form>
${stop}<a class="button" href="/quan-tri/ty-le/xoa?ban=${encodeURIComponent(row.release)}">Xóa</a></div>
</div>`;
  }).join('');
  const changes = rollout.changes.map((c) => `<tr><td>${escapeHtml(showTime(c.changed_at))}</td><td>${escapeHtml(c.release)}</td>`
    + `<td>${c.old_percent === null ? 'chưa có' : escapeHtml(showPercent(c.old_percent))}</td>`
    + `<td>${c.new_percent === null ? 'đã xóa: 100%' : escapeHtml(showPercent(c.new_percent))}</td><td>${escapeHtml(c.changed_by)}</td></tr>`).join('');
  return `<section id="ty-le">
${head}
${errors.length ? `<div class="card errors">${errors.map((e) => `<div>${escapeHtml(e)}</div>`).join('')}</div>` : ''}
<form class="card" method="post" action="/quan-tri/ty-le/luu"><input type="hidden" name="seen" value="">
<div class="two"><div><label for="release">Bản <small>(ví dụ 1.7.0.2)</small></label><input type="text" id="release" name="release" value="${escapeHtml(form.release ?? '')}" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="1.7.0.2"></div>
<div><label for="percent">Tỷ lệ <small>(%, từ 0 đến 100)</small></label><input type="text" inputmode="numeric" id="percent" name="percent" value="${escapeHtml(form.percent ?? '')}" autocomplete="off" placeholder="5"></div></div>
<div class="row"><button class="primary" type="submit">Lưu tỷ lệ</button></div>
</form>
${rows || '<p class="dim">Chưa có bản nào có dòng ở đây: mọi bản đều mở cho mọi máy.</p>'}
${rollout.more ? '<p class="dim">Danh sách này không hiện hết các bản. Muốn dừng một bản không thấy ở đây thì nhập bản đó vào ô ở trên, tỷ lệ 0.</p>' : ''}
<h3>Thay đổi gần đây</h3>
${changes ? `<div class="scroll"><table><thead><tr><th>Lúc (giờ Việt Nam)</th><th>Bản</th><th>Trước</th><th>Sau</th><th>Ai</th></tr></thead><tbody>${changes}</tbody></table></div>` : '<p class="dim">Chưa có thay đổi nào.</p>'}
</section>`;
}

// Lời mời lên CaramOS 2 (server/offer.js): what the row does now, one form, a button that turns everything off, the
// latest changes. offer is {row, changes} or {failed: true}; form as in rolloutSection.
function offerSection(offer, form = {}) {
  const head = `<h2>Lời mời lên CaramOS 2</h2>
${form.alert ? `<div class="card errors">${escapeHtml(form.alert)}</div>` : ''}
${form.flash ? `<div class="card ok">${escapeHtml(form.flash)}</div>` : ''}
<p class="dim">Máy CaramOS 1.7 (từ bản 1.x có lời mời lên CaramOS 2) hỏi trang này mỗi ngày một lần, và hỏi lại ngay trước khi hiện lời mời hay bắt đầu nâng cấp. Không có dòng nào là đang tắt: máy không xem gì, không ai thấy lời mời. Khác với tỷ lệ phát hành, ở đây trống là tắt.</p>`;
  if (offer.failed) {
    return `<section id="nang-cap">
${head}<div class="card errors">Không đọc được lời mời từ cơ sở dữ liệu. Lúc này máy hỏi chỉ nhận được lỗi, và máy coi lỗi là đang tắt: không ai thấy lời mời.</div>
</section>`;
  }
  const { row } = offer;
  const now = offerOf(row) || { look: false, volunteers: false, percent: 0 };
  const errors = form.errors || [];
  const checked = (on) => (on ? ' checked' : '');
  const changes = offer.changes.map((c) => `<tr><td>${escapeHtml(showTime(c.changed_at))}</td><td>${escapeHtml(stateWords(c.before))}</td>`
    + `<td>${escapeHtml(stateWords(c.after))}</td><td>${escapeHtml(c.changed_by)}</td></tr>`).join('');
  return `<section id="nang-cap">
${head}
<div class="card${now.look ? '' : ' stopped'}"><div class="rollout-head"><strong>Lên CaramOS 2</strong><span class="pct">${now.look ? `${escapeHtml(now.percent)}%` : 'Tắt'}</span></div>
<p>${escapeHtml(offerWords(row))}</p>
${row ? `<p class="meta">Đổi lần cuối: ${escapeHtml(row.changed_by)}, ${escapeHtml(showTime(row.changed_at))} (giờ Việt Nam)</p>` : ''}
${now.look ? `<form class="inline" method="post" action="/quan-tri/nang-cap/luu"><input type="hidden" name="to" value="2"><input type="hidden" name="percent" value="0"><button class="danger" type="submit">Tắt hết: không ai thấy lời mời</button></form>` : ''}</div>
${errors.length ? `<div class="card errors">${errors.map((e) => `<div>${escapeHtml(e)}</div>`).join('')}</div>` : ''}
<form class="card" method="post" action="/quan-tri/nang-cap/luu"><input type="hidden" name="to" value="2"><input type="hidden" name="seen" value="${escapeHtml(stateText(row))}">
<label><input type="checkbox" name="look" value="1"${checked(now.look)}> Máy 1.7 xem mỗi ngày có gì cản việc nâng cấp, và báo mã về trang thống kê. Chưa ai thấy lời mời.</label>
<label><input type="checkbox" name="volunteers" value="1"${checked(now.volunteers)}> Máy tự nguyện thấy lời mời: máy thử nghiệm, phòng máy đã nhận lời, người đã tự bật trên máy mình.</label>
<label for="offer-percent">Tỷ lệ máy thấy lời mời <small>(%, 0 đến 100; chỉ máy không có gì cản)</small></label><input class="narrow" type="text" inputmode="numeric" id="offer-percent" name="percent" value="${escapeHtml(form.percent ?? now.percent)}" autocomplete="off">
<div class="row"><button class="primary" type="submit">Lưu lời mời</button></div>
</form>
<h3>Thay đổi gần đây</h3>
${changes ? `<div class="scroll"><table><thead><tr><th>Lúc (giờ Việt Nam)</th><th>Trước</th><th>Sau</th><th>Ai</th></tr></thead><tbody>${changes}</tbody></table></div>` : '<p class="dim">Chưa có thay đổi nào.</p>'}
</section>`;
}

// "1 1 5" of the list of changes, in words.
function stateWords(text) {
  if (!text) return 'không có dòng: tắt';
  const [look, volunteers, percent] = text.split(' ').map(Number);
  if (!look && !volunteers && !percent) return 'tắt';
  return [look ? 'xem' : '', volunteers ? 'tự nguyện' : '', `${percent}%`].filter(Boolean).join(', ');
}

async function readOffer(db) {
  try {
    return { row: await getOffer(db, TARGETS[0]), changes: await offerChanges(db) };
  } catch {
    return { failed: true };
  }
}

// What the section shows. The row of the release that the page speaks about comes first, also when the list is too long
// for it.
async function readRollout(db, release = null) {
  try {
    const { rows, more } = await listRollout(db);
    const changes = await recentChanges(db);
    const row = validRelease(release) ? await getRollout(db, release) : null;
    return { rows: row ? [row, ...rows.filter((other) => other.release !== release)] : rows, more, changes };
  } catch {
    return { failed: true };
  }
}

// The percentage a form was opened with; null when it was opened without a row, or before the forms carried it.
function seenPercent(form) {
  const value = form.get('seen');
  return typeof value === 'string' && /^\d{1,3}$/.test(value) ? Number(value) : null;
}

// The number changed after the page was opened: what is in force now, and how to go on.
function notSaved(release, seen, row) {
  if (!row) {
    return `Chưa lưu gì, vì trang bạn mở đã cũ: lúc đó bản ${release} ở ${seen}%, bây giờ không còn dòng nào nên mọi máy đều nhận (100%). Muốn đặt lại thì nhập bản và tỷ lệ vào ô ở dưới.`;
  }
  const next = 'Muốn đổi thì sửa số ở dòng của bản đó rồi bấm Lưu.';
  if (seen === null) return `Chưa lưu gì: bản ${release} đã có dòng ở dưới, đang ở ${row.percent}%. ${next}`;
  return `Chưa lưu gì, vì trang bạn mở đã cũ: lúc đó bản ${release} ở ${seen}%, bây giờ đang ở ${row.percent}%. ${next}`;
}

function notDeleted(release, seen, row) {
  const next = `Xóa dòng này thì mọi máy đều nhận bản ${release}. Vẫn muốn xóa thì bấm Xóa ở dòng đó.`;
  if (seen === null) return `Chưa xóa gì: bản ${release} đang ở ${row.percent}%. ${next}`;
  return `Chưa xóa gì, vì trang bạn mở đã cũ: lúc đó bản ${release} ở ${seen}%, bây giờ đang ở ${row.percent}%. ${next}`;
}

// The database refused a change of a percentage: nothing is changed, and the page says so.
function databaseFailed(title, what) {
  return page(title, `<h1>${escapeHtml(title)}</h1>
<div class="card errors">${escapeHtml(what)}: cơ sở dữ liệu báo lỗi. Thử lại sau ít phút.</div>
<p><a href="/quan-tri#ty-le">Quay lại</a></p>`, 503);
}

function deletePage(row) {
  const release = escapeHtml(row.release);
  return page(`Xóa dòng của bản ${row.release}`, `<h1>Xóa dòng của bản ${release}?</h1>
<div class="card errors"><p>Xóa dòng này thì mọi máy đều nhận bản ${release}. Muốn dừng thì đặt 0%.</p>
<p>Bây giờ bản ${release} đang ở ${escapeHtml(row.percent)}%.</p></div>
<div class="row"><form class="inline" method="post" action="/quan-tri/ty-le/xoa"><input type="hidden" name="release" value="${release}"><input type="hidden" name="seen" value="${escapeHtml(row.percent)}"><button class="danger" type="submit">Xóa, cho mọi máy nhận</button></form>
${row.percent === 0 ? '' : `<form class="inline" method="post" action="/quan-tri/ty-le/luu"><input type="hidden" name="release" value="${release}"><input type="hidden" name="percent" value="0"><button class="primary" type="submit">Không xóa, đặt 0%</button></form>`}
<a class="button" href="/quan-tri#ty-le">Quay lại</a></div>`);
}

function listPage(rows, flash = '', rollout = { rows: [], changes: [] }, rolloutForm = {}, status = 200, alert = '',
  offer = { row: null, changes: [] }, offerForm = {}) {
  const items = rows.map((row) => `<div class="card notice">
<div><span class="tag ${escapeHtml(row.level)}">${escapeHtml(LEVEL_LABEL[row.level] || row.level)}</span>${row.active ? '' : '<span class="tag off">Đang tắt</span>'}<span class="dim">#${escapeHtml(row.id)}</span></div>
<h3>${escapeHtml(row.title_vi)}</h3><p>${escapeHtml(row.body_vi)}</p>
${row.link_url ? `<p class="meta">Liên kết: ${escapeHtml(row.link_label_vi)} (${escapeHtml(row.link_url)})</p>` : ''}
<p class="meta">${escapeHtml(target(row))}<br>${escapeHtml(when(row))}${row.title_en ? '<br>Có bản tiếng Anh.' : '<br>Chưa có bản tiếng Anh: máy dùng tiếng Anh cũng thấy tiếng Việt.'}</p>
<div class="row"><a class="button" href="/quan-tri/sua/${escapeHtml(row.id)}">Sửa</a>
<form class="inline" method="post" action="/quan-tri/bat-tat"><input type="hidden" name="id" value="${escapeHtml(row.id)}"><button type="submit">${row.active ? 'Tắt' : 'Bật lại'}</button></form>
<form class="inline" method="post" action="/quan-tri/xoa"><input type="hidden" name="id" value="${escapeHtml(row.id)}"><button class="danger" type="submit">Xóa</button></form></div>
</div>`).join('');
  return page('Quản trị CaramOS', `<header><h1>Quản trị CaramOS</h1>
<form class="inline" method="post" action="/quan-tri/dang-xuat"><button type="submit">Đăng xuất</button></form></header>
${alert ? `<div class="card errors">${escapeHtml(alert)}</div>` : ''}
${flash ? `<div class="card ok">${escapeHtml(flash)}</div>` : ''}
${rolloutSection(rollout, rolloutForm)}
${offerSection(offer, offerForm)}
<section id="thong-bao"><h2>Thông báo tới máy CaramOS</h2>
<p class="dim">Mỗi máy CaramOS đọc danh sách này vài phút sau khi đăng nhập và cứ 4 giờ một lần, rồi hiện mỗi thông báo một lần cho mỗi người dùng. Máy chỉ hiện chữ và một liên kết, không chạy gì cả.</p>
<div class="row"><a class="button" href="/quan-tri/moi"><strong>Viết thông báo mới</strong></a></div>
<h2>Các thông báo</h2>${items || '<p class="dim">Chưa có thông báo nào.</p>'}</section>`, status);
}

function option(value, label, selected) {
  return `<option value="${escapeHtml(value)}"${value === selected ? ' selected' : ''}>${escapeHtml(label)}</option>`;
}

function formPage(row = {}, errors = []) {
  const value = (name) => escapeHtml(row[name] ?? '');
  const id = row.id ? escapeHtml(row.id) : '';
  const starts = row.starts_at && !row.starts_local ? vietnamFromUtc(row.starts_at) : (row.starts_local || '');
  const ends = row.ends_at && !row.ends_local ? vietnamFromUtc(row.ends_at) : (row.ends_local || '');
  const active = row.active === undefined ? true : Boolean(row.active);
  return page(id ? `Sửa thông báo #${id}` : 'Viết thông báo mới', `<h1>${id ? `Sửa thông báo #${id}` : 'Viết thông báo mới'}</h1>
<p><a href="/quan-tri">Quay lại danh sách</a></p>
${errors.length ? `<div class="card errors">${errors.map((e) => `<div>${escapeHtml(e)}</div>`).join('')}</div>` : ''}
<form class="card" method="post" action="/quan-tri/luu">
${id ? `<input type="hidden" name="id" value="${id}">` : ''}
<label for="level">Mức độ</label><select id="level" name="level">${LEVELS.map((l) => option(l, LEVEL_LABEL[l], row.level || 'info')).join('')}</select>
<label for="title_vi">Tiêu đề <small>(tối đa ${LIMITS.title} ký tự)</small></label><input type="text" id="title_vi" name="title_vi" maxlength="${LIMITS.title}" value="${value('title_vi')}" required>
<label for="body_vi">Nội dung <small>(chữ thường, xuống dòng giữ nguyên; tối đa ${LIMITS.body} ký tự)</small></label><textarea id="body_vi" name="body_vi" maxlength="${LIMITS.body}" required>${value('body_vi')}</textarea>
<label for="title_en">Tiêu đề tiếng Anh <small>(cho bản Xfce tiếng Anh; để trống thì máy tiếng Anh thấy tiếng Việt)</small></label><input type="text" id="title_en" name="title_en" maxlength="${LIMITS.title}" value="${value('title_en')}">
<label for="body_en">Nội dung tiếng Anh</label><textarea id="body_en" name="body_en" maxlength="${LIMITS.body}">${value('body_en')}</textarea>
<h2>Gửi tới máy nào</h2>
<div class="two"><div><label for="editions">Bản</label><select id="editions" name="editions">${EDITIONS.map((e) => option(e, EDITION_LABEL[e], row.editions || 'all')).join('')}</select></div>
<div><label for="condition">Điều kiện</label><select id="condition" name="condition">${CONDITIONS.map((c) => option(c, CONDITION_LABEL[c], row.condition || 'all')).join('')}</select></div></div>
<div class="two"><div><label for="line">Dòng CaramOS <small>(điền sẵn giới hạn phiên bản; máy nào cũng hiểu)</small></label><select id="line" name="line">${Object.keys(LINES).map((l) => option(l, LINE_LABEL[l], 'all')).join('')}</select></div>
<div><label for="audience">Nhóm máy của CaramOS 2 <small>(máy chưa có bản 1.x có lời mời thì không nhận thông báo có nhóm)</small></label><select id="audience" name="audience">${AUDIENCES.map((a) => option(a, AUDIENCE_LABEL[a], row.audience || '')).join('')}</select></div></div>
<div class="two"><div><label for="min_version">Phiên bản từ <small>(ví dụ 1.0.12; trống: không giới hạn)</small></label><input type="text" id="min_version" name="min_version" value="${value('min_version')}" placeholder="1.0.1"></div>
<div><label for="max_version">Phiên bản đến <small>(trống: không giới hạn)</small></label><input type="text" id="max_version" name="max_version" value="${value('max_version')}" placeholder="1.5.1"></div></div>
<h2>Liên kết <small class="dim">(không bắt buộc, chỉ trang trên vietnamlinuxfamily.net)</small></h2>
<label for="link_url">Địa chỉ</label><input type="text" id="link_url" name="link_url" value="${value('link_url')}" placeholder="https://caramos.vietnamlinuxfamily.net/...">
<div class="two"><div><label for="link_label_vi">Nhãn nút</label><input type="text" id="link_label_vi" name="link_label_vi" maxlength="${LIMITS.label}" value="${value('link_label_vi')}" placeholder="Xem hướng dẫn"></div>
<div><label for="link_label_en">Nhãn nút tiếng Anh</label><input type="text" id="link_label_en" name="link_label_en" maxlength="${LIMITS.label}" value="${value('link_label_en')}" placeholder="See how"></div></div>
<h2>Thời gian <small class="dim">(giờ Việt Nam)</small></h2>
<div class="two"><div><label for="starts_at">Bắt đầu <small>(trống: ngay khi lưu)</small></label><input type="datetime-local" id="starts_at" name="starts_at" value="${escapeHtml(starts)}"></div>
<div><label for="ends_at">Kết thúc <small>(trống: tới khi tắt)</small></label><input type="datetime-local" id="ends_at" name="ends_at" value="${escapeHtml(ends)}"></div></div>
<label><input type="checkbox" name="active" value="1"${active ? ' checked' : ''}> Đang bật</label>
<div class="row"><button class="primary" type="submit">Lưu</button><a class="button" href="/quan-tri">Hủy</a></div>
</form>`);
}

function sessionCookie(value, maxAge) {
  return `${COOKIE}=${value}; Path=/quan-tri; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;
}

// A POST sent by a page of this site. Browsers say so in Sec-Fetch-Site, which no page script can set, and in Origin
// unless the sending page's referrer policy is no-referrer: then Origin is "null" (a page opened before the policy
// changed). Another site's form or script gets Sec-Fetch-Site cross-site or same-site and its own Origin.
export function fromThisSite(request, url) {
  const site = request.headers.get('Sec-Fetch-Site');
  if (site) return site === 'same-origin';
  return request.headers.get('Origin') === url.origin;
}

function idFrom(form) {
  const id = Number(form.get('id'));
  return Number.isInteger(id) && id > 0 ? id : null;
}

// /quan-tri and everything under it. path is what follows /quan-tri, without slashes at either end.
export async function handleAdmin(request, env, path, now = new Date()) {
  if (!configured(env)) return notFound();
  const url = new URL(request.url);
  const method = request.method.toUpperCase();
  if (method === 'POST' && !fromThisSite(request, url)) {
    return new Response('Forbidden', { status: 403, headers: { ...HEADERS, 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const db = env.DB;
  const user = String(env.ADMIN_USER);
  if (method === 'POST' && path === 'dang-nhap') {
    const who = await visitor(request, env);
    const form = await request.formData();
    const lost = lostPart(form.get('chua-luu'));
    if (await tooManyFailures(db, who, now)) return loginPage('Sai mật khẩu nhiều lần. Thử lại sau 15 phút.', 429, lost);
    const okUser = sameText(String(form.get('user') || ''), user);
    const okPassword = await verifyPassword(String(form.get('password') || ''), env.ADMIN_PASSWORD_HASH);
    if (!okUser || !okPassword) {
      await recordFailure(db, who, now);
      return loginPage('Tài khoản hoặc mật khẩu không đúng.', 401, lost);
    }
    const back = { 'ty-le': '/quan-tri?chua-luu=ty-le#ty-le', 'thong-bao': '/quan-tri?chua-luu=thong-bao' }[lost] || '/quan-tri';
    return redirect(back, sessionCookie(await makeSession(env.ADMIN_SESSION_SECRET, user, now), SESSION_SECONDS));
  }
  const signedIn = await validSession(cookieValue(request.headers.get('Cookie')), env.ADMIN_SESSION_SECRET, user, now);
  const lost = lostPart(url.searchParams.get('chua-luu'));
  if (!signedIn) {
    if (method === 'GET' && (path === '' || path === 'moi' || path.startsWith('sua/') || path === 'ty-le/xoa')) return loginPage('', 200, lost);
    const part = method === 'POST' ? lostBy(path) : '';
    return redirect(part ? `/quan-tri?chua-luu=${part}` : '/quan-tri');
  }
  if (method === 'GET' && path === '') {
    const saved = url.searchParams.get('da-luu');
    const savedRelease = url.searchParams.get('ty-le');
    const deleted = url.searchParams.get('da-xoa-ty-le');
    const rollout = await readRollout(db, savedRelease || deleted);
    const flash = saved ? `Đã lưu thông báo #${saved}. Các máy nhận trong vài giờ tới.` : '';
    const rowOf = (release) => rollout.rows.find((row) => row.release === release);
    let changed = '';
    if (!rollout.failed) {
      const savedRow = rowOf(savedRelease);
      if (savedRow) changed = `Đã lưu: bản ${savedRow.release} ở ${savedRow.percent}%. Từ một phút nữa, máy nào hỏi cũng nhận số này.`;
      // An old address must not say so of a release that has a row again.
      else if (validRelease(deleted) && !rowOf(deleted)) changed = `Đã xóa dòng của bản ${deleted}: mọi máy đều nhận bản này.`;
    }
    const alert = lost === 'ty-le' ? `${LOST[lost]} Xem số đang có ở dưới rồi làm lại.` : '';
    const offerFlash = url.searchParams.get('loi-moi') === 'da-luu' ? 'Đã lưu lời mời. Máy nhận trong lần hỏi tới, chậm nhất sau một ngày.' : '';
    return listPage(await listNotices(db), flash, rollout, { flash: changed, alert }, 200,
      lost === 'thong-bao' ? `${LOST[lost]} Xem danh sách ở dưới rồi làm lại.` : '', await readOffer(db),
      { flash: offerFlash, alert: lost === 'nang-cap' ? `${LOST[lost]} Xem lời mời đang có ở dưới rồi làm lại.` : '' });
  }
  if (method === 'GET' && path === 'ty-le/xoa') {
    const release = url.searchParams.get('ban');
    const row = validRelease(release) ? await getRollout(db, release) : null;
    return row ? deletePage(row) : notFound();
  }
  if (method === 'POST' && path === 'ty-le/luu') {
    const form = await request.formData();
    const release = String(form.get('release') ?? '').trim();
    const typed = form.get('percent');
    const errors = [];
    if (!release) errors.push('Cần nhập bản, ví dụ 1.7.0.2.');
    else if (!validRelease(release)) errors.push(`Bản "${release}" không đúng dạng. Viết như máy hỏi, ví dụ 1.7.0.2 hoặc 1.7.0~test5, không có phần -0caramos1.`);
    const { percent, error } = parsePercent(typeof typed === 'string' ? typed : '');
    if (error) errors.push(error);
    const plain = errors.length ? null : withoutLeadingZeros(release);
    if (plain) {
      let row;
      try {
        row = await getRollout(db, release);
      } catch {
        return databaseFailed('Chưa lưu được', `Chưa lưu được tỷ lệ của bản ${release}`);
      }
      // A row that is there can still be changed and stopped.
      if (!row) {
        errors.push(`Không máy nào hỏi về bản "${release}", vì số phiên bản không viết thừa số 0 ở đầu. Có phải bạn muốn viết ${plain}?${percent === 0 ? ' Trang chưa dừng bản nào.' : ''}`);
      }
    }
    if (errors.length) {
      return listPage(await listNotices(db), '', await readRollout(db),
        { release, percent: typeof typed === 'string' ? typed : '', errors }, 400);
    }
    // A stop is never held up by what the page showed.
    const seen = percent === 0 ? undefined : seenPercent(form);
    let result;
    try {
      result = await setPercent(db, release, percent, user, now, seen);
    } catch {
      return databaseFailed('Chưa lưu được', `Chưa lưu được tỷ lệ của bản ${release}`);
    }
    if (seen !== undefined && !result.saved) {
      return listPage(await listNotices(db), '', await readRollout(db, release), { alert: notSaved(release, seen, result.row) }, 409);
    }
    return redirect(`/quan-tri?ty-le=${encodeURIComponent(release)}#ty-le`);
  }
  if (method === 'POST' && path === 'ty-le/xoa') {
    const form = await request.formData();
    const release = String(form.get('release') ?? '');
    if (!validRelease(release)) return notFound();
    const seen = seenPercent(form);
    let result;
    try {
      result = await deletePercent(db, release, user, now, seen);
    } catch {
      return databaseFailed('Chưa xóa được', `Chưa xóa được dòng của bản ${release}`);
    }
    if (!result.row) return notFound();
    if (!result.deleted) {
      return listPage(await listNotices(db), '', await readRollout(db, release), { alert: notDeleted(release, seen, result.row) }, 409);
    }
    return redirect(`/quan-tri?da-xoa-ty-le=${encodeURIComponent(release)}#ty-le`);
  }
  if (method === 'POST' && path === 'nang-cap/luu') {
    const form = await request.formData();
    const { offer, errors } = parseOfferForm(form);
    if (errors) {
      return listPage(await listNotices(db), '', await readRollout(db), {}, 400, '', await readOffer(db),
        { errors, percent: String(form.get('percent') ?? '') });
    }
    const seenValue = form.get('seen');
    const seen = typeof seenValue === 'string' && /^(|[01] [01] \d{1,3})$/.test(seenValue) ? seenValue : undefined;
    let result;
    try {
      result = await setOffer(db, offer, user, now, seen);
    } catch {
      return databaseFailed('Chưa lưu được', 'Chưa lưu được lời mời lên CaramOS 2');
    }
    if (!result.saved) {
      return listPage(await listNotices(db), '', await readRollout(db), {}, 409, '', await readOffer(db),
        { alert: `Chưa lưu gì, vì trang bạn mở đã cũ: lời mời đã đổi thành "${stateWords(stateText(result.row))}". Xem lại rồi làm lại.` });
    }
    return redirect('/quan-tri?loi-moi=da-luu#nang-cap');
  }
  if (method === 'GET' && path === 'moi') return formPage();
  if (method === 'GET' && path.startsWith('sua/')) {
    const row = await getNotice(db, Number(path.slice(4)) || 0);
    return row ? formPage(row) : notFound();
  }
  if (method === 'POST' && path === 'dang-xuat') return redirect('/quan-tri', sessionCookie('', 0));
  if (method === 'POST' && path === 'luu') {
    const form = await request.formData();
    const id = idFrom(form);
    if (id && !(await getNotice(db, id))) return notFound();
    const { notice, errors } = parseForm(form, now);
    if (errors.length) {
      return formPage({ ...notice, id, starts_local: String(form.get('starts_at') || ''), ends_local: String(form.get('ends_at') || '') },
        errors);
    }
    const savedId = await saveNotice(db, notice, id, now);
    return redirect(`/quan-tri?da-luu=${encodeURIComponent(savedId ?? '')}`);
  }
  if (method === 'POST' && (path === 'xoa' || path === 'bat-tat')) {
    const form = await request.formData();
    const id = idFrom(form);
    const row = id ? await getNotice(db, id) : null;
    if (!row) return notFound();
    if (path === 'xoa') await deleteNotice(db, id);
    else await db.prepare('UPDATE notices SET active = ?1, updated_at = ?2 WHERE id = ?3').bind(row.active ? 0 : 1, now.toISOString().replace(/\.\d{3}Z$/, 'Z'), id).run();
    return redirect('/quan-tri');
  }
  return notFound();
}
