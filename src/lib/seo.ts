import type { Metadata } from 'next';

// Production origin used for canonical URLs, Open Graph, the sitemap and robots.txt.
// Must be the exact host the site is served from: wdfsl.org redirects to www.wdfsl.org, so the www
// form is canonical. A mismatch makes Google ignore the site name and show the bare domain instead.
// Override with NEXT_PUBLIC_SITE_URL (no trailing slash) if the site moves to another domain.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.wdfsl.org').replace(/\/$/, '');
export const SITE_NAME = "Women's Development Federation";
export const SITE_SHORT_NAME = 'WDF Hambantota';
export const DEFAULT_DESCRIPTION =
  "Women's Development Federation (WDF), Hambantota, Sri Lanka: Janashakthi Bank societies, savings and credit, micro insurance, entrepreneurship and social development for women, families and communities.";
export const DEFAULT_OG_IMAGE = { url: '/images/wdf-img-1.jpeg', width: 1600, height: 1200, alt: 'Women meeting together in a community setting in Sri Lanka' };

type PageSeo = {
  title: string;
  description: string;
  /** Route path beginning with "/", e.g. "/about". */
  path: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
  type?: 'website' | 'article';
  publishedTime?: string;
  authors?: string[];
};

/**
 * Full per-page metadata. Next.js replaces (does not merge) a parent's openGraph/twitter
 * objects, so every page builds them here to avoid inheriting the home page's values.
 */
export function pageMetadata({ title, description, path, image, type = 'website', publishedTime, authors }: PageSeo): Metadata {
  const images = [image ?? DEFAULT_OG_IMAGE];
  const ogTitle = `${title} | ${SITE_NAME}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: ogTitle,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_LK',
      type,
      images,
      ...(type === 'article' ? { publishedTime, authors } : {}),
    },
    twitter: { card: 'summary_large_image', title: ogTitle, description, images: images.map((img) => img.url) },
  };
}

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NGO',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: ['WDF', 'WDF Hambantota', "Hambantota Women's Development Federation"],
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/images/hwdf_logo.png`,
  image: `${SITE_URL}${DEFAULT_OG_IMAGE.url}`,
  description: DEFAULT_DESCRIPTION,
  email: 'wdfhambantota@gmail.com',
  telephone: ['+94472220499', '+94472221022'],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Viharamaha Devi Mandiraya, Old Tangalle Road',
    addressLocality: 'Hambantota',
    addressRegion: 'Southern Province',
    addressCountry: 'LK',
  },
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Hambantota District' },
    { '@type': 'AdministrativeArea', name: 'Monaragala District' },
    { '@type': 'AdministrativeArea', name: 'Ratnapura District' },
  ],
  knowsAbout: ['Microfinance', 'Community banking', 'Micro insurance', "Women's empowerment", 'Entrepreneurship development', 'Social mobilisation'],
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  name: SITE_NAME,
  alternateName: ['WDF', SITE_SHORT_NAME],
  url: `${SITE_URL}/`,
  inLanguage: 'en-LK',
  publisher: { '@id': `${SITE_URL}/#organization` },
};

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
    })),
  };
}
