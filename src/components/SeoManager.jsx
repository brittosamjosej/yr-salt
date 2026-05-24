import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const baseUrl = 'https://www.rameshsalt.com';

const routeSeo = {
  '/': {
    title: 'Ramesh Salt | Premium Salt Manufacturer & Exporter',
    description:
      'Ramesh Salt is a premium manufacturer and exporter from Tuticorin, India, serving food and industrial markets worldwide.',
  },
  '/products': {
    title: 'Salt Products | Ramesh Salt',
    description:
      'Explore premium edible and industrial salt products including free flow fine salt, crystal salt, aquaculture salt, and pickling salt.',
  },
  '/global-reach': {
    title: 'Global Export Network | Ramesh Salt',
    description:
      'From Tuticorin port to global markets, Ramesh Salt delivers export-ready packaging and reliable logistics for international buyers.',
  },
  '/about': {
    title: 'About Ramesh Salt | Manufacturing Legacy',
    description:
      'Learn about the Ramesh Salt legacy, quality process, production standards, and commitment to global salt excellence.',
  },
  '/contact': {
    title: 'Contact Ramesh Salt | WhatsApp & Email',
    description:
      'Get in touch with Ramesh Salt for orders and enquiries via WhatsApp, Gmail, or contact form.',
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
