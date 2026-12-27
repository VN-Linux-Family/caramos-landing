import React from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App.jsx';

export { copy, VERSION, links, SITE, RELEASE_DATE, shots, heroShot, srcSetOf, dailyPhoto, menuLinks, installCommand, upgradeCommand } from './content.js';
export { tm } from './thuymac/tm-content.js';
export { routes, pathOf } from './routes.js';
export { diagrams, diagramWarnings } from './diagrams.js';
export { CONVERT, convertFile, missingOf, scriptName, scriptProblems, packageProblem } from './convert-content.js';
export { UPGRADE } from './upgrade-content.js';

export { posts, postsIn, postPath, translationOf, newsCopy, newsBase } from './news.js';
export { textOf } from './markdown.js';

export function render(page, lang, slug) {
  return renderToString(<App page={page} lang={lang} slug={slug} />);
}
