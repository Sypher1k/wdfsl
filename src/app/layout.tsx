import type { Metadata } from 'next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import SiteLayout from '@/components/SiteLayout';
import JsonLd from '@/components/JsonLd';
import { DEFAULT_DESCRIPTION, DEFAULT_OG_IMAGE, SITE_NAME, SITE_SHORT_NAME, SITE_URL, organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import './globals.css';

const homeTitle = `${SITE_NAME} | Hambantota, Sri Lanka`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: homeTitle, template: `%s | ${SITE_NAME}` },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_SHORT_NAME,
  keywords: ['Women’s Development Federation', 'WDF Hambantota', 'Janashakthi Bank', 'Janashakthi Banks', 'women empowerment Sri Lanka', 'microfinance Sri Lanka', 'community banking Hambantota', 'micro insurance Sri Lanka', 'women entrepreneurs Sri Lanka', 'Hambantota NGO'],
  icons: {
    icon: '/images/hwdf_logo.png',
    apple: '/images/hwdf_logo.png',
  },
  openGraph: { title: homeTitle, description: DEFAULT_DESCRIPTION, url: `${SITE_URL}/`, siteName: SITE_NAME, type: 'website', locale: 'en_LK', images: [DEFAULT_OG_IMAGE] },
  twitter: { card: 'summary_large_image', title: homeTitle, description: DEFAULT_DESCRIPTION, images: [DEFAULT_OG_IMAGE.url] },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><JsonLd data={organizationJsonLd}/><JsonLd data={websiteJsonLd}/><SiteLayout>{children}</SiteLayout><SpeedInsights/></body></html>;
}
