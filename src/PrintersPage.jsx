import React from 'react';
import { copy, canonUsbPrinters, captdriverPrinters, networkPrinters } from './content.js';
import { pathOf } from './routes.js';
import { Header, Footer, Facts, Questions, SectionHead, Shot, MapSection, ModelList, PagePain } from './App.jsx';
import { PartHero, PartSection } from './PartBlocks.jsx';
import { diagrams } from './diagrams.js';
import './printers.css';

// /may-in/ and /en/printers/: printers on CaramOS. The map (diagrams.js, `printers`) comes right under the hero, then
// Canon CAPT printers over USB and on the network (Driver Check), the other printers and their drivers, Print Queue,
// what is not checked yet and the questions. Words are in printers-content.js; the model lists are the home page's
// (content.js). The home page's printer section, its printer question and the footer link here.
//
// The Vietnamese page is shorter (PrintersShort): the same order, one line and one picture per block.
export function PrintersPage({ lang }) {
  return copy[lang].printing.short ? <PrintersShort lang={lang} /> : <PrintersLong lang={lang} />;
}

function PrintersShort({ lang }) {
  const t = copy[lang];
  const p = t.printing;
  const a = p.anchors;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="printing" lang={lang} />
    <main id="main" className="page-main part-page printing">
      <PartHero h={p.hero} lang={lang} />
      <MapSection id={a.map} text={p.map} diagram={diagrams.printers} lang={lang} words={t.diagramWords} />

      <section className="section" id={a.usb} aria-labelledby={`${a.usb}-title`}>
        <SectionHead id={`${a.usb}-title`} title={p.usb.title} lead={p.usb.lead} />
        <div className="printer-lists printing-lists">
          <Models group={p.usb.groups[0]} models={canonUsbPrinters} unit={p.usb.models} />
          <Models group={p.usb.groups[1]} models={captdriverPrinters} unit={p.usb.models} note={p.usb.experimental} />
        </div>
        <p className="footnote">{p.usb.unsupported}</p>
      </section>

      <PartSection block={p.lan}>
        <Models group={[p.lan.listTitle]} models={networkPrinters} unit={p.usb.models} />
      </PartSection>

      <section className="section" id={a.others} aria-labelledby={`${a.others}-title`}>
        <SectionHead id={`${a.others}-title`} title={p.others.title} lead={p.others.lead} />
        <div className="extras-list is-three">{p.others.drivers.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
        <p className="footnote">{p.others.more}</p>
      </section>

      <PartSection block={p.queue} flipped />

      <Questions id={a.faq} title={p.faq.title} items={p.faq.items} ids={p.faq.ids} />
    </main>
    <Footer t={t} />
  </>;
}

// A list of printer models under the driver they use: group = [title, one line or nothing].
function Models({ group: [title, text], models, unit, note }) {
  return <div className="printing-models">
    <h3>{title} <span className="count">{models.length} {unit}</span></h3>
    {text && <p>{text}</p>}
    <ModelList models={models} note={note} />
  </div>;
}

function PrintersLong({ lang }) {
  const t = copy[lang];
  const p = t.printing;
  const a = p.anchors;
  const download = `${pathOf('home', lang)}#download`;
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page="printing" lang={lang} />
    <main id="main" className="page-main printing">
      <section className="page-hero" aria-labelledby="page-title">
        <div className="page-hero-copy">
          <PagePain text={p.hero.pain} lang={lang} />
          <h1 id="page-title" className="page-title">{p.hero.title}</h1>
          <p className="page-lead">{p.hero.lead}</p>
          <p className="status-note"><strong>{p.hero.status[0]}</strong> {p.hero.status[1]}</p>
          <div className="hero-actions is-single">
            <a className="btn btn-amber btn-large" href={download}><span>{p.hero.cta}</span></a>
            <a className="text-link" href={`#${a.queue}`}>{p.hero.link}</a>
          </div>
        </div>
        <figure className="page-hero-media hero-figure">
          <Shot image={p.hero.image} eager />
          <figcaption>{p.hero.caption}</figcaption>
        </figure>
        <Facts items={p.hero.facts} />
      </section>

      <MapSection id={a.map} text={p.map} diagram={diagrams.printers} lang={lang} words={t.diagramWords} />

      <section className="section" id={a.usb} aria-labelledby={`${a.usb}-title`}>
        <div className="page-split">
          <div>
            <h2 id={`${a.usb}-title`} className="page-h2">{p.usb.title}</h2>
            <p className="page-intro">{p.usb.lead}</p>
          </div>
          <Steps items={p.usb.steps} />
        </div>
        <h3 className="printing-list-title">{p.usb.listTitle} <span className="count">{canonUsbPrinters.length + captdriverPrinters.length} {p.usb.models}</span></h3>
        <div className="printer-lists printing-lists">
          <div>
            <h4>{p.usb.canonGroup}</h4>
            <ModelList models={canonUsbPrinters} />
          </div>
          <div>
            <h4>{p.usb.captGroup}</h4>
            <ModelList models={captdriverPrinters} note={p.usb.experimental} />
          </div>
        </div>
        <p className="footnote">{p.usb.unsupported}</p>
        <p className="note-box"><strong>{p.usb.usbErrorTitle}</strong> {p.usb.usbError}</p>
      </section>

      <section className="section" id={a.lan} aria-labelledby={`${a.lan}-title`}>
        <div className="page-split">
          <div>
            <h2 id={`${a.lan}-title`} className="page-h2">{p.lan.title}</h2>
            <p className="page-intro">{p.lan.lead}</p>
            <Steps items={p.lan.steps} />
            <p className="printing-tip"><strong>{p.lan.tipTitle}</strong> {p.lan.tip}</p>
          </div>
          <Figure figure={p.lan.figure} window />
        </div>
        <h3 className="printing-list-title">{p.lan.listTitle} <span className="count">{networkPrinters.length} {p.usb.models}</span></h3>
        <ModelList models={networkPrinters} />
      </section>

      <section className="section" id={a.others} aria-labelledby={`${a.others}-title`}>
        <SectionHead id={`${a.others}-title`} title={p.others.title} lead={p.others.lead} />
        <div className="extras-list is-three">{p.others.drivers.map(([title, text]) => <div key={title}><h3>{title}</h3><p>{text}</p></div>)}</div>
        <p className="footnote">{p.others.more}</p>
        <div className="page-split printing-others-steps">
          <Steps items={p.others.steps} />
          <p className="note-box">{p.others.note}</p>
        </div>
      </section>

      <section className="section band" id={a.queue} aria-labelledby={`${a.queue}-title`}>
        <div className="page-split">
          <div>
            <h2 id={`${a.queue}-title`} className="page-h2">{p.queue.title}</h2>
            <p className="page-intro">{p.queue.lead}</p>
          </div>
          <div>
            <Steps items={p.queue.steps} />
            <p className="printing-tip">{p.queue.note}</p>
          </div>
        </div>
        <div className="printing-shots">
          <Figure figure={p.queue.figures[0]} />
          <div className="printing-shots-pair">
            <Figure figure={p.queue.figures[1]} />
            <Figure figure={p.queue.figures[2]} />
          </div>
        </div>
      </section>

      <section className="section page-split" id={a.limits} aria-labelledby={`${a.limits}-title`}>
        <div>
          <h2 id={`${a.limits}-title`} className="page-h2">{p.limits.title}</h2>
          <p className="page-intro">{p.limits.lead}</p>
        </div>
        <div>
          <ul className="printing-limits">{p.limits.items.map((item) => <li key={item}>{item}</li>)}</ul>
          <a className="text-link" href={p.limits.report[1]}>{p.limits.report[0]}</a>
        </div>
      </section>

      <Questions id={a.faq} title={p.faq.title} items={p.faq.items} />
    </main>
    <Footer t={t} />
  </>;
}

// Steps in order, each with a short title and its text: items = [[title, text], …].
function Steps({ items }) {
  return <ol className="steps printing-steps">{items.map(([title, text]) => <li key={title}><strong>{title}</strong><span>{text}</span></li>)}</ol>;
}

// A screenshot with its caption and its own pixel size: figure = [src, alt, caption, width, height]. A dialog cut out
// with its round corners (window) gets a shadow instead of the usual frame.
function Figure({ figure, window: isWindow }) {
  const [src, alt, caption, width, height] = figure;
  return <figure className={`screen${isWindow ? ' is-window' : ''}`}>
    <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
    <figcaption>{caption}</figcaption>
  </figure>;
}
