// The hidden statistics page, /thong-ke/<STATS_KEY> (functions/thong-ke/[key].js): ISO downloads (server/downloads.js)
// and the computers switched on each day (server/active.js). The key is a Pages secret, so the address is in no file
// of this public repository; a wrong key answers 404. The page is rendered here, has no script, tells search engines
// not to index it, and sends no Referer, so its address does not leak through its links.
import { vietnamDay } from './downloads.js';
import { utcDay } from './active.js';

const DAYS = 30;
// Rows that are not a person's click (server/downloads.js, migrations/0005_download_kinds.sql), in words.
const REASON = {
  'may-chu': 'Máy chủ trong trung tâm dữ liệu (Amazon, Google, Microsoft…)',
  'khong-ngon-ngu': 'Chương trình tự động: không gửi ngôn ngữ như trình duyệt',
  'dot-loat': 'Bấm từ ba nút trở lên trong một phút',
  'bam-lai': 'Cùng người bấm lại cùng bản trong ngày',
  'cu-may-chu': 'Trước khi có bộ lọc: máy chủ ở Mỹ và các đợt bấm hàng loạt',
  'cu-bam-lai': 'Trước khi có bộ lọc: cùng nơi, cùng loại máy bấm lại cùng bản trong nửa giờ',
};
const KIND = { nguoi: 'Có', bot: 'Không: máy', lap: 'Không: bấm lại' };
const COUNTRY = { VN: 'Việt Nam', US: 'Mỹ', JP: 'Nhật Bản', KR: 'Hàn Quốc', SG: 'Singapore', DE: 'Đức', FR: 'Pháp',
  AU: 'Úc', CA: 'Canada', GB: 'Anh', TW: 'Đài Loan', CN: 'Trung Quốc', TH: 'Thái Lan', KH: 'Campuchia', LA: 'Lào' };
const OS = { windows: 'Windows', linux: 'Linux', mac: 'macOS', android: 'Android', ios: 'iPhone, iPad',
  chromeos: 'ChromeOS', other: 'Khác' };
const MIRROR = { r2: 'Cloudflare R2', sourceforge: 'SourceForge (dự phòng)' };
const EDITION = { cinnamon: 'Cinnamon', xfce: 'Xfce' };
// The page's own placements (?from= on the buttons) and the other kinds of source, in words.
const SOURCE = { hero: 'Trang chủ: đầu trang', editions: 'Trang chủ: bảng chọn bản', download: 'Trang chủ: mục Tải',
  edu: 'Trang Giáo dục', 'edu-steps': 'Trang Giáo dục: các bước', github: 'GitHub (README)', site: 'Trang chủ: chỗ khác',
  direct: 'Gõ thẳng hoặc không rõ' };

export function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Equal keys, compared in constant time.
export function sameKey(given, expected) {
  if (typeof given !== 'string' || typeof expected !== 'string' || expected.length < 24) return false;
  let diff = given.length ^ expected.length;
  for (let i = 0; i < expected.length; i += 1) diff |= (given.charCodeAt(i) || 0) ^ expected.charCodeAt(i);
  return diff === 0;
}

