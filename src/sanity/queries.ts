import { defineQuery } from 'next-sanity';

const FIELDS = `_id, title, "slug": slug.current, excerpt, publishedAt, _updatedAt, category, author, mainImage { asset, alt }`;

export const NEWS_LIST_QUERY = defineQuery(`*[_type == "newsArticle" && defined(slug.current)] | order(coalesce(publishedAt, _createdAt) desc) { ${FIELDS} }`);
export const NEWS_ARTICLE_QUERY = defineQuery(`*[_type == "newsArticle" && slug.current == $slug][0] { ${FIELDS}, body }`);
