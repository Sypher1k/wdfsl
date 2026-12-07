'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';

// Hides the site navbar and footer on the embedded Sanity Studio (/studio).
export default function SiteChrome({ header, footer, children }: { header: ReactNode; footer: ReactNode; children: ReactNode }) {
  const isStudio = usePathname()?.startsWith('/studio');
  if (isStudio) return <>{children}</>;
  return <>{header}<div>{children}</div>{footer}</>;
}
