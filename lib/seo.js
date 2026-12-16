/**
 * Shared SEO helpers for JotaEDRA.
 *
 * Centralizes metadata, Open Graph, Twitter Card, and JSON-LD so every page
 * uses the same shape and bugs are fixed in one place.
 *
 * Usage:
 *   import { siteMetadata, jsonLdOrganization, jsonLdWebSite,
 *            jsonLdArticle, jsonLdBreadcrumb } from '../lib/seo';
 */

const SITE_URL = 'https://jotaedra.com';
const SITE_NAME = 'JotaEDRA';
const DEFAULT_DESCRIPTION =
  'JotaEDRA es un blog en español sobre tecnología, salud, vida sana, programación, inteligencia artificial y más. Escrito por Jorge Da Rocha.';
const DEFAULT_IMAGE = '/favicon.png';
const TWITTER_HANDLE = '@jotaedra';

/**
 * Build a normalized Next.js `metadata` object for any page.
 *
 * @param {object} opts
 * @param {string} opts.title - Page title (no site suffix needed; template adds it)
 * @param {string} [opts.description] - Meta description
 * @param {string} [opts.url] - Absolute canonical URL (defaults to SITE_URL + opts.path)
 * @param {string} [opts.path] - Path used to build the canonical URL when opts.url is omitted
 * @param {string} [opts.image] - Absolute or root-relative image URL for og:image/twitter:image
 * @param {string} [opts.type] - openGraph type ('website' | 'article' | 'profile')
 * @param {boolean} [opts.noIndex] - set robots noindex
 * @returns {import('next').Metadata}
 */
export function siteMetadata({
  title = SITE_NAME,
  description = DEFAULT_DESCRIPTION,
  url,
  path = '/',
  image = DEFAULT_IMAGE,
  type = 'website',
  noIndex = false,
  publishedTime,
  modifiedTime,
  authors,
  tags,
} = {}) {
  const canonicalUrl = url || `${SITE_URL}${path}`;
  const absoluteImage = image.startsWith('http')
    ? image
    : `${SITE_URL}${image}`;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: title,
      template: '%s | JotaEDRA',
    },
    description,
    alternates: { canonical: canonicalUrl },
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '16x16 32x32 48x48' },
        { url: '/favicon.png', type: 'image/png', sizes: '64x64' },
        { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
        { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
    },
    robots: {
      index: !noIndex,
      follow: true,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_NAME,
      locale: 'es_ES',
      type,
      ...(type === 'article'
        ? {
            publishedTime: publishedTime || undefined,
            modifiedTime: modifiedTime || publishedTime || undefined,
            authors: authors?.length ? authors : undefined,
            tags: tags?.length ? tags : undefined,
          }
        : {}),
      images: [
        {
          url: absoluteImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title,
      description,
      images: [absoluteImage],
    },
  };
}

/**
 * JSON-LD Organization (site-wide publisher).
 */
export function jsonLdOrganization() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/favicon.png`,
    email: 'admin@jotaedra.com',
    sameAs: [
      'https://x.com/jotaedra',
      'https://facebook.com/jotaedra',
      'https://instagram.com/jotaedra',
    ],
  };
}

/**
 * JSON-LD WebSite with search action.
 */
export function jsonLdWebSite() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: 'es-ES',
    publisher: jsonLdOrganization(),
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

/**
 * JSON-LD Article for post pages.
 *
 * @param {object} post - post data from lib/posts getPostData
 * @param {string} post.id - post slug
 * @param {string} post.title - post title
 * @param {string} [post.description] - post meta description
 * @param {string} [post.date] - ISO date string
 * @param {string} [post.featured_image] - root-relative image URL
 * @param {string[]} [post.tags] - post tags
 * @param {string} [post.author] - author name (defaults to organization)
 */
export function jsonLdArticle(post = {}) {
  const url = `${SITE_URL}/${post.id}`;
  const image = post.featured_image
    ? (post.featured_image.startsWith('http')
        ? post.featured_image
        : `${SITE_URL}${post.featured_image}`)
    : `${SITE_URL}/favicon.png`;

  const authorName = post.author || 'Jorge Da Rocha';

  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title || SITE_NAME,
    description: post.description || '',
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image,
    datePublished: post.date || null,
    dateModified: post.updated || post.modified || post.date || null,
    author: {
      '@type': 'Person',
      name: authorName,
      url: `${SITE_URL}/acerca-de`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/favicon.png`,
      },
    },
    inLanguage: 'es-ES',
    keywords: Array.isArray(post.tags) ? post.tags.join(', ') : '',
  };
}

/**
 * JSON-LD BreadcrumbList.
 *
 * @param {Array<{name: string, url: string}>} crumbs
 */
export function jsonLdBreadcrumb(crumbs = []) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.url.startsWith('http') ? crumb.url : `${SITE_URL}${crumb.url}`,
    })),
  };
}

/**
 * JSON-LD WebPage for static pages (tag pages, etc.).
 */
export function jsonLdWebPage({ name, url, description, inLanguage = 'es-ES' } = {}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: name || SITE_NAME,
    url: url || SITE_URL,
    description: description || DEFAULT_DESCRIPTION,
    inLanguage,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: SITE_URL,
    },
  };
}

/**
 * Read the real width/height of an optimized WebP image from the build-time
 * manifest so `width`/`height` attributes prevent CLS.
 * Falls back to 1200x630 when the image isn't in the manifest.
 */
export function getImageDimensions(src) {
  if (!src) return { width: 1200, height: 630 };
  try {
    // Resolved at build time by Next.js; the manifest lives next to posts.
    const manifest = require('../posts/images/manifest.json');
    const key = String(src).replace(/^\/posts\/images\//, '');
    const entry = manifest[key];
    if (entry && entry.baseWidth) {
      return {
        width: entry.baseWidth,
        height: Math.round(entry.baseWidth * 9 / 16),
      };
    }
  } catch {
    // manifest missing at build time — fall back silently
  }
  return { width: 1200, height: 630 };
}
