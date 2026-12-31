// Runs after both Vite builds. Writes one complete HTML file per route,
// plus 404.html, sitemap.xml and llms.txt.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');

const server = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const { render, getSeo, routes, products, SITE_URL, company, fullAddress } = server;

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const headTags = (seo) => [
  `<title>${esc(seo.title)}</title>`,
  `<meta name="description" content="${esc(seo.description)}" />`,
  `<meta name="robots" content="${seo.noindex ? 'noindex' : 'index,follow,max-image-preview:large,max-snippet:-1'}" />`,
  seo.canonical && `<link rel="canonical" href="${seo.canonical}" />`,
  '<meta property="og:type" content="website" />',
  `<meta property="og:site_name" content="${company.name}" />`,
  `<meta property="og:title" content="${esc(seo.title)}" />`,
  `<meta property="og:description" content="${esc(seo.description)}" />`,
  seo.canonical && `<meta property="og:url" content="${seo.canonical}" />`,
  `<meta property="og:image" content="${seo.image}" />`,
  '<meta name="twitter:card" content="summary_large_image" />',
  `<meta name="twitter:title" content="${esc(seo.title)}" />`,
  `<meta name="twitter:description" content="${esc(seo.description)}" />`,
  `<meta name="twitter:image" content="${seo.image}" />`,
  `<script type="application/ld+json" id="page-schema">${JSON.stringify(seo.schema).replace(/</g, '\\u003c')}</script>`,
].filter(Boolean).join('\n  ');

const template = await readFile(path.join(dist, 'index.html'), 'utf8');
const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const ROOT = '<div id="root"></div>';
if (!SEO_BLOCK.test(template) || !template.includes(ROOT)) {
  throw new Error('index.html is missing the seo:start/seo:end markers or the empty root div');
}

const writePage = async (route, file) => {
  const body = await render(route);
  if (!body.includes('<h1')) throw new Error(`${route} rendered without an <h1>`);
  const html = template
    .replace(SEO_BLOCK, () => headTags(getSeo(route)))
    .replace(ROOT, () => `<div id="root">${body}</div>`);
  const out = path.join(dist, file);
  await mkdir(path.dirname(out), { recursive: true });
  await writeFile(out, html);
};

await Promise.all([
  ...routes.map((r) => writePage(r, r === '/' ? 'index.html' : `${r.slice(1)}/index.html`)),
  writePage('/404', '404.html'),
]);

const urls = routes.map((r) => `  <url><loc>${getSeo(r).canonical}</loc></url>`).join('\n');
await writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);

const link = (route, label) => `- [${label}](${getSeo(route).canonical}): ${getSeo(route).description}`;
await writeFile(
  path.join(dist, 'llms.txt'),
  `# ${company.name}

> ${company.name} is a salt manufacturer and exporter in Thoothukudi (Tuticorin), Tamil Nadu, India. It supplies edible, industrial, pickling and aquaculture salt in bulk.

- Established: ${company.founded}
- Address: ${fullAddress}
- Phone and WhatsApp: ${company.phoneDisplay}
- Email: ${company.email}
- Packing: 25 kg bags, 50 kg bags, jumbo bags

## Pages

${routes.filter((r) => !r.startsWith('/products/')).map((r) => link(r, getSeo(r).title.split(' | ')[0])).join('\n')}

## Products

${products.map((p) => link(`/products/${p.slug}`, p.name)).join('\n')}
`,
);

await rm(ssrDir, { recursive: true, force: true });
console.log(`Prerendered ${routes.length} pages, 404.html, sitemap.xml and llms.txt`);
