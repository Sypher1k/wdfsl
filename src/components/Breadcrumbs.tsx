import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import { breadcrumbJsonLd } from '@/lib/seo';

export type Crumb = { name: string; path: string };

// Visible breadcrumb trail plus matching BreadcrumbList structured data, so the two never drift apart.
// Pass the trail after "Home"; the last item is the current page and is not linked.
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const trail = [{ name: 'Home', path: '/' }, ...items];
  return <>
    <JsonLd data={breadcrumbJsonLd(items)} />
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        {trail.map((item, index) => {
          const current = index === trail.length - 1;
          return <li key={item.path}>{current ? <span aria-current="page">{item.name}</span> : <Link href={item.path}>{item.name}</Link>}</li>;
        })}
      </ol>
    </nav>
  </>;
}
