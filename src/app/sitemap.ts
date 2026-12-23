import type { MetadataRoute } from 'next';
import { getNewsArticles } from '@/lib/news';
import { SITE_URL } from '@/lib/seo';
import { branchSlug, readBranchNames } from './janashakthi-banks/reportData';

const routes = ['', 'about', 'what-we-do', 'janashakthi-banks', 'social-mobilisation', 'micro-insurance', 'special-project', 'entrepreneurship', 'viharamahadevi-hrd-centre', 'publications', 'news-media', 'gallery', 'contact'];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, branchNames] = await Promise.all([getNewsArticles().catch(() => []), readBranchNames().catch(() => [])]);
  return [
    // No lastModified for static pages: a date that changes on every request tells crawlers nothing.
    ...routes.map((path) => ({ url: `${SITE_URL}/${path}` })),
    ...branchNames.map((name) => ({ url: `${SITE_URL}/janashakthi-banks/${branchSlug(name)}` })),
    ...articles.map((article) => ({ url: `${SITE_URL}/news-media/${article.slug}`, ...((article._updatedAt || article.publishedAt) ? { lastModified: new Date((article._updatedAt || article.publishedAt)!) } : {}) })),
  ];
}
