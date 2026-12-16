import { pageMetadata } from '@/lib/seo';
import PageShell from '@/components/PageShell';
export const metadata = pageMetadata({
  title: 'Contact Us',
  description: "Contact the Women's Development Federation at Viharamaha Devi Mandiraya, Old Tangalle Road, Hambantota, Sri Lanka. Call 047-2220499 or 047-2221022, or email hwdf94@yahoo.com.",
  path: '/contact',
});
export default function ContactPage(){return <PageShell label="CONTACT US" image={{src:"/images/wdf-img-1.jpeg",alt:"Women meeting together in a community setting in Sri Lanka"}} title={<>Let’s stay <em>connected.</em></>}><div className="contact-grid"><div><h3>Women’s Development Federation</h3><p>Viharamaha Devi Mandiraya,<br/>Old Tangalle Road,<br/>Hambantota, Sri Lanka</p><p><b>047-2220499</b><br/><b>047-2221022</b><br/>hwdf94@yahoo.com</p></div><div><p>For enquiries, please contact the Federation directly by phone or email.</p><a className="btn dark" href="mailto:hwdf94@yahoo.com">Email WDF ↗</a></div></div></PageShell>}
