import React, { Fragment, useState } from 'react';
import { copy } from './content.js';
import { pathOf } from './routes.js';
import { Header, Footer, SectionHead } from './App.jsx';
import { newsCopy, postsIn, postOf, postPath, translationOf, dateText, newsBase } from './news.js';
import './news.css';

// /tin-tuc/ and /en/news/: every post of a language, newest first. The posts are Markdown files (src/news.js).
export function NewsIndexPage({ lang }) {
  const t = copy[lang];
  const n = newsCopy[lang];
  const list = postsIn(lang);
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="news" lang={lang} />
    <main id="main" className="page-main news">
      <section className="page-hero is-text news-hero" aria-labelledby="page-title">
        <div className="page-hero-copy">
          <Crumbs n={n} lang={lang} />
          <h1 id="page-title" className="page-title">{n.title}</h1>
          <p className="page-lead">{n.lead}</p>
          <a className="text-link news-rss" href={`${newsBase[lang]}rss.xml`}>{n.rss}</a>
        </div>
      </section>
      <section className="section news-index" aria-label={n.title}>
        {list.length ? <NewsList posts={list} n={n} lang={lang} heading="h2" first /> : <p>{n.empty}</p>}
      </section>
    </main>
    <Footer t={t} />
  </>;
}

// One post: breadcrumb, headline, summary, date, picture, text, a word for people new to CaramOS, then other posts.
export function ArticlePage({ lang, slug }) {
  const t = copy[lang];
  const n = newsCopy[lang];
  const post = postOf(lang, slug);
  const translation = translationOf(post);
  const others = postsIn(lang).filter((other) => other !== post).slice(0, 3);
  const otherLang = lang === 'vi' ? 'en' : 'vi';
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="article" lang={lang} slug={slug}
      otherHref={translation ? postPath(translation) : pathOf('news', otherLang)} />
    <main id="main" className="page-main news">
      <article className="article" aria-labelledby="page-title">
        <header className="article-head">
          <Crumbs n={n} lang={lang} post={post} />
          {post.category && <p className="article-kicker">{post.category}</p>}
          <h1 id="page-title" className="article-title">{post.title}</h1>
          <p className="article-lead">{post.description}</p>
          <p className="article-meta">
            <span>{n.by}</span>
            <span aria-hidden="true"> · </span>
            <span>{n.published} <time dateTime={post.date}>{dateText(post.date, lang)}</time></span>
            {post.updated !== post.date && <span>, {n.updated} <time dateTime={post.updated}>{dateText(post.updated, lang)}</time></span>}
          </p>
        </header>
        <figure className="article-figure">
          <img src={post.image.src} srcSet={`${post.image.small} 720w, ${post.image.src} ${post.image.width}w`}
            sizes="(max-width: 860px) calc(100vw - 48px), 820px" alt={post.image.alt} width={post.image.width}
            height={post.image.height} loading="eager" decoding="async" fetchPriority="high" />
        </figure>
        <div className="article-body">
          <Blocks blocks={post.blocks} n={n} />
        </div>
        <aside className="article-cta" aria-labelledby="article-cta-title">
          <h2 id="article-cta-title">{n.cta.title}</h2>
          <p>{n.cta.text}</p>
          <a className="btn btn-amber" href={`${pathOf('home', lang)}#download`}>{n.cta.button}</a>
        </aside>
      </article>
      {others.length > 0 ? <section className="section news-more" aria-labelledby="news-more-title">
        <h2 id="news-more-title" className="page-h2">{n.more}</h2>
        <NewsList posts={others} n={n} lang={lang} heading="h3" />
        <a className="text-link" href={pathOf('news', lang)}>{n.allNews}</a>
      </section> : <p className="article article-back"><a className="text-link" href={pathOf('news', lang)}>{n.allNews}</a></p>}
    </main>
    <Footer t={t} />
  </>;
}

