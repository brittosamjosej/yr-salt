/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot-reloaded */
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom';
import App from './App';

export { getSeo, routes } from './data/seo';
export { products } from './data/products';
export { SITE_URL, company, fullAddress } from './data/company';

export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
    {
      // Keep the page content in place instead of streaming it in through scripts,
      // so crawlers that do not run JavaScript can read it.
      progressiveChunkSize: Infinity,
      onError(error) { throw error; },
    },
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
