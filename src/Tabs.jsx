import { useEffect, useRef, useState } from 'react';

// Tabs that fold a long home page section into one screen (ARIA tabs pattern: arrow keys, Home and End move between
// tabs). Every panel is in the prerendered HTML, so search engines and in-page search still read all of it; the
// inactive ones only carry `hidden`. An old link to something inside a panel (#release-notes, #business,
// #feature-help) opens that panel and scrolls to the tabs.
//
//   id     prefix for the tab and panel ids
//   label  what screen readers call the tab list
//   tabs   [{ key, label, anchor?, content }]; anchor is the panel's own id when old links point at the panel
export function Tabs({ id, label, tabs, className = '' }) {
  const [active, setActive] = useState(0);
  const listRef = useRef(null);
  const tabRefs = useRef([]);
  const panelRefs = useRef([]);
  const scrollTo = useRef(false);

  useEffect(() => {
    const openFromHash = () => {
      const name = decodeURIComponent(window.location.hash.slice(1));
      const target = name && document.getElementById(name);
      if (!target) return;
      const index = panelRefs.current.findIndex((panel) => panel && panel.contains(target));
      if (index < 0) return;
      scrollTo.current = true;
      setActive(index);
    };
    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  // The tab names go to the top of the screen, under the header. On a fresh page load the browser jumps to the
  // link's target itself when the page has loaded, so the tabs go to the top again after that.
  useEffect(() => {
    if (!scrollTo.current) return;
    scrollTo.current = false;
    const go = () => listRef.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    go();
    if (document.readyState !== 'complete') window.addEventListener('load', () => window.requestAnimationFrame(go), { once: true });
  }, [active]);

  const choose = (index, focus) => {
    setActive(index);
    const tab = tabRefs.current[index];
    if (!tab) return;
    if (focus) tab.focus();
    // A tab bar that scrolls sideways on a phone brings the chosen tab into view, without moving the page.
    const list = listRef.current;
    if (list && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2, behavior: 'smooth' });
    }
  };

  const onKeyDown = (event) => {
    const last = tabs.length - 1;
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    choose(next, true);
  };

  return <div className={`tabs ${className}`.trim()}>
    <div className="tabs-list" role="tablist" aria-label={label} ref={listRef} onKeyDown={onKeyDown}>
      {tabs.map((tab, index) => <button
        key={tab.key}
        type="button"
        role="tab"
        className="tab"
        id={`${id}-tab-${tab.key}`}
        aria-selected={index === active}
        aria-controls={tab.anchor || `${id}-${tab.key}`}
        tabIndex={index === active ? 0 : -1}
        ref={(node) => { tabRefs.current[index] = node; }}
        onClick={() => choose(index, false)}
      >{tab.label}</button>)}
    </div>
    {tabs.map((tab, index) => <div
      key={tab.key}
      role="tabpanel"
      className="tab-panel"
      id={tab.anchor || `${id}-${tab.key}`}
      aria-labelledby={`${id}-tab-${tab.key}`}
      hidden={index !== active}
      ref={(node) => { panelRefs.current[index] = node; }}
    >{tab.content}</div>)}
  </div>;
}
