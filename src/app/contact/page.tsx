import Link from 'next/link';
import type { ReactNode } from 'react';
import { pageMetadata } from '@/lib/seo';
import PageShell from '@/components/PageShell';
import ContactIcon, { type ContactIconName } from '@/components/ContactIcon';

export const metadata = pageMetadata({
  title: 'Contact Us',
  description: "Contact the Women's Development Federation in Hambantota, Sri Lanka: call 047-2220499 or email wdfhambantota@gmail.com. Vihara Maha Devi Human Resource Development Centre: 047-2221286.",
  path: '/contact',
});

function ContactRow({ icon, label, children }: { icon: ContactIconName; label: string; children: ReactNode }) {
  return (
    <li>
      <span className="contact-icon" aria-hidden="true">
        <ContactIcon name={icon}/>
      </span>
      <div><small>{label}</small>{children}</div>
    </li>
  );
}

export default function ContactPage() {
  return (
    <PageShell label="CONTACT US" image={{ src: '/images/wdf-img-1.jpeg', alt: 'Women meeting together in a community setting in Sri Lanka' }} title={<>Let’s stay <em>connected.</em></>}>
      <div className="contact-cards">
        <article className="contact-card">
          <p className="contact-card-kicker">Head office</p>
          <h2>Women’s Development Federation</h2>
          <ul>
            <ContactRow icon="pin" label="Address"><address>Viharamaha Devi Mandiraya,<br/>Old Tangalle Road,<br/>Hambantota, Sri Lanka</address></ContactRow>
            <ContactRow icon="phone" label="Phone"><a href="tel:0472220499">047-2220499</a><a href="tel:0472221022">047-2221022</a></ContactRow>
            <ContactRow icon="mail" label="Email"><a href="mailto:wdfhambantota@gmail.com">wdfhambantota@gmail.com</a><a className="contact-secondary" href="mailto:hwdf94@yahoo.com">hwdf94@yahoo.com</a></ContactRow>
          </ul>
        </article>
        <article className="contact-card">
          <p className="contact-card-kicker">Training centre</p>
          <h2>Vihara Maha Devi Human Resource Development Centre</h2>
          <ul>
            <ContactRow icon="pin" label="Address"><address>100 Feet Road, Mirijjawila,<br/>Hambantota, Sri Lanka</address></ContactRow>
            <ContactRow icon="phone" label="Phone"><a href="tel:0472221286">047-2221286</a></ContactRow>
            <ContactRow icon="mail" label="Email"><a href="mailto:cviharamahadevi@yahoo.com">cviharamahadevi@yahoo.com</a></ContactRow>
            <ContactRow icon="facebook" label="Facebook"><span>Devi Rest</span></ContactRow>
          </ul>
          <Link className="btn dark" href="/viharamahadevi-hrd-centre">Visit the centre page ↗</Link>
        </article>
      </div>
    </PageShell>
  );
}
