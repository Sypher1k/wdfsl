# WDF Hambantota — Next.js + Sanity

Production-oriented rebuild of the Women's Development Federation website.

## Architecture

- `src/app/` — real Next.js App Router routes. Each public page has its own `page.tsx`.
- `src/components/` — shared layout, navigation, footer and UI components.
- `src/lib/site.ts` — source-derived static site content.
- `src/lib/news.ts` — fetches News & Media articles from Sanity.
- `src/sanity/` — Sanity client, GROQ queries, image helper and the `newsArticle` schema.
- `sanity.config.ts` + `src/app/studio/` — Sanity Studio embedded at `/studio`.
- `src/app/news-media/page.tsx` — newsroom index.
- `src/app/news-media/[slug]/page.tsx` — individual article pages.
- `public/reports/` — supplied WDF annual reports.

## Development

1. `npm install`
2. Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SANITY_PROJECT_ID` (from https://www.sanity.io/manage).
3. In the Sanity project, add `http://localhost:3000` under API → CORS origins with **Allow credentials** ticked.
4. `npm run dev` — website at `http://localhost:3000`, Studio at `http://localhost:3000/studio`.

## Publishing news

In the Studio, create a **News Article**, fill in title, slug, date and body, then **Publish**. It appears on `/news-media` within about a minute, gets its own page at `/news-media/[slug]`, and is added to the sitemap.

## Vercel

Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in the Vercel project, and add the production domain to the Sanity project's CORS origins (Allow credentials ticked).

## Content policy

No current WDF news stories are seeded because no verified article content was supplied. The newsroom displays an empty publishing state until real articles are published in Sanity.
