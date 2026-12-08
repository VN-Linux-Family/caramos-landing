// The news pages (/tin-tuc/, /en/news/ and one page per post). Each post is a Markdown file in src/news/<lang>/,
// named after its URL: src/news/vi/caramos-chitup-office.md is /tin-tuc/caramos-chitup-office/, and
// src/news/en/caramos-chitup-office.md, its translation, is /en/news/caramos-chitup-office/. A post without a
// translation simply has no page in the other language.
//
// A post starts with its details between two --- lines, one `key: value` per line:
//
//   title        the headline on the page (h1)
//   seoTitle     the <title> and link-preview title, under 60 characters (optional, else title)
//   description  the summary under the headline, in the news list, the meta description and RSS; 120–160 characters
//   date         the day it was published, YYYY-MM-DD (Vietnam time)
//   updated      the day it last changed in a way that matters (optional)
//   image        the picture under the headline, in public/assets/news/ (WebP); the same name with -og.jpg,
//                -16x9.jpg, -4x3.jpg and -1x1.jpg is the link preview and the pictures search engines get, and
//                -720w.webp the small one for the news list
//   imageSize    its width x height in pixels, e.g. 1080x702
//   imageAlt     what the picture shows
//   category     one word or two for the label above the headline
//   tags         comma-separated; they go into the article's keywords
//
// Then the text, in a small part of Markdown: paragraphs, ## and ### headings, lists (- or 1.), > for a note,
// ![alt](src WxH) for a picture, a command or a file between two ``` lines (shown as written, with a Copy button),
// and inside a line **bold**, `code` and [links](url).
import { typeset } from './content.js';

const files = import.meta.glob('./news/*/*.md', { query: '?raw', import: 'default', eager: true });

// "a **b** [c](d)" → [{ text: 'a ' }, { bold: 'b' }, { text: ' ' }, { link: 'c', href: 'd' }]
function inline(line) {
  const parts = [];
  const pattern = /\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  for (const match of line.matchAll(pattern)) {
    if (match.index > last) parts.push({ text: line.slice(last, match.index) });
    if (match[1] !== undefined) parts.push({ bold: match[1] });
    else if (match[2] !== undefined) parts.push({ code: match[2] });
    else parts.push({ link: match[3], href: match[4] });
    last = match.index + match[0].length;
  }
  if (last < line.length) parts.push({ text: line.slice(last) });
  return parts;
}

