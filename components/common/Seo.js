'use client';

import { useEffect } from 'react';

function upsertMeta(selector, attrs) {
  const head = document.head;
  if (!head) return;
  const existing = head.querySelector(selector);
  const el = existing ?? document.createElement('meta');
  Object.entries(attrs).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    el.setAttribute(k, String(v));
  });
  if (!existing) head.appendChild(el);
}

function upsertLink(selector, attrs) {
  const head = document.head;
  if (!head) return;
  const existing = head.querySelector(selector);
  const el = existing ?? document.createElement('link');
  Object.entries(attrs).forEach(([k, v]) => {
    if (v === undefined || v === null || v === '') return;
    el.setAttribute(k, String(v));
  });
  if (!existing) head.appendChild(el);
}

function imageMimeType(url = '') {
  const path = String(url).split('?')[0].toLowerCase();
  if (path.endsWith('.png')) return 'image/png';
  if (path.endsWith('.jpg') || path.endsWith('.jpeg')) return 'image/jpeg';
  if (path.endsWith('.gif')) return 'image/gif';
  if (path.endsWith('.webp')) return 'image/webp';
  return '';
}

const Seo = ({ pageTitle, pageDescription, MetaImage, url }) => {
  useEffect(() => {
    if (pageTitle) document.title = pageTitle;

    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: pageDescription,
    });
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: 'index,follow',
    });
    upsertMeta('meta[name="googlebot"]', {
      name: 'googlebot',
      content: 'index,follow',
    });

    upsertLink('link[rel="icon"][href="/favicon.ico"]', { rel: 'icon', href: '/favicon.ico' });
    upsertLink('link[rel="icon"][type="image/svg+xml"]', {
      rel: 'icon',
      type: 'image/svg+xml',
      href: '/app/favicon.svg',
    });
    upsertLink('link[rel="icon"][type="image/png"][sizes="32x32"]', {
      rel: 'icon',
      type: 'image/png',
      sizes: '32x32',
      href: '/favicon-32x32.png',
    });
    upsertLink('link[rel="icon"][type="image/png"][sizes="48x48"]', {
      rel: 'icon',
      type: 'image/png',
      sizes: '48x48',
      href: '/favicon-48x48.png',
    });
    upsertLink('link[rel="apple-touch-icon"]', {
      rel: 'apple-touch-icon',
      href: '/apple-touch-icon.png',
    });

    upsertLink('link[rel="canonical"]', { rel: 'canonical', href: url });

    upsertMeta('meta[itemprop="name"]', { itemprop: 'name', content: pageTitle });
    upsertMeta('meta[itemprop="description"]', {
      itemprop: 'description',
      content: pageDescription,
    });
    upsertMeta('meta[itemprop="image"]', { itemprop: 'image', content: MetaImage });

    upsertMeta('meta[property="og:url"]', { property: 'og:url', content: url });
    upsertMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    upsertMeta('meta[property="og:title"]', { property: 'og:title', content: pageTitle });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: pageDescription,
    });
    upsertMeta('meta[property="og:image"]', { property: 'og:image', content: MetaImage });
    upsertMeta('meta[property="og:image:secure_url"]', {
      property: 'og:image:secure_url',
      content: String(MetaImage || '').startsWith('https://') ? MetaImage : '',
    });
    upsertMeta('meta[property="og:image:type"]', {
      property: 'og:image:type',
      content: imageMimeType(MetaImage),
    });

    upsertMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: pageTitle });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: pageDescription,
    });
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: MetaImage });
  }, [pageTitle, pageDescription, MetaImage, url]);

  return null;
};

export default Seo;