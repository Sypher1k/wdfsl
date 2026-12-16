import { pageMetadata } from '@/lib/seo';
import PageShell from '@/components/PageShell'; import Link from 'next/link'; import Arrow from '@/components/Arrow'; import {programs} from '@/lib/site';
export const metadata = pageMetadata({
  title: 'What We Do',
  description: "WDF programmes in Sri Lanka: Janashakthi Banks, women's empowerment, social development, micro insurance, special projects, youth, children, senior citizens and entrepreneurship.",
  path: '/what-we-do',
});
function programHref(number:string,title:string){if(title==='Janashakthi Banks')return '/janashakthi-banks';if(title==='Entrepreneurship')return '/entrepreneurship';if(['02','03','04'].includes(number))return '/social-mobilisation';if(['05','06','07','08'].includes(number))return '/special-project';if(number==='10')return '/viharamahadevi-hrd-centre';return '/special-project'}
export default function WhatWeDoPage(){return <PageShell label="WHAT WE DO" image={{src:"/images/wdf-img-1.jpeg",alt:"Women meeting together in a community setting in Sri Lanka"}} title={<>Economic opportunity meets <em>social development.</em></>}><div className="program-detail-grid">{programs.map(([n,t,d])=><article key={t}><span>{n}</span><h3>{t}</h3><p>{d}</p><Link className="text-link" href={programHref(n,t)}>Explore <Arrow/></Link></article>)}</div></PageShell>}
