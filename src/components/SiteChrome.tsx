'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import ContactForm from './ContactForm';

// Hides the site navbar and footer on the embedded Sanity Studio (/studio).
export default function SiteChrome({ header, footer, children }: { header: ReactNode; footer: ReactNode; children: ReactNode }) {
  const isStudio = usePathname()?.startsWith('/studio');
  if (isStudio) return <>{children}</>;
  return <>{header}<div>{children}</div><section className="site-contact" aria-labelledby="site-contact-title"><div className="site-contact-inner"><div className="site-contact-heading"><p>GET IN TOUCH</p><h2 id="site-contact-title">Contact us</h2></div><ContactForm /></div></section>{footer}</>;
}
