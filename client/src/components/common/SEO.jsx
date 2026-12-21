import React, { createContext, useContext, useEffect } from 'react';

export const SeoSsrContext = createContext(null);

const upsertMeta = (attr, key, content) => {
  if (!content) return;
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

export const buildBreadcrumbSchema = (items = []) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    name: item.name,
    item: item.url,
  })),
});

const SEO = ({ title, description, canonical, schema }) => {
  const ssrCollector = useContext(SeoSsrContext);

  const resolvedTitle = title
    ? title.includes('|') || title.includes('Robotic Duct Cleaning') || title.includes('RDC')
      ? title
      : `${title} | RDC Pvt Ltd`
    : '';

  let effectiveSchema = schema;
  if (!effectiveSchema && canonical && canonical !== 'https://www.roboticductcleaning.com/') {
    effectiveSchema = buildBreadcrumbSchema([
      { name: 'Home', url: 'https://www.roboticductcleaning.com/' },
      { name: (title || 'Page').split('|')[0].trim(), url: canonical },
    ]);
  }

  if (ssrCollector) {
    ssrCollector.title = resolvedTitle;
    ssrCollector.description = description || '';
    ssrCollector.canonical = canonical || '';
    ssrCollector.schema = effectiveSchema || null;
  }

  useEffect(() => {
    if (resolvedTitle) {
      document.title = resolvedTitle;
      upsertMeta('property', 'og:title', resolvedTitle);
      upsertMeta('name', 'twitter:title', resolvedTitle);
    }

    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }

    if (canonical) {
      let linkCanonical = document.querySelector('link[rel="canonical"]');
      if (!linkCanonical) {
        linkCanonical = document.createElement('link');
        linkCanonical.rel = 'canonical';
        document.head.appendChild(linkCanonical);
      }
      linkCanonical.href = canonical;
      upsertMeta('property', 'og:url', canonical);
    }

    let scriptTag = document.getElementById('page-schema-jsonld');
    if (effectiveSchema) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'page-schema-jsonld';
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }
      scriptTag.text = JSON.stringify(effectiveSchema);
    } else if (scriptTag) {
      scriptTag.remove();
    }

    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, [resolvedTitle, description, canonical, effectiveSchema]);

  return null;
};

export default SEO;
