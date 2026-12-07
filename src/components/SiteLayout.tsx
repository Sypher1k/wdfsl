import type { ReactNode } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import SiteChrome from './SiteChrome';

export default function SiteLayout({ children }: { children: ReactNode }) {
  return <SiteChrome header={<Navbar />} footer={<Footer />}>{children}</SiteChrome>;
}
