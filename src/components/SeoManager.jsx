import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo } from '../data/seo';

// Each page's first HTML already has the right tags (scripts/prerender.mjs).
// This keeps them right when the visitor moves between pages in the browser.
const setMeta = (name, content, attr = 'name') => {
  let tag = document.head.querySelector(`meta[${attr}="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
};

const SeoManager = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeo(pathname);

    document.title = seo.title;
    setMeta('description', seo.description);
    setMeta('robots', seo.noindex ? 'noindex' : 'index,follow,max-image-preview:large,max-snippet:-1');
    setMeta('og:title', seo.title, 'property');
    setMeta('og:description', seo.description, 'property');
    setMeta('twitter:title', seo.title);
    setMeta('twitter:description', seo.description);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (seo.canonical) {
      setMeta('og:url', seo.canonical, 'property');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', seo.canonical);
    } else {
      canonical?.remove();
    }

    let schema = document.getElementById('page-schema');
    if (!schema) {
      schema = document.createElement('script');
      schema.type = 'application/ld+json';
      schema.id = 'page-schema';
      document.head.appendChild(schema);
    }
    schema.textContent = JSON.stringify(seo.schema);
  }, [pathname]);

  return null;
};

export default SeoManager;
