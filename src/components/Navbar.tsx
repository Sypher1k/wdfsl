'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  ['Home','/'], ['About Us','/about'], ['What We Do','/what-we-do'], ['Janashakthi Banks','/janashakthi-banks'],
  ['Micro Insurance','/micro-insurance'], ['Our Impact','/impact'], ['Projects','/projects'], ['Gallery','/gallery'], ['Publications','/publications'], ['News & Media','/news-media'],
  ['Viharamahadevi HRD Centre','/viharamahadevi-hrd-centre'],
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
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
        {links.map(([label, href]) => <Link key={href} href={href} className={pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)) ? 'active' : ''} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
      <div className="nav-right"><Link href="/contact" className="nav-contact">Contact</Link><button className="menu" aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>{open ? '×' : '☰'}</button></div>
    </div>
  </header>;
}
