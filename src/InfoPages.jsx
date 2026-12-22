import React, { useEffect, useState } from 'react';
import { copy, githubApi, fallbackRepo } from './content.js';
import { pathOf } from './routes.js';
import {
  Header, Footer, PagePain, SectionHead, Questions, WhatsNew, Feature, Compare, Extras, Channels, Project, Rich,
} from './App.jsx';
import './info-pages.css';

// Four pages that took over sections of the home page, so that nothing the home page drops is lost:
//
//   FaqPage        /hoi-dap/     /en/faq/          every question of the home page, in groups, each with an anchor
//   WhatsNewPage   /co-gi-moi/   /en/whats-new/    the What's new tabs, then the notes of every release
//   FeaturesPage   /tinh-nang/   /en/features/     Control Center, taskbar, look, moving from Windows, Mint, extras
//   CommunityPage  /cong-dong/   /en/community/    the community channels and the source code
//
// They show the home page's own components and content (content.js); their titles, leads and the few new lines are in
// info-content.js.

function InfoShell({ t, page, lang, children }) {
  return <>
    <a className="skip-link" href="#main">{t.skip}</a>
    <Header t={t} page={page} lang={lang} />
    <main id="main" className={`page-main info-page info-${page}`}>{children}</main>
    <Footer t={t} />
  </>;
}

function PageHead({ title, lead, pain, lang, children }) {
  return <section className="page-hero is-text" aria-labelledby="page-title">
    <div className="page-hero-copy">
      <PagePain text={pain} lang={lang} />
      <h1 id="page-title" className="page-title">{title}</h1>
      <p className="page-lead">{lead}</p>
      {children}
    </div>
  </section>;
}

// A link to one question (/hoi-dap/#co-mat-phi-khong) opens it and scrolls to it, also when the hash changes later.
function useOpenFromHash() {
  useEffect(() => {
    const openTarget = () => {
      const name = decodeURIComponent(window.location.hash.slice(1));
      const target = name && document.getElementById(name);
      if (!target || target.tagName !== 'DETAILS') return;
      target.open = true;
      target.scrollIntoView({ block: 'start' });
    };
    openTarget();
    window.addEventListener('hashchange', openTarget);
    return () => window.removeEventListener('hashchange', openTarget);
  }, []);
}

export function FaqPage({ lang }) {
  const t = copy[lang];
  const q = t.questions;
  const items = t.faq.items;
  useOpenFromHash();
  return <InfoShell t={t} page="questions" lang={lang}>
    <PageHead title={q.title} lead={q.lead} pain={q.pain} lang={lang} />
    {q.groups.map(([title, indexes], group) => <Questions
      key={title}
      id={`group-${group + 1}`}
      title={title}
      items={indexes.map((index) => items[index])}
      ids={indexes.map((index) => q.ids[index])}
      open={group === 0 ? 0 : -1}
    />)}
    <p className="section info-more">{q.more[0]} <a href={q.more[2]}>{q.more[1]}</a></p>
  </InfoShell>;
}

export function WhatsNewPage({ lang }) {
  const t = copy[lang];
  const c = t.changes;
  const home = pathOf('home', lang);
  // A link to a home page section (#ota) goes to the home page.
  const blocks = t.whatsNew.blocks.map((block) => (block.link?.[1].startsWith('#') ? { ...block, link: [block.link[0], `${home}${block.link[1]}`] } : block));
  // The 1.0.x releases show as one entry (c.early): their notes were written for developers.
  const entries = [...t.releaseNotes.filter(([version]) => !version.startsWith('1.0.')), c.early];
  return <InfoShell t={t} page="changes" lang={lang}>
    <PageHead title={c.title} lead={c.lead} pain={c.pain} lang={lang} />
    <WhatsNew t={{ ...t, whatsNew: { ...t.whatsNew, blocks } }} notes={false} />
    <section className="section" id="release-notes" aria-labelledby="release-notes-title">
      <SectionHead id="release-notes-title" title={c.historyTitle} lead={c.historyLead} />
      <div className="release-list is-full">
        {entries.map(([version, title, items, link], index) => <article key={version} id={/^[\d.]+$/.test(version) ? `v${version}` : undefined} className={`release${index === 0 ? ' is-latest' : ''}`}>
          <p className="release-version">{version}{index === 0 && <span>{t.releaseCurrent}</span>}</p>
          <div>
            <h3>{title}</h3>
            <ul>{items.map((item) => <li key={item}><Rich text={item} /></li>)}</ul>
            {link && <a className="text-link" href={link[1]}>{link[0]}</a>}
          </div>
        </article>)}
      </div>
    </section>
  </InfoShell>;
}

