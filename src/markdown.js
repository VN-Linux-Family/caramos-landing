// The small part of Markdown the site's long texts are written in: the news posts (src/news.js) and the guides
// (src/guides.js). Paragraphs, ## and ### headings, lists (- or 1.), > for a note, ![alt](src WxH) for a picture, a
// command or a file between two ``` lines (shown as written, with a Copy button), tables (| a | b |, the names of the
// columns first), and inside a line **bold**, `code` and [links](url). Lines indented under a list item belong to it:
// more paragraphs, a list, a picture, a command. src/Blocks.jsx draws what comes out of here.
import { typeset } from './content.js';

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

const cellsOf = (line) => line.replace(/^\||\|$/g, '').split('|').map((cell) => inline(cell.trim()));
// What may start a block of its own right under a list item, without an empty line before it.
const opensBlock = /^(-|\d+\.) |^```|^!\[|^\||^> /;

// The text as blocks: { type: 'p' | 'h2' | 'h3' | 'note', parts }, { type: 'ul' | 'ol', items: [{ parts, blocks }] },
// { type: 'table', head: [parts], rows: [[parts]] }, { type: 'img', src, alt, width, height }, { type: 'code', text }.
// Headings get an id from their words, for links to a part of the page.
function parse(body, file) {
  const blocks = [];
  let paragraph = [];
  let list = null;
  let above = null; // the last list, until a line that is not indented starts something else
  let nested = false; // the last lines were blocks under the last item: only a new item goes on with the list
  let code = null;
  const flush = () => {
    if (paragraph.length) blocks.push({ type: 'p', parts: inline(paragraph.join(' ')) });
    paragraph = [];
    list = null;
  };
  const lines = body.split('\n');
  for (let i = 0; i < lines.length; i += 1) {
    const raw = lines[i];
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
      continue;
    }
    if (!line) {
      flush();
      continue;
    }
    if (above && /^ {2,}/.test(raw) && (!list || opensBlock.test(line))) {
      const indent = raw.match(/^ +/)[0];
      const inside = [];
      while (i < lines.length && (!lines[i].trim() || lines[i].startsWith(indent))) {
        inside.push(lines[i].slice(indent.length));
        i += 1;
      }
      i -= 1;
      above.items.at(-1).blocks.push(...parse(inside.join('\n'), file));
      list = above;
      nested = true;
      continue;
    }
    if (nested && !/^(-|\d+\.) /.test(line)) list = null;
    nested = false;
    if (!list) above = null;
    if (line.startsWith('```')) {
      flush();
      code = [];
    } else if ((match = line.match(/^(#{2,3}) (.+)$/))) {
      flush();
      const parts = inline(match[2]);
      blocks.push({ type: match[1].length === 2 ? 'h2' : 'h3', id: slugOf(textOf(parts)), parts });
    } else if ((match = line.match(/^!\[([^\]]*)\]\((\S+) (\d+)x(\d+)\)$/))) {
      flush();
      blocks.push({ type: 'img', alt: match[1], src: match[2], width: Number(match[3]), height: Number(match[4]) });
    } else if (line.startsWith('|')) {
      flush();
      const table = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) {
        table.push(lines[i].trim());
        i += 1;
      }
      i -= 1;
      const [head, rule, ...rows] = table;
      if (!/^\|[\s|:-]+\|$/.test(rule || '')) throw new Error(`${file}: a table needs a |---| line under its first line`);
      blocks.push({ type: 'table', head: cellsOf(head), rows: rows.map(cellsOf) });
    } else if ((match = line.match(/^(-|\d+\.) (.+)$/))) {
      if (paragraph.length) flush();
      const type = match[1] === '-' ? 'ul' : 'ol';
      if (!list || list.type !== type) {
        list = { type, items: [] };
        above = list;
        blocks.push(list);
      }
      list.items.push({ parts: inline(match[2]), blocks: [] });
    } else if ((match = line.match(/^> (.+)$/))) {
      flush();
      blocks.push({ type: 'note', parts: inline(match[1]) });
    } else if (list) {
      // A line under a list item continues it.
      const item = list.items.at(-1);
      item.parts = inline(`${plainOf(item.parts)} ${line}`);
    } else {
      paragraph.push(line);
    }
  }
  if (code) throw new Error(`${file}: a \`\`\` block is not closed`);
  flush();
  return blocks;
}

// Typography (content.js, typeset) for the words. Code stays exactly as written, so a command copied from the page
// keeps its straight quotes and still runs.
function typesetBlocks(blocks) {
  const words = (parts) => parts.map((part) => (part.code !== undefined ? part : typeset(part)));
  return blocks.map((block) => {
    if (block.type === 'code') return block;
    if (block.type === 'table') return { ...block, head: block.head.map(words), rows: block.rows.map((row) => row.map(words)) };
    if (block.parts) return { ...block, parts: words(block.parts) };
    if (block.items) return { ...block, items: block.items.map((item) => ({ parts: words(item.parts), blocks: typesetBlocks(item.blocks) })) };
    return typeset(block);
  });
}

// Markdown to blocks, ready to draw. `file` names the text in an error.
export function blocksOf(body, file) {
  const blocks = typesetBlocks(parse(body, file));
  if (!blocks.length) throw new Error(`${file} has no text`);
  return blocks;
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
