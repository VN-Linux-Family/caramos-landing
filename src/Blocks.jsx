import React, { Fragment, useState } from 'react';
import { textOf } from './markdown.js';

// A long text on the page: the blocks src/markdown.js makes of a news post or a guide. `words` has the words of the
// Copy button: copy, copied and copiedStatus.
export function Blocks({ blocks, words }) {
  return blocks.map((block, index) => {
    switch (block.type) {
      case 'h2': return <h2 key={index} id={block.id}><Parts parts={block.parts} /></h2>;
      case 'h3': return <h3 key={index} id={block.id}><Parts parts={block.parts} /></h3>;
      case 'ul': return <ul key={index}><Items items={block.items} words={words} /></ul>;
      case 'ol': return <ol key={index}><Items items={block.items} words={words} /></ol>;
      case 'note': return <p key={index} className="article-note"><Parts parts={block.parts} /></p>;
      case 'code': return <CodeBlock key={index} text={block.text} words={words} copy={block.copy !== false} />;
      case 'table': return <Table key={index} head={block.head} rows={block.rows} />;
      case 'img': return <figure key={index} className="article-inline-figure">
        <img src={block.src} alt={block.alt} width={block.width} height={block.height} loading="lazy" decoding="async" />
      </figure>;
      default: return <p key={index}><Parts parts={block.parts} /></p>;
    }
  });
}

function Items({ items, words }) {
  return items.map((item, index) => <li key={index}>
    <Parts parts={item.parts} />
    {item.blocks.length > 0 && <div className="article-item"><Blocks blocks={item.blocks} words={words} /></div>}
  </li>);
}

// The site's usual table (styles.css, .settings-table): on a phone each row becomes a block, and a table of three
// columns or more names its cells there (data-label).
function Table({ head, rows }) {
  return <table className={`settings-table article-table${head.length > 2 ? ' is-named' : ''}`}>
    <thead><tr>{head.map((cell, index) => <th key={index} scope="col"><Parts parts={cell} /></th>)}</tr></thead>
    <tbody>
      {rows.map(([first, ...cells], index) => <tr key={index}>
        <th scope="row"><Parts parts={first} /></th>
        {cells.map((cell, i) => <td key={i} data-label={textOf(head[i + 1])}><Parts parts={cell} /></td>)}
      </tr>)}
    </tbody>
  </table>;
}

// A command or a file, as written, with a button that copies it. Without clipboard access the text stays selectable.
// Commands without the button are typed by hand on another computer: on a phone a long one goes on over the next line, a
// little to the right. It breaks at its spaces only: a path in two pieces would be typed with a space in it.
function CodeBlock({ text, words, copy }) {
  const [copied, setCopied] = useState(false);
  const copyText = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.left = '-9999px';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      area.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };
  return <div className="article-code">
    {copy ? <pre><code translate="no">{text}</code></pre>
      : <pre className="is-typed"><code translate="no">{text.split('\n').map((line, index) => <span key={index} className="article-line">{line.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span className="nobr">{word}</span></Fragment>)}{'\n'}</span>)}</code></pre>}
    {copy && <button type="button" onClick={copyText}>{copied ? words.copied : words.copy}</button>}
    {copy && <p className="visually-hidden" role="status" aria-live="polite">{copied ? words.copiedStatus : ''}</p>}
  </div>;
}

const piecesOf = (word) => (word.length <= 32 ? [word] : word.includes('/') ? word.match(/[^/]*\/|[^/]+$/g) : word.match(/.{1,16}/g));

function Parts({ parts }) {
  return parts.map((part, index) => {
    if (part.bold !== undefined) return <strong key={index}>{part.bold}</strong>;
    // Each word of inline code stays on one line (news.css, .nobr); the line may break at the spaces between them, and
    // after the slashes of a path, or inside a checksum, too long for a phone. Copied text has no space there.
    if (part.code !== undefined) {
      return <code key={index}>{part.code.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}{piecesOf(word).map((piece, n) => <Fragment key={n}>{n > 0 && <wbr />}<span className="nobr">{piece}</span></Fragment>)}</Fragment>)}</code>;
    }
    if (part.link !== undefined) return <a key={index} href={part.href}>{part.link}</a>;
    return <Fragment key={index}>{part.text}</Fragment>;
  });
}