// The text of a post as blocks: { type: 'p' | 'h2' | 'h3' | 'note', parts }, { type: 'ul' | 'ol', items: [parts] },
// { type: 'img', src, alt, width, height }, { type: 'code', text }. Headings get an id from their words, for links to
// a part of the post.
function blocksOf(body, file) {
  const blocks = [];
  let paragraph = [];
  let list = null;
  let code = null;
  const flush = () => {
    if (paragraph.length) blocks.push({ type: 'p', parts: inline(paragraph.join(' ')) });
    paragraph = [];
    list = null;
  };
  for (const raw of body.split('\n')) {
    const line = raw.trim();
    let match;
    if (code) {
      // Inside ``` lines every line stays as written, spaces at the start too.
      if (line.startsWith('```')) {
        blocks.push({ type: 'code', text: code.join('\n') });
        code = null;
      } else {
        code.push(raw.trimEnd());
      }
    } else if (line.startsWith('```')) {
      flush();
      code = [];
    } else if (!line) {
      flush();
    } else if ((match = line.match(/^(#{2,3}) (.+)$/))) {
      flush();
      blocks.push({ type: match[1].length === 2 ? 'h2' : 'h3', id: slugOf(match[2]), parts: inline(match[2]) });
    } else if ((match = line.match(/^!\[([^\]]*)\]\((\S+) (\d+)x(\d+)\)$/))) {
      flush();
      blocks.push({ type: 'img', alt: match[1], src: match[2], width: Number(match[3]), height: Number(match[4]) });
    } else if ((match = line.match(/^(-|\d+\.) (.+)$/))) {
      if (paragraph.length) flush();
      const type = match[1] === '-' ? 'ul' : 'ol';
      if (!list || list.type !== type) {
        list = { type, items: [] };
        blocks.push(list);
      }
      list.items.push(inline(match[2]));
    } else if ((match = line.match(/^> (.+)$/))) {
      flush();
      blocks.push({ type: 'note', parts: inline(match[1]) });
    } else if (list) {
      // A line under a list item continues it.
      const items = list.items;
      items[items.length - 1] = inline(`${plainOf(items[items.length - 1])} ${line}`);
    } else {
      paragraph.push(line);
    }
  }
  if (code) throw new Error(`news post ${file}: a \`\`\` block is not closed`);
  flush();
  if (!blocks.length) throw new Error(`news post ${file} has no text`);
  return blocks;
}

// Typography (content.js, typeset) for the words of a post. Code stays exactly as written, so a command copied
// from the page keeps its straight quotes and still runs.
function typesetBlocks(blocks) {
  const words = (parts) => parts.map((part) => (part.code !== undefined ? part : typeset(part)));
  return blocks.map((block) => {
    if (block.type === 'code') return block;
    if (block.parts) return { ...block, parts: words(block.parts) };
    if (block.items) return { ...block, items: block.items.map(words) };
    return typeset(block);
  });
}

// Back to Markdown-ish text, for a list item that goes on over two lines.
function plainOf(parts) {
  return parts.map((part) => part.text ?? (part.bold !== undefined ? `**${part.bold}**` : part.code !== undefined ? `\`${part.code}\`` : `[${part.link}](${part.href})`)).join('');
}

// Words to plain text, for headings' ids, RSS and llms.txt.
export function textOf(parts) {
  return parts.map((part) => part.text ?? part.bold ?? part.code ?? part.link).join('');
}

// "Cài CHITUP Office trên CaramOS" → "cai-chitup-office-tren-caramos"
export function slugOf(text) {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function parse(file, raw) {
  const [, lang, slug] = file.match(/\.\/news\/(vi|en)\/([a-z0-9-]+)\.md$/) || [];
  if (!lang) throw new Error(`news post ${file}: the name must be news/vi|en/<lowercase-slug>.md`);
  const head = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (!head) throw new Error(`news post ${file} has no --- details --- at the top`);
  const meta = {};
  for (const line of head[1].split('\n')) {
    const match = line.match(/^(\w+):\s*(.*)$/);
    if (match) meta[match[1]] = match[2].trim();
  }
  for (const key of ['title', 'description', 'date', 'image', 'imageSize', 'imageAlt']) {
    if (!meta[key]) throw new Error(`news post ${file} has no ${key}`);
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(meta.date) || (meta.updated && !/^\d{4}-\d{2}-\d{2}$/.test(meta.updated))) {
    throw new Error(`news post ${file}: dates are YYYY-MM-DD`);
  }
  const [width, height] = meta.imageSize.split('x').map(Number);
  const post = typeset({
    lang,
    slug,
    title: meta.title,
    seoTitle: meta.seoTitle || meta.title,
    description: meta.description,
    date: meta.date,
    updated: meta.updated || meta.date,
    image: { src: meta.image, width, height, alt: meta.imageAlt },
    category: meta.category || '',
    tags: (meta.tags || '').split(',').map((tag) => tag.trim()).filter(Boolean),
  });
  post.blocks = typesetBlocks(blocksOf(raw.slice(head[0].length), file));
  // The pictures made from the main one (see the top of this file).
  const base = meta.image.replace(/\.webp$/, '');
  post.image.small = `${base}-720w.webp`;
  post.image.og = `${base}-og.jpg`;
  post.image.crops = [`${base}-16x9.jpg`, `${base}-4x3.jpg`, `${base}-1x1.jpg`];
  return post;
}

// Every post, newest first.
export const posts = Object.entries(files).map(([file, raw]) => parse(file, raw))
  .sort((a, b) => (a.date === b.date ? a.slug.localeCompare(b.slug) : b.date.localeCompare(a.date)));

export const newsBase = { vi: '/tin-tuc/', en: '/en/news/' };
export const postPath = (post) => `${newsBase[post.lang]}${post.slug}/`;
export const postsIn = (lang) => posts.filter((post) => post.lang === lang);
export const postOf = (lang, slug) => posts.find((post) => post.lang === lang && post.slug === slug);
// The same post in the other language, if it has been translated.
export const translationOf = (post) => postOf(post.lang === 'vi' ? 'en' : 'vi', post.slug);

const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October',
  'November', 'December'];
// 2026-12-08 → "8/12/2026" or "8 December 2026", the same on the server and in every browser.
export function dateText(date, lang) {
  const [year, month, day] = date.split('-').map(Number);
  return lang === 'vi' ? `${day}/${month}/${year}` : `${day} ${monthsEn[month - 1]} ${year}`;
}

// The words of the news pages around the posts.
export const newsCopy = typeset({
  vi: {
    navName: 'Tin tức',
    seo: {
      title: 'Tin tức CaramOS: bản mới, ứng dụng mới và đối tác',
      description: 'Tin mới về CaramOS, Linux cho người Việt: bản cập nhật, ứng dụng mới trong App Center và các dự án phần mềm Việt đồng hành cùng CaramOS.',
    },
    title: 'Tin tức CaramOS',
    lead: 'Bản cập nhật, ứng dụng mới trong App Center và các dự án phần mềm Việt đồng hành cùng CaramOS.',
    rss: 'Theo dõi qua RSS',
    rssTitle: 'Tin tức CaramOS',
    published: 'Đăng ngày',
    updated: 'cập nhật',
    by: 'Vietnam Linux Family',
    read: 'Đọc bài',
    allNews: 'Tất cả tin tức',
    more: 'Tin khác',
    empty: 'Chưa có bài nào.',
    breadcrumb: 'Đường dẫn',
    home: 'Trang chủ',
    copy: 'Sao chép',
    copied: 'Đã chép',
    copiedStatus: 'Đã chép vào bộ nhớ tạm.',
    cta: {
      title: 'Chưa dùng CaramOS?',
      text: 'CaramOS miễn phí, có sẵn tiếng Việt và bộ gõ. Chạy thử từ USB trước, chưa cần cài vào máy.',
      button: 'Tải CaramOS',
    },
    homeSection: {
      title: 'Tin mới',
      lead: 'Bản cập nhật, ứng dụng mới và các dự án đồng hành cùng CaramOS.',
      link: 'Xem tất cả tin tức',
    },
  },
  en: {
    navName: 'News',
    seo: {
      title: 'CaramOS news: releases, new apps and partners',
      description: 'News about CaramOS, Linux for Vietnamese users: updates, new apps in the App Center and the Vietnamese software projects working with CaramOS.',
    },
    title: 'CaramOS news',
    lead: 'Updates, new apps in the App Center and the Vietnamese software projects working with CaramOS.',
    rss: 'Follow with RSS',
    rssTitle: 'CaramOS news',
    published: 'Published',
    updated: 'updated',
    by: 'Vietnam Linux Family',
    read: 'Read',
    allNews: 'All news',
    more: 'More news',
    empty: 'No posts yet.',
    breadcrumb: 'Breadcrumb',
    home: 'Home',
    copy: 'Copy',
    copied: 'Copied',
    copiedStatus: 'Copied to the clipboard.',
    cta: {
      title: 'New to CaramOS?',
      text: 'CaramOS is free and comes with Vietnamese and its input method. Try it from a USB stick before you install.',
      button: 'Download CaramOS',
    },
    homeSection: {
      title: 'News',
      lead: 'Updates, new apps and the projects working with CaramOS.',
      link: 'All news',
    },
  },
});