function dayBefore(day, count) {
  const date = new Date(`${day}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - count);
  return date.toISOString().slice(0, 10);
}

// Everything the page shows, read in one batch.
export async function readStats(db, now = new Date()) {
  const today = vietnamDay(now);
  const from7 = dayBefore(today, 6);
  const from30 = dayBefore(today, DAYS - 1);
  const activeFrom = dayBefore(utcDay(now), DAYS - 1);
  const people = "kind = 'nguoi'";
  const queries = {
    totals: db.prepare('SELECT COUNT(*) AS total, COALESCE(SUM(day = ?1), 0) AS today, COALESCE(SUM(day >= ?2), 0) AS week, '
      + `COALESCE(SUM(day >= ?3), 0) AS month FROM downloads WHERE ${people}`).bind(today, from7, from30),
    editions: db.prepare(`SELECT edition, mirror, COUNT(*) AS n FROM downloads WHERE ${people} GROUP BY edition, mirror ORDER BY n DESC`),
    versions: db.prepare(`SELECT version, COUNT(*) AS n FROM downloads WHERE ${people} GROUP BY version ORDER BY n DESC LIMIT 10`),
    daily: db.prepare(`SELECT day, edition, COUNT(*) AS n FROM downloads WHERE ${people} AND day >= ?1 GROUP BY day, edition`).bind(from30),
    places: db.prepare(`SELECT country, region, city, COUNT(*) AS n FROM downloads WHERE ${people} GROUP BY country, region, city `
      + 'ORDER BY n DESC LIMIT 20'),
    sources: db.prepare(`SELECT source, COUNT(*) AS n FROM downloads WHERE ${people} GROUP BY source ORDER BY n DESC LIMIT 15`),
    systems: db.prepare(`SELECT os, COUNT(*) AS n FROM downloads WHERE ${people} GROUP BY os ORDER BY n DESC`),
    filtered: db.prepare(`SELECT reason, COUNT(*) AS n, COALESCE(SUM(day >= ?1), 0) AS month FROM downloads WHERE NOT (${people}) `
      + 'GROUP BY reason ORDER BY n DESC').bind(from30),
    recent: db.prepare('SELECT at, edition, version, mirror, country, region, city, source, os, kind, reason FROM downloads '
      + 'ORDER BY id DESC LIMIT 50'),
    active: db.prepare('SELECT day, COUNT(*) AS total, SUM(edition = \'cinnamon\') AS cinnamon, SUM(edition = \'xfce\') AS xfce, '
      + "SUM(setting = 'home') AS home, SUM(setting = 'school') AS school, SUM(setting = 'business') AS business, "
      + 'SUM(setting IS NULL) AS unknown, '
      + "COUNT(DISTINCT CASE WHEN setting = 'school' THEN COALESCE(org, id) END) AS labs, "
      + "COUNT(DISTINCT CASE WHEN setting = 'business' THEN COALESCE(org, id) END) AS businesses "
      + 'FROM active_machines WHERE day >= ?1 GROUP BY day ORDER BY day DESC').bind(activeFrom),
    // The places of the newest day: one row per lab or business (org), largest first. A computer that could not read
    // its group counts as a place of its own.
    activePlaces: db.prepare('SELECT setting, COUNT(*) AS n, '
      + "SUM(role IN ('teacher', 'admin')) AS heads, SUM(role IN ('student', 'employee')) AS members "
      + "FROM active_machines WHERE day = (SELECT MAX(day) FROM active_machines) AND setting IN ('school', 'business') "
      + 'GROUP BY setting, COALESCE(org, id) ORDER BY n DESC LIMIT 100'),
    activeVersions: db.prepare('SELECT version, COUNT(*) AS n FROM active_machines '
      + 'WHERE day = (SELECT MAX(day) FROM active_machines) GROUP BY version ORDER BY n DESC'),
    // Why a newer version waits on the computers of the newest day (caramos-ota 1.5.4.2 on, migrations/0007).
    activeWaits: db.prepare('SELECT version, wait, COUNT(*) AS n FROM active_machines '
      + 'WHERE day = (SELECT MAX(day) FROM active_machines) AND wait IS NOT NULL GROUP BY version, wait ORDER BY n DESC'),
    // The same per code only, whatever version the computers run (TC-REP-06).
    activeCodes: db.prepare('SELECT wait, COUNT(*) AS n FROM active_machines '
      + 'WHERE day = (SELECT MAX(day) FROM active_machines) AND wait IS NOT NULL GROUP BY wait ORDER BY n DESC, wait'),
  };
  const names = Object.keys(queries);
  const results = await db.batch(names.map((name) => queries[name]));
  const data = Object.fromEntries(names.map((name, index) => [name, results[index].results || []]));
  return { today, from30, ...data, totals: data.totals[0] || { total: 0, today: 0, week: 0, month: 0 }, ...(await readLines(db)) };
}

// CaramOS 1.x and 2.x on the newest day (migrations/0010_two_lines.sql): computers per line and Ubuntu series, the codes
// of the daily look before an upgrade, how upgrades ended. Read apart, so that the page still opens on a database
// without those columns: then these are empty.
export async function readLines(db) {
  const newest = 'day = (SELECT MAX(day) FROM active_machines)';
  const queries = {
    lines: db.prepare("SELECT CASE WHEN version GLOB '1.*' THEN '1' WHEN version GLOB '2.*' THEN '2' ELSE '' END AS line, "
      + `COALESCE(series, '') AS series, COUNT(*) AS n FROM active_machines WHERE ${newest} GROUP BY line, series ORDER BY line, series`),
    ups: db.prepare(`SELECT up, COUNT(*) AS n FROM active_machines WHERE ${newest} AND up IS NOT NULL GROUP BY up ORDER BY n DESC LIMIT 500`),
    upgrades: db.prepare(`SELECT upgrade, COUNT(*) AS n FROM active_machines WHERE ${newest} AND upgrade IS NOT NULL `
      + 'GROUP BY upgrade ORDER BY n DESC, upgrade'),
  };
  const names = Object.keys(queries);
  try {
    const results = await db.batch(names.map((name) => queries[name]));
    return Object.fromEntries(names.map((name, index) => [name, results[index].results || []]));
  } catch {
    return { lines: [], ups: [], upgrades: [] };
  }
}

// The reasons of caramos_ota.auto_update, as the stats page says them.
const WAIT = {
  'no-network': 'Lúc khởi động chưa có mạng',
  'in-use': 'Đang có người dùng máy',
  battery: 'Pin dưới 50%',
  disk: 'Thiếu chỗ trống trên ổ đĩa',
  metered: 'Mạng tính theo dung lượng',
  'gave-up': '3 lần khởi động chưa xong',
  'time-limit': 'Hết giờ lúc khởi động',
  'failed-before': 'Lần thử trước bị lỗi',
  failed: 'Cập nhật bị lỗi',
  'apt-busy': 'APT đang bận',
  'ota-busy': 'Đang có lần cập nhật khác',
  overlayroot: 'Ổ đĩa đóng băng',
  live: 'Đang chạy thử từ USB',
  // caramos-ota 1.7.0 on
  rollout: 'Chưa tới lượt nhận bản mới',
  'rollout-unreachable': 'Chưa hỏi được trang CaramOS',
  'not-published': 'Bản mới chưa sẵn sàng để tải',
  'not-downloaded': 'Chưa tải xong bản mới',
  'ppa-disabled': 'Nguồn cập nhật của CaramOS đang bị tắt',
  held: 'Có gói đang bị giữ ở bản cũ (apt-mark hold)',
  'boot-fat': 'Phân vùng khởi động (/boot) có định dạng FAT',
  // caramos-ota 1.7.0.2 on
  'half-installed': 'Có gói phần mềm cài dở dang',
  'up-byhand': 'Đã lên Linux Mint mới bằng công cụ của Mint',
  other: 'Lý do khác',
};

// One line per code with its computers on the newest day, every code the page knows, those without computers too: a
// code that a newer caramos-ota sends and this site does not know yet shows as computers under "Lý do khác".
function codesSection(stats) {
  const day = stats.active[0];
  const counts = new Map((stats.activeCodes || []).map((row) => [row.wait, row.n]));
  const codes = [...Object.keys(WAIT), ...[...counts.keys()].filter((code) => !Object.hasOwn(WAIT, code))];
  const rows = codes.map((code) => [WAIT[code] || code, code, counts.get(code) || 0]);
  const when = day ? ` (ngày ${escapeHtml(`${day.day.slice(8)}/${day.day.slice(5, 7)}`)})` : '';
  return `<section id="ly-do"><h2>Máy theo lý do chờ${when}</h2>
<p class="dim">Mỗi lý do một dòng, máy chạy phiên bản nào cũng tính. Ngày phát hành bản mới, theo dõi hai dòng Cập nhật bị lỗi và Chưa hỏi được trang CaramOS.</p>
${table(['Lý do', 'Mã', 'Máy'], rows)}</section>`;
}

// What the daily look before an upgrade to 2.x can find (server/active.js UPS), as the page says it. The words say what
// was found, not whether it stops: that is caramos-upgrade's to decide, and it can change (veyon-lab).
export const UP = {
  handover: 'Chưa lên đủ CaramOS 1.7 (chưa chuyển sang gói)',
  edition: 'Không dùng Cinnamon hay Xfce',
  live: 'Đang chạy thử từ USB',
  'file-system': 'Thư mục hệ thống trên phân vùng không chạy thử được',
  cgroup1: 'Khởi động theo kiểu cũ (cgroup v1)',
  'veyon-lab': 'Thuộc phòng máy dùng Veyon',
  'veyon-pupil': 'Máy học sinh trong phòng máy dùng Veyon',
  'epoptes-lab': 'Thuộc phòng máy dùng Epoptes',
  'veyon-old': 'Còn giữ Veyon 4.7',
  home: 'Một tài khoản có điều cần xem trước',
  'encrypted-home': 'Có thư mục nhà mã hóa chưa mở',
  'unseen-home': 'Có thư mục nhà chưa xem được',
  efi: 'Phân vùng /boot/efi thiếu chỗ hoặc không ghi được',
  'dpkg-broken': 'Có gói cài dở hoặc hỏng',
  nvidia470: 'Card NVIDIA cần driver 470 trở về trước',
  dkms: 'Có driver tự dựng (DKMS) chưa có cho nhân mới',
  'dkms-kernel': 'Có driver chưa chạy với nhân của CaramOS 2',
  disk: 'Thiếu chỗ trống trên ổ đĩa',
  boot: 'Phân vùng /boot thiếu chỗ',
  unmeasured: 'Chưa đo được chỗ cho bản sao hệ thống',
  'no-way': 'Không có chỗ cho đường quay về',
  held: 'Có gói đang bị giữ ở bản cũ',
  'foreign-pkg': 'Có gói từ kho ngoài chưa có bản cho Ubuntu 26.04',
  'foreign-src': 'Có kho ngoài chưa có bản cho Ubuntu 26.04 (sẽ tắt)',
  'old-address': 'Có kho ngoài ghi tên bản cũ trong địa chỉ',
  'new-address': 'Có kho ngoài đổi địa chỉ cho bản mới (tự đổi)',
  'local-pkg': 'Có gói cài bằng file .deb',
  behind: 'Có gói không lên được bản cho CaramOS 2',
  stays: 'Có gói ở lại bản đang có',
  dropped: 'Có gói CaramOS 2 không còn',
  mixed: 'Nguồn phần mềm lẫn nhiều bản Ubuntu',
  offline: 'Chưa vào được mạng',
  source: 'Chưa đọc được một kho cho CaramOS 2',
  lists: 'Không đọc được nguồn phần mềm mới',
  solver: 'apt không tìm được cách nâng',
  removes: 'Nâng thì mất phần mềm người dùng đã cài',
  missing: 'Thiếu gói CaramOS cho bản mới',
  untried: 'Bản CaramOS này chưa được thử nâng',
  battery: 'Pin yếu',
  metered: 'Đang dùng mạng tính tiền theo dung lượng',
  'metered-unknown': 'Chưa rõ mạng có tính tiền theo dung lượng không',
  arch: 'Không phải bản 64 bit',
  'not-caramos': 'Không chạy CaramOS',
  done: 'Đã là CaramOS 2',
  byhand: 'Đã chạy công cụ nâng cấp của Mint',
  converting: 'Đang chuyển dở từ Linux Mint',
  'mint-older': 'Linux Mint bên dưới cũ hơn 22.3',
  base: 'Hệ thống bên dưới không phải Linux Mint 22.3',
  'up-byhand': 'Đã lên Linux Mint 27 bằng công cụ của Mint',
  other: 'Mã khác',
};
// How an upgrade to 2.x ended (server/active.js UPGRADES), as the page says it.
export const UPGRADE = {
  upgraded: 'Đã lên CaramOS 2',
  armed: 'Sẵn sàng, chờ khởi động lại',
  disarmed: 'Người dùng đã hủy trước khi khởi động lại',
  half: 'Nâng dở, máy làm tiếp ở lần khởi động sau',
  changed: 'Máy thay đổi sau lần chạy thử, chưa bắt đầu',
  damaged: 'Tệp tải về bị hỏng, chưa bắt đầu',
  weak: 'Pin yếu, chưa bắt đầu',
  room: 'Ổ đĩa hết chỗ, chưa bắt đầu',
  interrupted: 'Mất điện trước khi bắt đầu',
  'other-update': 'Đang chờ một bản cập nhật khác',
  closed: 'Chưa tới lượt máy này',
  'no-way-back': 'Không đủ chỗ cho đường quay về',
  'snapshot-failed': 'Không tạo được đường quay về',
  problems: 'Lần xem cuối thấy điều cản',
  rehearsal: 'Chạy thử chưa ổn',
  'other-offer': 'Danh sách gỡ đã khác, hỏi lại',
  stopped: 'Người dùng dừng',
  busy: 'Chương trình khác đang cài phần mềm',
  internal: 'Lỗi của chương trình nâng cấp',
  'dpkg-broken': 'Có gói cài dở, chưa bắt đầu',
  'fetch-metered': 'Chưa tải: mạng tính tiền theo dung lượng',
  'fetch-offline': 'Chưa tải xong: mất mạng',
  'fetch-room': 'Chưa tải xong: hết chỗ',
  'fetch-renewed': 'Chưa tải xong: kho vừa đổi',
  'fetch-damaged': 'Chưa tải xong: tệp hỏng',
  'fetch-failed': 'Chưa tải xong: lỗi khác',
  arch: 'Từ chối: không phải bản 64 bit',
  'not-caramos': 'Từ chối: không chạy CaramOS',
  done: 'Đã là CaramOS 2',
  byhand: 'Từ chối: đã chạy công cụ của Mint',
  converting: 'Từ chối: đang chuyển dở từ Linux Mint',
  handover: 'Từ chối: chưa lên đủ CaramOS 1.7',
  edition: 'Từ chối: không dùng Cinnamon hay Xfce',
  'mint-older': 'Từ chối: Linux Mint cũ hơn 22.3',
  base: 'Từ chối: hệ thống bên dưới không phải Linux Mint 22.3',
  'went-back': 'Đã quay về CaramOS 1.7',
  'return-failed': 'Quay về CaramOS 1.7 không được, máy vẫn ở CaramOS 2',
  other: 'Mã khác',
};
const SERIES = { noble: 'Ubuntu 24.04 (noble)', resolute: 'Ubuntu 26.04 (resolute)', other: 'Bản Ubuntu khác', '': 'Chưa báo (bản chưa có lời mời)' };

// CaramOS 1.x and 2.x: only on a page whose newest day has a computer of 2.x or one that sent a field of the 1.x release with the offer, so
// that the page of today does not change before there is something to show.
function linesSection(stats) {
  const lines = stats.lines || [];
  const ups = stats.ups || [];
  const upgrades = stats.upgrades || [];
  if (!lines.some((row) => row.line === '2' || row.series) && !ups.length && !upgrades.length) return '';
  const day = stats.active[0];
  const when = day ? ` (ngày ${escapeHtml(`${day.day.slice(8)}/${day.day.slice(5, 7)}`)})` : '';
  const lineRows = lines.map((row) => [row.line ? `CaramOS ${row.line}.x` : 'Không rõ', SERIES[row.series] || row.series, row.n]);
  // One computer can have several codes: each code counts the computers that have it.
  const counts = new Map();
  let looked = 0;
  let ready = 0;
  for (const row of ups) {
    looked += row.n;
    if (!row.up) ready += row.n;
    for (const code of row.up ? row.up.split(' ') : []) counts.set(code, (counts.get(code) || 0) + row.n);
  }
  const codes = [...Object.keys(UP).filter((code) => counts.has(code)), ...[...counts.keys()].filter((code) => !Object.hasOwn(UP, code))];
  const upRows = [['Không có gì cản', '', ready], ...codes.map((code) => [UP[code] || code, code, counts.get(code)])];
  return `<h2>CaramOS 1.x và 2.x${when}</h2>
<div class="grid">
<section><h2>Máy theo dòng và bản Ubuntu</h2>${table(['Dòng', 'Nền', 'Máy'], lineRows)}</section>
<section id="xem-truoc"><h2>Xem trước khi lên CaramOS 2</h2><p class="dim">${escapeHtml(looked)} máy 1.7 đã xem. Một máy có thể có nhiều mã.</p>${looked ? table(['Điều thấy', 'Mã', 'Máy'], upRows) : '<p class="empty">Chưa có số liệu.</p>'}</section>
<section id="ket-qua"><h2>Kết quả lần nâng cấp gần nhất</h2><p class="dim">Máy báo kết quả trong 30 ngày sau lần nâng.</p>${table(['Kết quả', 'Mã', 'Máy'], upgrades.map((row) => [UPGRADE[row.upgrade] || row.upgrade, row.upgrade, row.n]))}</section>
</div>`;
}

function place(row) {
  const country = COUNTRY[row.country] || row.country || 'Không rõ';
  const parts = [row.city, row.region && row.region !== row.city ? row.region : null].filter(Boolean);
  return parts.length ? `${parts.join(', ')} (${country})` : country;
}

function vietnamTime(at) {
  const date = new Date(at);
  if (Number.isNaN(date.getTime())) return at;
  const local = new Date(date.getTime() + 7 * 3600 * 1000).toISOString();
  return `${local.slice(11, 16)} ${local.slice(8, 10)}/${local.slice(5, 7)}`;
}

function table(head, rows) {
  if (!rows.length) return '<p class="empty">Chưa có số liệu.</p>';
  // A column of numbers is right-aligned, its heading too.
  const numeric = head.map((_, i) => rows.every((cells) => typeof cells[i] === 'number' || cells[i] === null));
  const th = head.map((h, i) => `<th${numeric[i] ? ' class="num"' : ''}>${escapeHtml(h)}</th>`).join('');
  const body = rows.map((cells) => `<tr>${cells.map((c, i) => `<td${numeric[i] ? ' class="num"' : ''}>${escapeHtml(c ?? 0)}</td>`).join('')}</tr>`).join('');
  return `<table><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table>`;
}

// Where the computers of the newest day are used: how many at home, in labs, in businesses, and how many places.
function settingsSection(stats) {
  const day = stats.active[0];
  if (!day) return '';
  const places = stats.activePlaces || [];
  const count = (setting) => places.filter((p) => p.setting === setting).length;
  const summary = table(['Nơi dùng', 'Máy', 'Số nơi'], [
    ['Máy lẻ: không thuộc Phòng máy hay CaramOS Doanh nghiệp', day.home ?? 0, null],
    ['Trường học: Phòng máy', day.school ?? 0, `${count('school')} phòng máy`],
    ['Doanh nghiệp: CaramOS Doanh nghiệp', day.business ?? 0, `${count('business')} doanh nghiệp`],
    ['Chưa rõ: máy chưa lên CaramOS 1.5.4.1', day.unknown ?? 0, null],
  ].map(([label, n, where]) => [label, n, where ?? '']));
  const numbered = { school: 0, business: 0 };
  const rows = places.map((p) => {
    numbered[p.setting] += 1;
    const name = p.setting === 'school' ? `Phòng máy ${numbered.school}` : `Doanh nghiệp ${numbered.business}`;
    const parts = p.setting === 'school'
      ? [p.heads ? `${p.heads} máy giáo viên` : null, p.members ? `${p.members} máy học sinh` : null]
      : [p.heads ? `${p.heads} máy quản lý` : null, p.members ? `${p.members} máy nhân viên` : null];
    return [name, p.n, parts.filter(Boolean).join(', ')];
  });
  return `<h2>Máy dùng ở đâu (ngày ${escapeHtml(`${day.day.slice(8)}/${day.day.slice(5, 7)}`)})</h2>
<p class="dim">Từ CaramOS 1.5.4.1, máy báo thêm nó thuộc Phòng máy hay CaramOS Doanh nghiệp, kèm một mã nhóm chung cho các máy cùng một phòng máy hoặc cùng một doanh nghiệp. Mã đổi mỗi ngày và không chứa tên trường, công ty hay máy, nên chỉ đếm được trong từng ngày. Một trường có nhiều phòng máy (mỗi phòng một máy giáo viên) thì tính thành nhiều phòng.</p>
<div class="grid"><section>${summary}</section>
<section><h2>Từng phòng máy, từng doanh nghiệp</h2>${table(['Nơi', 'Máy', 'Gồm'], rows)}</section></div>`;
}

function dailyChart(stats) {
  const byDay = new Map();
  for (const row of stats.daily) {
    const day = byDay.get(row.day) || { cinnamon: 0, xfce: 0 };
    day[row.edition] = row.n;
    byDay.set(row.day, day);
  }
  const days = [];
  for (let i = DAYS - 1; i >= 0; i -= 1) days.push(dayBefore(stats.today, i));
  const max = Math.max(1, ...days.map((d) => (byDay.get(d)?.cinnamon || 0) + (byDay.get(d)?.xfce || 0)));
  const bars = days.map((d) => {
    const v = byDay.get(d) || { cinnamon: 0, xfce: 0 };
    const total = v.cinnamon + v.xfce;
    const c = (v.cinnamon / max) * 100;
    const x = (v.xfce / max) * 100;
    return `<div class="bar" title="${escapeHtml(`${d.slice(8)}/${d.slice(5, 7)}: ${total} lượt (Cinnamon ${v.cinnamon}, Xfce ${v.xfce})`)}">`
      + `<span class="x" style="height:${x.toFixed(1)}%"></span><span class="c" style="height:${c.toFixed(1)}%"></span>`
      + `<small>${d.slice(8)}</small></div>`;
  }).join('');
  return `<div class="chart" role="img" aria-label="Lượt tải ${DAYS} ngày qua">${bars}</div>`
    + '<p class="legend"><span class="c"></span>Cinnamon <span class="x"></span>Xfce</p>';
}

export function renderStats(stats, now = new Date()) {
  const t = stats.totals;
  const cards = [['Hôm nay', t.today], ['7 ngày', t.week], ['30 ngày', t.month], ['Tất cả', t.total]]
    .map(([label, n]) => `<div class="card"><strong>${escapeHtml(n)}</strong><span>${escapeHtml(label)}</span></div>`).join('');
  const lastActive = stats.active[0];
  return `<!doctype html>
<html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow, noarchive"><meta name="referrer" content="no-referrer">
<title>Thống kê CaramOS</title>
<style>
:root{--bg:#f7f8f6;--fg:#1d2420;--dim:#5e6862;--line:#dfe4e0;--card:#fff;--c:#d9862b;--x:#2f7d4f}
@media (prefers-color-scheme:dark){:root{--bg:#151a17;--fg:#e9eeea;--dim:#a2aca5;--line:#2c3530;--card:#1d2420}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--fg);font:15px/1.5 system-ui,-apple-system,"Segoe UI",sans-serif}
main{max-width:980px;margin:0 auto;padding:24px 16px 48px}h1{font-size:24px;margin:0 0 4px}h2{font-size:18px;margin:32px 0 12px}
.dim,.empty{color:var(--dim)}.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:12px;margin-top:16px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px}.card strong{display:block;font-size:28px}
.card span{color:var(--dim)}table{width:100%;border-collapse:collapse;background:var(--card);border:1px solid var(--line);border-radius:12px;overflow:hidden}
th,td{text-align:left;padding:8px 12px;border-bottom:1px solid var(--line)}th{font-weight:600;color:var(--dim)}td.num,th.num{text-align:right}
tr:last-child td{border-bottom:0}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:16px}
.chart{display:flex;align-items:flex-end;gap:3px;height:180px;background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 12px 22px;position:relative}
.bar{flex:1;height:100%;display:flex;flex-direction:column-reverse;position:relative}.bar span{display:block;width:100%}
.bar .c{background:var(--c);border-radius:3px 3px 0 0}.bar .x{background:var(--x)}.bar small{position:absolute;bottom:-18px;left:0;right:0;text-align:center;font-size:10px;color:var(--dim)}
.legend{color:var(--dim);font-size:13px}.legend span{display:inline-block;width:10px;height:10px;border-radius:2px;margin:0 4px 0 10px}
.legend .c{background:var(--c)}.legend .x{background:var(--x)}.scroll{overflow-x:auto}.wide{grid-column:1/-1}
</style></head><body><main>
<h1>Thống kê CaramOS</h1>
<p class="dim">Cập nhật lúc ${escapeHtml(vietnamTime(now.toISOString()))}. Ngày tính theo giờ Việt Nam. Trang này không có trên Google; đừng chia sẻ đường dẫn.</p>
<h2>Lượt tải ISO</h2>
<p class="dim">Chỉ tính người bấm tải. Máy chủ, chương trình tự động và lượt bấm lại cùng bản trong ngày vẫn được ghi nhưng không tính (bảng Không tính bên dưới).</p>
<div class="cards">${cards}</div>
<h2>Lượt tải ${DAYS} ngày qua</h2>
${dailyChart(stats)}
<div class="grid">
<section><h2>Theo bản và nơi lưu</h2>${table(['Bản', 'Tải từ', 'Lượt'], stats.editions.map((r) => [EDITION[r.edition] || r.edition, MIRROR[r.mirror] || r.mirror, r.n]))}</section>
<section><h2>Theo phiên bản</h2>${table(['Phiên bản', 'Lượt'], stats.versions.map((r) => [r.version, r.n]))}</section>
<section><h2>Nơi tải</h2>${table(['Nơi', 'Lượt'], stats.places.map((r) => [place(r), r.n]))}</section>
<section><h2>Đến từ</h2>${table(['Nguồn', 'Lượt'], stats.sources.map((r) => [SOURCE[r.source] || r.source, r.n]))}</section>
<section><h2>Hệ điều hành của máy tải</h2>${table(['Hệ điều hành', 'Lượt'], stats.systems.map((r) => [OS[r.os] || r.os, r.n]))}</section>
<section><h2>Không tính</h2>${table(['Lý do', '30 ngày', 'Tất cả'], (stats.filtered || []).map((r) => [REASON[r.reason] || r.reason || 'Không rõ', r.month, r.n]))}</section>
</div>
<h2>50 lượt bấm gần nhất</h2>
<div class="scroll">${table(['Lúc', 'Bản', 'Tải từ', 'Nơi', 'Nguồn', 'Máy', 'Tính'], stats.recent.map((r) => [vietnamTime(r.at), `${EDITION[r.edition] || r.edition} ${r.version}`, MIRROR[r.mirror] || r.mirror, place(r), SOURCE[r.source] || r.source, OS[r.os] || r.os, KIND[r.kind] || 'Có']))}</div>
${settingsSection(stats)}
<h2>Máy đang dùng CaramOS mỗi ngày</h2>
<p class="dim">Mỗi máy báo một lần một ngày (ngày theo giờ UTC) bằng một mã đổi mỗi ngày; máy tắt thống kê thì không báo.${lastActive ? ` Ngày gần nhất: ${escapeHtml(lastActive.total)} máy.` : ''}</p>
<div class="grid">
<section class="wide scroll">${table(['Ngày', 'Tất cả', 'Cinnamon', 'Xfce', 'Máy lẻ', 'Phòng máy: máy', 'Số phòng máy', 'Doanh nghiệp: máy', 'Số doanh nghiệp', 'Chưa rõ'],
  stats.active.map((r) => [`${r.day.slice(8)}/${r.day.slice(5, 7)}`, r.total, r.cinnamon, r.xfce, r.home ?? 0, r.school ?? 0, r.labs ?? 0,
    r.business ?? 0, r.businesses ?? 0, r.unknown ?? 0]))}</section>
<section><h2>Phiên bản đang chạy (ngày gần nhất)</h2>${table(['Phiên bản', 'Máy'], stats.activeVersions.map((r) => [r.version, r.n]))}</section>
${codesSection(stats)}
<section><h2>Máy có bản mới đang chờ, vì sao (ngày gần nhất)</h2><p class="dim">Từ caramos-ota 1.5.4.2: lý do lần tự cập nhật gần nhất chưa cài được bản mới.</p>${table(['Phiên bản', 'Lý do', 'Máy'], (stats.activeWaits || []).map((r) => [r.version, WAIT[r.wait] || r.wait, r.n]))}</section>
</div>
${linesSection(stats)}
</main></body></html>`;
}

const PRIVATE = {
  'Cache-Control': 'no-store',
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
  'Referrer-Policy': 'no-referrer',
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'",
};

export async function handleStats(key, env, now = new Date()) {
  if (!sameKey(key, env.STATS_KEY) || !env.DB) {
    return new Response('Not found', { status: 404, headers: { ...PRIVATE, 'Content-Type': 'text/plain; charset=utf-8' } });
  }
  const stats = await readStats(env.DB, now);
  return new Response(renderStats(stats, now), { status: 200, headers: { ...PRIVATE, 'Content-Type': 'text/html; charset=utf-8' } });
}
