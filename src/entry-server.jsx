/* eslint-disable react/only-export-components -- build-time entry, never hot-reloaded */
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App.jsx';

export { routeMeta, PRERENDER_PATHS, SITEMAP_PATHS, SITE_URL, localBusinessJsonLd } from './seo';

export const render = (url) =>
  renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