// The home page's latest posts (three at most), with a link to the news page.
export function NewsHome({ lang }) {
  const n = newsCopy[lang];
  const list = postsIn(lang).slice(0, 3);
  if (!list.length) return null;
  return <section className="section news-home" id="news" aria-labelledby="news-home-title">
    <SectionHead id="news-home-title" title={n.homeSection.title} lead={n.homeSection.lead} />
    <NewsList posts={list} n={n} lang={lang} heading="h3" />
    <a className="text-link" href={pathOf('news', lang)}>{n.homeSection.link}</a>
  </section>;
}

// Home › News › the post. The post's own name is the last step, not a link.
function Crumbs({ n, lang, post }) {
  return <nav className="crumbs" aria-label={n.breadcrumb}>
    <ol>
      <li><a href={pathOf('home', lang)}>{n.home}</a></li>
      {post ? <li><a href={pathOf('news', lang)}>{n.navName}</a></li> : <li aria-current="page">{n.navName}</li>}
      {post && <li aria-current="page">{post.title}</li>}
    </ol>
  </nav>;
}

// Posts as a list: the small picture, the label, the headline as the link, the summary and the date. The first post
// of the news page is shown larger.
function NewsList({ posts, n, lang, heading: Heading, first }) {
  return <ul className="news-list">
    {posts.map((post, index) => <li key={post.slug} className={first && index === 0 ? 'is-lead' : undefined}>
      <a className="news-thumb" href={postPath(post)} tabIndex={-1} aria-hidden="true">
        <img src={post.image.small} srcSet={`${post.image.small} 720w, ${post.image.src} ${post.image.width}w`}
          sizes={first && index === 0 ? '(max-width: 860px) 100vw, 600px' : '(max-width: 860px) 100vw, 360px'}
          alt="" width={post.image.width} height={post.image.height} loading="lazy" decoding="async" />
      </a>
      <div className="news-item-text">
        {post.category && <p className="article-kicker">{post.category}</p>}
        <Heading className="news-item-title"><a href={postPath(post)}>{post.title}</a></Heading>
        <p className="news-item-desc">{post.description}</p>
        <p className="news-item-date"><time dateTime={post.date}>{dateText(post.date, lang)}</time></p>
      </div>
    </li>)}
  </ul>;
}

// The text of a post (src/news.js, blocksOf).
function Blocks({ blocks, n }) {
  return blocks.map((block, index) => {
    switch (block.type) {
      case 'h2': return <h2 key={index} id={block.id}><Parts parts={block.parts} /></h2>;
      case 'h3': return <h3 key={index} id={block.id}><Parts parts={block.parts} /></h3>;
      case 'ul': return <ul key={index}>{block.items.map((item, i) => <li key={i}><Parts parts={item} /></li>)}</ul>;
      case 'ol': return <ol key={index}>{block.items.map((item, i) => <li key={i}><Parts parts={item} /></li>)}</ol>;
      case 'note': return <p key={index} className="article-note"><Parts parts={block.parts} /></p>;
      case 'code': return <CodeBlock key={index} text={block.text} n={n} />;
      case 'img': return <figure key={index} className="article-inline-figure">
        <img src={block.src} alt={block.alt} width={block.width} height={block.height} loading="lazy" decoding="async" />
      </figure>;
      default: return <p key={index}><Parts parts={block.parts} /></p>;
    }
  });
}

// A command or a file, as written, with a button that copies it. Without clipboard access the text stays selectable.
function CodeBlock({ text, n }) {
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
    <pre><code translate="no">{text}</code></pre>
    <button type="button" onClick={copyText}>{copied ? n.copied : n.copy}</button>
    <p className="visually-hidden" role="status" aria-live="polite">{copied ? n.copiedStatus : ''}</p>
  </div>;
}

function Parts({ parts }) {
  return parts.map((part, index) => {
    if (part.bold !== undefined) return <strong key={index}>{part.bold}</strong>;
    // Each word of inline code stays on one line (news.css, .nobr); the line may break at the spaces between them.
    if (part.code !== undefined) {
      return <code key={index}>{part.code.split(' ').map((word, i) => <Fragment key={i}>{i > 0 && ' '}<span className="nobr">{word}</span></Fragment>)}</code>;
    }
    if (part.link !== undefined) return <a key={index} href={part.href}>{part.link}</a>;
    return <Fragment key={index}>{part.text}</Fragment>;
  });
}
