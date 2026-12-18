import {
  getSortedPostsData,
  getAllTags,
  getTagSlug,
  getPostsByTag,
} from '../lib/posts';

const SITE_URL = 'https://jotaedra.com';

export default function sitemap() {
  const posts = getSortedPostsData();
  const tags = getAllTags();

  const now = new Date();

  return [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${SITE_URL}/acerca-de`,
      lastModified: new Date('2026-09-29'),
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/politica-de-privacidad`,
      lastModified: new Date('2026-09-18'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    // Public short URLs (/:slug) are canonical. Do NOT list /posts/:slug
    // to avoid duplicate-content confusion in Search Console.
    ...posts.map((post) => ({
      url: `${SITE_URL}/${post.id}`,
      lastModified: post.updated || post.date ? new Date(post.updated || post.date) : now,
      changeFrequency: 'weekly',
      priority: 0.8,
    })),
    // Only tag pages with 3+ posts are indexable (thin ones are noindex
    // in app/tags/[tag]/page.js), so only those belong in the sitemap.
    ...tags
      .filter((tag) => getPostsByTag(tag).length >= 3)
      .map((tag) => ({
        url: `${SITE_URL}/tags/${getTagSlug(tag)}`,
        lastModified: now,
        changeFrequency: 'monthly',
        priority: 0.3,
      })),
  ];
}
