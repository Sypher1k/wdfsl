import type { MetadataRoute } from 'next';
import { getNewsArticles } from '@/lib/news';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = 'https://wdfsl.org';
  const routes = ['', 'about', 'what-we-do', 'entrepreneurship', 'social-mobilisation', 'special-project', 'janashakthi-banks', 'micro-insurance', 'impact', 'projects', 'financials', 'publications', 'news-media', 'gallery', 'contact'];
  const pages: MetadataRoute.Sitemap = routes.map((path) => ({ url: `${base}/${path}`, lastModified: new Date() }));
  pages.push(...(await getNewsArticles()).map((article) => ({ url: `${base}/news-media/${article.slug}`, lastModified: article.publishedAt ? new Date(article.publishedAt) : new Date() })));
  return pages;
}
