import React from 'react';
import { pathOf } from './routes.js';
import { Shot } from './App.jsx';
import './parts.css';
import './partblocks.css';

// The hero and the sections of the short Vietnamese pages (App Center, Chữ ký số, Gõ tiếng Việt, Máy in, Liên hệ), in
// the layout of src/PartPage.jsx: the thing's name, one line, one picture. Those pages keep parts of their own (a map,
// tables, model lists), so they build themselves from these blocks. Wrap them in a `.part-page` main.

// h = { title, lead, status, cta, link, image }: status = [bold start, rest] or nothing, link = [text, href] or nothing.
export function PartHero({ h, lang }) {
  return <section className="page-hero" aria-labelledby="page-title">
    <div className="page-hero-copy">
      <h1 id="page-title" className="page-title">{h.title}</h1>
      <p className="page-lead">{h.lead}</p>
      {h.status && <p className="status-note"><strong>{h.status[0]}</strong> {h.status[1]}</p>}
      <div className="hero-actions is-single">
        <a className="btn btn-amber btn-large" href={`${pathOf('home', lang)}#download`}><span>{h.cta}</span></a>
        {h.link && <a className="text-link" href={h.link[1]}>{h.link[0]}</a>}
      </div>
    </div>
    <figure className="page-hero-media hero-figure"><Shot image={h.image} eager /></figure>
  </section>;
}

// block = { id, title, lead, image, link }; flipped puts the picture on the left; children come under both columns.
export function PartSection({ block, flipped, children }) {
  return <section className="section" id={block.id} aria-labelledby={`${block.id}-title`}>
    <PartFeature block={block} flipped={flipped} />
    {children && <div className="part-more">{children}</div>}
  </section>;
}

export function PartFeature({ block, flipped, children }) {
  return <div className={`feature page-feature${flipped ? ' is-flipped' : ''}`}>
    <div className="feature-text">
      <h2 id={`${block.id}-title`} className="page-h2">{block.title}</h2>
      <p className="feature-lead">{block.lead}</p>
      {children}
      {block.link && <a className="text-link" href={block.link[1]}>{block.link[0]}</a>}
    </div>
    <PartShot image={block.image} />
  </div>;
}

// A picture of public/assets/shots below the fold: a phone loads the -800w copy.
export function PartShot({ image: [src, alt, width, height] }) {
  return <div className="shot">
    <img src={src} srcSet={`${src.replace('.webp', '-800w.webp')} 800w, ${src} ${width}w`} sizes="(max-width: 960px) 100vw, 58vw"
      alt={alt} width={width} height={height} loading="lazy" decoding="async" />
  </div>;
}
