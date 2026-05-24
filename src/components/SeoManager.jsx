import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const baseUrl = 'https://www.rameshsalt.com';

const routeSeo = {
  '/': {
    title: 'Ramesh Salt | Premium Salt Manufacturer & Exporter from Tuticorin',
    description:
      'Ramesh Salt is a leading industrial and edible salt manufacturer from Tuticorin, India. Serving global chemical, B2B food, and wellness sectors with 99.2% pure solar-evaporated crystals.',
  },
  '/products': {
    title: 'Industrial & Edible Salt Catalog | Ramesh Salt Tuticorin',
    description:
      'Browse our premium salt collection: Free Flow Fine Salt, Pickling Crystal Salt, Aquaculture Mineral Salt, Celtic Sea Salt, and high-flow table varieties engineered for global B2B standards.',
  },
  '/global-reach': {
    title: 'Worldwide Export Logistics & Seaport Dispatch | Ramesh Salt',
    description:
      'Ramesh Salt operates a fast-loading container logistics hub next to the deepwater V.O.C Port in Tuticorin, ensuring swift export shipping slots to UAE, USA, Europe, and Asia.',
  },
  '/about': {
    title: 'Sixty Years of Salt Refining Heritage | Ramesh Salt Tuticorin',
    description:
      'Discover the manufacturing legacy of Ramesh Salt. Learn about our traditional solar pan crystallization fields, modern automated fluid-bed refining, and vacuum ICP specs testing.',
  },
  '/contact': {
    title: 'Get a Bulk Quotation & Sales Enquiry | Ramesh Salt',
    description:
      'Contact the Ramesh Salt trade desk in Tuticorin. Request custom B2B quotes, container load estimations, physical samples, or reach our sales team directly via WhatsApp and Email.',
  },
};

const ensureMeta = (name, attr = 'name') => {
  let tag = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }
  return tag;
};

const SeoManager = () => {
  const location = useLocation();

  useEffect(() => {
    const current = routeSeo[location.pathname] || routeSeo['/'];
    const canonical = `${baseUrl}${location.pathname === '/' ? '' : location.pathname}`;

    document.title = current.title;

    ensureMeta('description').setAttribute('content', current.description);
    ensureMeta('og:title', 'property').setAttribute('content', current.title);
    ensureMeta('og:description', 'property').setAttribute('content', current.description);
    ensureMeta('og:url', 'property').setAttribute('content', canonical);
    ensureMeta('twitter:title').setAttribute('content', current.title);
    ensureMeta('twitter:description').setAttribute('content', current.description);

    let canonicalTag = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement('link');
      canonicalTag.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.setAttribute('href', canonical);
  }, [location.pathname]);

  return null;
};

export default SeoManager;
