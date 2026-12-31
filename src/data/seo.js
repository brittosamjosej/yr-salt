// Titles, descriptions and structured data per route.
// Used by SeoManager in the browser and by scripts/prerender.mjs at build time.
import { SITE_URL, company } from './company.js';
import { products, getProduct } from './products.js';
import { thoothukudiFaqs } from './faqs.js';

const DEFAULT_IMAGE = `${SITE_URL}/textures/bag_pickling.jpg`;
const ORG_ID = `${SITE_URL}/#organization`;

const pages = {
  '/': {
    name: 'Home',
    title: 'Ramesh Salt | Salt Manufacturer in Thoothukudi (Tuticorin)',
    description:
      'Ramesh Salt is a salt manufacturer and exporter in Thoothukudi (Tuticorin), Tamil Nadu. Bulk edible, industrial, pickling and aquaculture salt. Get a quote.',
  },
  '/salt-manufacturer-thoothukudi': {
    name: 'Salt Manufacturer in Thoothukudi',
    title: 'Salt Manufacturer in Thoothukudi (Tuticorin) | Ramesh Salt',
    description:
      'Looking for a salt manufacturer in Thoothukudi? Ramesh Salt supplies free flow, crystal, pickling, aquaculture and industrial salt in 25 kg, 50 kg and jumbo bags.',
  },
  '/products': {
    name: 'Products',
    title: 'Edible & Industrial Salt Products | Ramesh Salt Thoothukudi',
    description:
      'Browse free flow, powder, crystal, sea, pickling and aquaculture salt from Ramesh Salt, Thoothukudi, with specifications and applications for bulk buyers.',
  },
  '/global-reach': {
    name: 'Global Reach',
    title: 'Salt Exporter from Tuticorin Port, India | Ramesh Salt',
    description:
      'Ramesh Salt exports bulk salt in containers through V.O. Chidambaranar Port, Tuticorin. See our export destinations and request a shipping quote.',
  },
  '/about': {
    name: 'About',
    title: 'About Ramesh Salt | Salt Factory in Thoothukudi, Tamil Nadu',
    description:
      'How Ramesh Salt makes solar-evaporated salt on the Thoothukudi (Tuticorin) coast: brine, crystallisation, washing, refining and quality testing.',
  },
  '/contact': {
    name: 'Contact',
    title: 'Contact Ramesh Salt, Thoothukudi | Bulk Salt Quotes',
    description: `Contact Ramesh Salt in Mullakadu, Thoothukudi for bulk salt prices, samples and export quotes. Call or WhatsApp ${company.phoneDisplay}.`,
  },
};

export const routes = [...Object.keys(pages), ...products.map((p) => `/products/${p.slug}`)];

const normalize = (pathname) => pathname.replace(/\/+$/, '') || '/';

const productFromPath = (path) =>
  path.startsWith('/products/') ? getProduct(path.slice('/products/'.length)) : undefined;

const organization = {
  '@type': ['Organization', 'LocalBusiness'],
  '@id': ORG_ID,
  name: company.name,
  description:
    'Salt manufacturer and exporter in Thoothukudi (Tuticorin), Tamil Nadu, India, supplying edible, industrial, pickling and aquaculture salt in bulk.',
  foundingDate: company.founded,
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/logo.png`,
  image: DEFAULT_IMAGE,
  telephone: company.phone,
  email: company.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.street,
    addressLocality: company.city,
    addressRegion: company.region,
    postalCode: company.postalCode,
    addressCountry: company.country,
  },
  hasMap: company.mapUrl,
  sameAs: company.profiles,
  areaServed: 'Worldwide',
  knowsAbout: products.map((p) => p.name),
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: company.phone,
    email: company.email,
    contactType: 'sales',
    areaServed: 'Worldwide',
  },
};

const breadcrumbs = (trail) => ({
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

export function getSeo(pathname) {
  const path = normalize(pathname);
  const url = `${SITE_URL}${path}`;
  const product = productFromPath(path);
  const page = pages[path];

  if (!product && !page) {
    return {
      title: 'Page not found | Ramesh Salt',
      description: 'This page does not exist. Browse salt products from Ramesh Salt, Thoothukudi.',
      canonical: null,
      image: DEFAULT_IMAGE,
      noindex: true,
      schema: { '@context': 'https://schema.org', '@graph': [organization] },
    };
  }

  const graph = [
    organization,
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: company.name, publisher: { '@id': ORG_ID } },
  ];

  if (product) {
    graph.push(
      {
        '@type': 'Product',
        '@id': `${url}#product`,
        name: product.name,
        description: product.metaDescription,
        category: product.category,
        url,
        brand: { '@type': 'Brand', name: company.name },
        manufacturer: { '@id': ORG_ID },
        additionalProperty: Object.entries(product.specs).map(([name, value]) => ({ '@type': 'PropertyValue', name, value })),
      },
      breadcrumbs([['Home', '/'], ['Products', '/products'], [product.name, path]]),
    );
    return {
      title: `${product.name} Manufacturer in Thoothukudi | Ramesh Salt`,
      description: product.metaDescription,
      canonical: url,
      image: DEFAULT_IMAGE,
      schema: { '@context': 'https://schema.org', '@graph': graph },
    };
  }

  if (path !== '/') graph.push(breadcrumbs([['Home', '/'], [page.name, path]]));
  if (path === '/products') {
    graph.push({
      '@type': 'ItemList',
      itemListElement: products.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.name,
        url: `${SITE_URL}/products/${p.slug}`,
      })),
    });
  }
  if (path === '/salt-manufacturer-thoothukudi') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: thoothukudiFaqs.map(({ q, a }) => ({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    });
  }

  return {
    title: page.title,
    description: page.description,
    canonical: path === '/' ? `${SITE_URL}/` : url,
    image: DEFAULT_IMAGE,
    schema: { '@context': 'https://schema.org', '@graph': graph },
  };
}
