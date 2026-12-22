import React from 'react';
import { copy } from './content.js';
import { pathOf } from './routes.js';
import { Header, Footer, Questions, SectionHead, Shot } from './App.jsx';
import { LookGallery } from './LookGallery.jsx';
import './parts.css';

// The pages of CaramOS Looks, Driver Check, Feedback & Help and automatic updates: a hero, one block per idea with its
// screenshot, the questions. Words in parts-content.js. CaramOS Looks also has the gallery the home page shows.
export const PARTS = ['looks', 'drivers', 'helpdesk', 'updates'];

export function PartPage({ page, lang }) {
  const t = copy[lang];
  const p = t[page];
  const h = p.hero;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page={page} lang={lang} />
    <main id="main" className="page-main part-page">
      <section className={`page-hero${h.image ? '' : ' is-text'}`} aria-labelledby="page-title">
        <div className="page-hero-copy">
          <h1 id="page-title" className="page-title">{h.title}</h1>
          <p className="page-lead">{h.lead}</p>
          <div className="hero-actions is-single">
            <a className="btn btn-amber btn-large" href={`${pathOf('home', lang)}#download`}><span>{h.cta}</span></a>
          </div>
        </div>
        {h.image && <figure className="page-hero-media hero-figure"><Shot image={h.image} eager /></figure>}
      </section>

      {p.gallery && <section className="section" id="giao-dien" aria-labelledby="giao-dien-title">
        <SectionHead id="giao-dien-title" title={p.gallery.title} />
        <LookGallery items={t.lookGallery} words={p.gallery} />
      </section>}

      {p.sections.map((block, index) => <section key={block.id} className="section" id={block.id} aria-labelledby={`${block.id}-title`}>
        <div className={`feature page-feature${index % 2 ? ' is-flipped' : ''}`}>
          <div className="feature-text">
            <h2 id={`${block.id}-title`} className="page-h2">{block.title}</h2>
            <p className="feature-lead">{block.lead}</p>
            {block.link && <a className="text-link" href={block.link[1]}>{block.link[0]}</a>}
          </div>
          <Shot image={block.image} />
        </div>
      </section>)}

      <Questions id="hoi-dap" title={p.faq.title} items={p.faq.items} />
    </main>
    <Footer t={t} />
  </>;
}