export function FeaturesPage({ lang }) {
  const t = copy[lang];
  const f = t.tour;
  const feature = (id) => t.features.find((item) => item.id === id);
  const block = (id) => t.whatsNew.blocks.find((item) => item.id === id);
  const transfer = block('windows-transfer');
  const documents = block('windows-documents');
  // From the What's new tabs: moving from Windows (all its points), and the official document templates (Nghị định 30)
  // with every point of the old-documents block and the picture of the templates menu.
  const windows = transfer;
  const templates = { ...f.templates, points: documents.points, media: { type: 'single', main: documents.media.overlay } };
  const autoUpdate = block('auto-update');
  // On this page the auto-update block's link goes to the home page's question about upgrading.
  const update = { ...autoUpdate, link: [autoUpdate.link[0], `${lang === 'en' ? '/en/' : '/'}${autoUpdate.link[1]}`] };
  // Every feature of the page, in the order of the index: first day, every day, keeping it running.
  const sections = [
    feature('driver-check'), feature('app-center'), windows,
    feature('control-center'), feature('island-dock'), feature('look'), block('lunar'), templates,
    update, feature('help'),
  ].filter((item) => f.pains[item.id]);
  return <InfoShell t={t} page="tour" lang={lang}>
    <PageHead title={f.title} lead={f.lead} pain={f.pain} lang={lang} />
    <FeatureIndex groups={f.index} label={f.navLabel} />
    {sections.map((item, i) => <div className="section" key={item.id}>
      <Feature feature={item} flip={i % 2 === 1} heading="h2" pain={f.pains[item.id]} lang={lang} />
    </div>)}
    <div className="section"><Compare t={t} heading="h2" /></div>
    <div className="section"><Extras t={t} heading="h2" /></div>
  </InfoShell>;
}

// The index at the top of the features page: every feature in four groups, each a name, one line and a link to its
// section below or to its own page.
function FeatureIndex({ groups, label }) {
  return <nav className="feature-index" aria-label={label}>
    {groups.map(([title, items]) => <div key={title} className="feature-index-group">
      <p className="feature-index-title">{title}</p>
      <ul>{items.map(([name, text, href]) => <li key={name}><a href={href}>
        <span className="feature-index-name">{name}</span><span className="feature-index-text">{text}</span>
      </a></li>)}</ul>
    </div>)}
  </nav>;
}

// The repository's numbers and contributors come from GitHub's API in the browser, as on the home page. The
// prerendered page and a failed request show fallbackRepo and a link to the list on GitHub.
function useGithub() {
  const [repo, setRepo] = useState(fallbackRepo);
  const [contributors, setContributors] = useState([]);
  const [githubError, setGithubError] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    Promise.all([fetch(githubApi.repo, { signal: controller.signal }), fetch(githubApi.contributors, { signal: controller.signal })])
      .then(async ([repoResponse, peopleResponse]) => {
        if (!repoResponse.ok || !peopleResponse.ok) throw new Error('GitHub API request failed');
        setRepo(await repoResponse.json());
        setContributors(await peopleResponse.json());
      })
      .catch((error) => { if (error.name !== 'AbortError') setGithubError(true); });
    return () => controller.abort();
  }, []);
  return { repo, contributors, githubError };
}

export function CommunityPage({ lang }) {
  const t = copy[lang];
  const g = t.together;
  const github = useGithub();
  return <InfoShell t={t} page="together" lang={lang}>
    <PageHead title={g.title} lead={g.lead} pain={g.pain} lang={lang} />
    <section className="section" id="channels" aria-labelledby="channels-title">
      <SectionHead id="channels-title" title={g.channelsTitle} lead={g.channelsLead} />
      <Channels t={t} order={lang === 'en' ? ['discord', 'telegram', 'facebook', 'website', 'apps'] : ['facebook', 'telegram', 'discord', 'website', 'apps', 'mirror']} />
    </section>
    <section className="section" id="source-code" aria-labelledby="source-code-title">
      <SectionHead id="source-code-title" title={g.codeTitle}>
        <a className="text-link" href={g.contributing[1]}>{g.contributing[0]}</a>
      </SectionHead>
      <Project t={t} {...github} />
    </section>
  </InfoShell>;
}
