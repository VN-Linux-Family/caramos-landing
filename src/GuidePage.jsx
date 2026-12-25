import React from 'react';
import { copy } from './content.js';
import { pathOf } from './routes.js';
import { guides } from './guides.js';
import { textOf } from './markdown.js';
import { Header, Footer } from './App.jsx';
import { Blocks } from './Blocks.jsx';
import './news.css';
import './guide.css';

// A guide (src/guides.js): its title, what it is for and the way to the other language, then the text in the reading
// column of a news post, with the list of its sections beside it on a wide screen.
export function GuidePage({ page, lang }) {
  const t = copy[lang];
  const g = t[page];
  const blocks = guides[page][lang];
  const [otherText, otherLang] = g.otherLanguage;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page={page} lang={lang} />
    <main id="main" className="page-main guide">
      <section className="page-hero is-text guide-hero" aria-labelledby="page-title">
        <div className="page-hero-copy">
          <h1 id="page-title" className="page-title">{g.title}</h1>
          <p className="page-lead">{g.lead}</p>
          <a className="text-link" href={pathOf(page, otherLang)} hrefLang={otherLang} lang={otherLang}>{otherText}</a>
        </div>
      </section>
      <div className="guide-layout">
        <nav className="guide-toc" aria-label={g.toc}>
          <ul>{blocks.filter((block) => block.type === 'h2').map((block) => <li key={block.id}><a href={`#${block.id}`}>{textOf(block.parts)}</a></li>)}</ul>
        </nav>
        <div className="article-body guide-body"><Blocks blocks={blocks} words={g} /></div>
      </div>
    </main>
    <Footer t={t} />
  </>;
}
