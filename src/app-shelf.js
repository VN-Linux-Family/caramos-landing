// The markup of the app shelf (/app-center/, AppShelf.jsx), written once at build time. The words of 117 apps in the
// JavaScript of every page would cost each visitor more than the page itself, so only the prerender (and the dev
// server) reads app-shelf-data.json; the browser keeps the HTML it was served.
import data from './app-shelf-data.json';

const escape = (text) => String(text).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// Long names may break where a word starts inside them: Open|Connect, VGCA_|XeOnline, TheColor|.com.
const breakable = (name) => escape(name).replace(/(\p{Ll})(?=[\p{Lu}.])/gu, '$1<wbr>').replace(/_/g, '_<wbr>');

// 170 -> "170 MB", 1300 -> "1,3 GB" (vi) or "1.3 GB" (en), with a space that never breaks.
function sizeOf(megabytes, lang) {
  if (megabytes < 1000) return `${megabytes}\u00a0MB`;
  const gigabytes = (megabytes / 1000).toFixed(1).replace(/\.0$/, '');
  return `${lang === 'vi' ? gigabytes.replace('.', ',') : gigabytes}\u00a0GB`;
}

const list = (title, items) => (items.length ? `<p class="shelf-list-title">${escape(title)}</p><ul>${items.map((item) => `<li>${escape(item)}</li>`).join('')}</ul>` : '');

export function shelfHtml(lang, shelf) {
  const groups = Object.entries({ ...data.groups, familiar: data.groups.familiar[lang] });
  const first = Object.keys(shelf.groups)[0];
  // The familiar apps first, in their order, then the rest group by group: the order inside every group.
  const order = [...new Set([...data.groups.familiar[lang], ...groups.flatMap(([, apps]) => apps)])];
  const bar = Object.entries(shelf.groups).map(([group, name]) => `<button type="button" class="tab" data-group="${group}" aria-pressed="${group === first}">${escape(name)}</button>`).join('');
  const { words, sources } = shelf;
  const apps = order.map((id) => {
    const app = data.apps[id];
    const { name, line, pros, cons } = app[lang];
    const inGroups = groups.filter(([, names]) => names.includes(id)).map(([group]) => group);
    const open = id === shelf.open;
    const icon = (size) => `<img src="/assets/apps/${app.icon}" alt="" width="${size}" height="${size}" loading="lazy" decoding="async">`;
    return `<li data-groups="${inGroups.join(' ')}"${inGroups.includes(first) ? '' : ' hidden'}>`
      + `<button type="button" class="shelf-app" aria-expanded="${open}" aria-controls="app-${id}">${icon(64)}<span>${breakable(name)}</span></button>`
      + `<div class="shelf-about${open ? ' is-first' : ''}" id="app-${id}"${open ? '' : ' hidden'}><div class="shelf-about-inner">`
      + `<div class="shelf-about-head">${icon(72)}<div><p class="shelf-name">${escape(name)}</p><p>${escape(line)}</p></div></div>`
      + `<dl><div><dt>${escape(words.source)}</dt><dd>${escape(sources[app.source])}</dd></div><div><dt>${escape(words.size)}</dt><dd>${escape(words.about)} ${sizeOf(app.size, lang)}</dd></div></dl>`
      + `${list(words.pros, pros)}${list(words.cons, cons)}</div></div></li>`;
  }).join('');
  return `<div class="tabs-list shelf-bar" role="group" aria-label="${escape(shelf.label)}">${bar}</div><div class="shelf-body"><ul class="shelf-list">${apps}</ul></div>`;
}
