'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  ['Entrepreneurship','/entrepreneurship'], ['Janashakthi Banks','/janashakthi-banks'],
  ['Micro Insurance','/micro-insurance'], ['Projects','/projects'],
  ['Social Mobilisation','/social-mobilisation'],
  ['Vihara Maha Devi Center','/viharamahadevi-hrd-centre'],
];
const aboutLinks = [['What We Do','/what-we-do'], ['Our Impact','/impact']];
const resourceLinks = [['Publications','/publications'], ['News & Media','/news-media'], ['Gallery','/gallery']];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 0);
    updateScrolled();
    window.addEventListener('scroll', updateScrolled, { passive: true });
    return () => window.removeEventListener('scroll', updateScrolled);
  }, []);

  return <header className={`nav ${scrolled ? 'scrolled' : ''} ${open ? 'open' : ''}`}>
    <div className="nav-inner">
      <Link className="brand" href="/" onClick={() => setOpen(false)}>
      <Image src="/images/hwdf_logo.png" alt="Women’s Development Federation" width={99} height={99} unoptimized priority />
      </Link>
      <nav aria-label="Primary navigation">
        <Link href="/" className={pathname === '/' ? 'active' : ''} onClick={() => { setOpen(false); setAboutOpen(false); }}>Home</Link>
        <div className={`nav-dropdown${aboutOpen ? ' is-open' : ''}`}>
          <div className="nav-about-top"><Link href="/about" className={pathname === '/about' ? 'active' : ''} onClick={() => { setOpen(false); setAboutOpen(false); }}>About Us</Link><button type="button" aria-label="Show About Us pages" aria-expanded={aboutOpen} onClick={() => setAboutOpen((value) => !value)}><svg aria-hidden="true" viewBox="0 0 16 16"><path d="m4 6 4 4 4-4" /></svg></button></div>
          <div className="nav-submenu">{aboutLinks.map(([label, href]) => <Link key={href} href={href} className={pathname === href || pathname.startsWith(`${href}/`) ? 'active' : ''} onClick={() => { setOpen(false); setAboutOpen(false); }}>{label}</Link>)}</div>
        </div>
        {links.slice(0, 4).map(([label, href]) => <Link key={href} href={href} className={pathname === href || pathname.startsWith(`${href}/`) ? 'active' : ''} onClick={() => { setOpen(false); setAboutOpen(false); setResourcesOpen(false); }}>{label}</Link>)}
        <div className={`nav-dropdown${resourcesOpen ? ' is-open' : ''}`}>
          <div className="nav-about-top"><span className={resourceLinks.some(([, href]) => pathname === href || pathname.startsWith(`${href}/`)) ? 'active' : ''}>Resources</span><button type="button" aria-label="Show Resources pages" aria-expanded={resourcesOpen} onClick={() => setResourcesOpen((value) => !value)}><svg aria-hidden="true" viewBox="0 0 16 16"><path d="m4 6 4 4 4-4" /></svg></button></div>
          <div className="nav-submenu">{resourceLinks.map(([label, href]) => <Link key={href} href={href} className={pathname === href || pathname.startsWith(`${href}/`) ? 'active' : ''} onClick={() => { setOpen(false); setAboutOpen(false); setResourcesOpen(false); }}>{label}</Link>)}</div>
        </div>
        {links.slice(4).map(([label, href]) => <Link key={href} href={href} className={pathname === href || pathname.startsWith(`${href}/`) ? 'active' : ''} onClick={() => { setOpen(false); setAboutOpen(false); setResourcesOpen(false); }}>{label}</Link>)}
      </nav>
      <div className="nav-right"><Link href="/contact" className="nav-contact">Contact</Link><button className="menu" aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>{open ? '×' : '☰'}</button></div>
    </div>
  </header>;
}
