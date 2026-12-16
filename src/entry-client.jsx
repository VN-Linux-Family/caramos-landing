import React from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App.jsx';
import { routeOf } from './routes.js';
import './fonts.css';
import './styles.css';
import './paper.css';

// The English page used to be /?lang=en; old links and bookmarks land on /en/.
const asked = new URLSearchParams(window.location.search).get('lang');
if (window.location.pathname === '/' && asked === 'en') {
  window.location.replace(`/en/${window.location.hash}`);
} else {
  // The same table scripts/prerender.mjs renders the pages from.
  const { page, lang, slug } = routeOf(window.location.pathname);
  const root = document.getElementById('root');
  const app = <App page={page} lang={lang} slug={slug} />;
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);

  // After a download click (/tai/<edition>, counted and sent to the ISO on R2) the tab moves on to the support page
  // (owner 16/12), once the download has had time to start: leaving earlier would cancel it. The SourceForge mirror
  // opens its own page in this tab, and the support page is Vietnamese only, so both stay as they are.
  if (lang === 'vi') {
    document.addEventListener('click', (event) => {
      const link = event.target.closest?.('a[href^="/tai/"]');
      if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      if (link.target === '_blank' || link.getAttribute('href').includes('mirror=')) return;
      window.setTimeout(() => window.location.assign('/support/'), 2000);
    });
  }
}
