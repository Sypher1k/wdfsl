'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import ContactForm from './ContactForm';
import ContactIcon from './ContactIcon';

// Hides the site navbar and footer on the embedded Sanity Studio (/studio).
export default function SiteChrome({ header, footer, children }: { header: ReactNode; footer: ReactNode; children: ReactNode }) {
  const isStudio = usePathname()?.startsWith('/studio');
  if (isStudio) return <>{children}</>;
  return <>{header}<div>{children}</div>
    <section className="site-contact" aria-labelledby="site-contact-title">
      <div className="site-contact-inner">
        <div className="site-contact-intro">
          <p className="site-contact-kicker">Get in touch</p>
          <h2 id="site-contact-title">Let’s talk about <em>what you need.</em></h2>
          <p className="site-contact-lead">Questions about membership, savings and loans, micro insurance or training at our centre? Send us a message and our team will get back to you.</p>
          <ul className="site-contact-quick">
            <li><span className="site-contact-chip"><ContactIcon name="phone"/></span><div><small>Call us</small><a href="tel:0472220499">047-2220499</a></div></li>
            <li><span className="site-contact-chip"><ContactIcon name="mail"/></span><div><small>Email us</small><a href="mailto:wdfhambantota@gmail.com">wdfhambantota@gmail.com</a></div></li>
            <li><span className="site-contact-chip"><ContactIcon name="pin"/></span><div><small>Visit us</small><span>Old Tangalle Road, Hambantota</span></div></li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
    {footer}</>;
}
