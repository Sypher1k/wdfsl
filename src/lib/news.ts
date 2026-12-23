import type { PortableTextBlock } from 'next-sanity';
import { client } from '@/sanity/lib/client';
import { NEWS_ARTICLE_QUERY, NEWS_LIST_QUERY } from '@/sanity/queries';

export type NewsArticle = {
  _id: string;
  slug: string;
  title: string;
  excerpt?: string;
  publishedAt?: string;
  _updatedAt?: string;
  category?: string;
  author?: string;
  mainImage?: { asset?: { _ref: string }; alt?: string };
  body?: PortableTextBlock[];
};

// Re-fetch from Sanity at most once a minute so new articles appear without a redeploy.
const options = { next: { revalidate: 60 } };

export async function getNewsArticles(): Promise<NewsArticle[]> {
  if (!client) return [];
  return client.fetch(NEWS_LIST_QUERY, {}, options);
}

export async function getNewsArticle(slug: string): Promise<NewsArticle | null> {
  if (!client) return null;
  return client.fetch(NEWS_ARTICLE_QUERY, { slug }, options);
}
