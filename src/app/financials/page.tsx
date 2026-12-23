import { notFound } from 'next/navigation';
import { pageMetadata } from '@/lib/seo';
import PageShell from '@/components/PageShell'; import Arrow from '@/components/Arrow'; import {reports} from '@/lib/site';
export const metadata = pageMetadata({
  title: 'Financials & Annual Reports',
  description: 'WDF financial highlights, including total assets, liabilities and net worth, with annual reports from 2022 to 2025 to read or download.',
  path: '/financials',
});
// Hidden for now: /financials returns 404. To restore it, set this to false, re-add the footer
// link in src/components/Footer.tsx and the 'financials' entry in src/app/sitemap.ts.
const FINANCIALS_PAGE_HIDDEN = true;

export default function FinancialsPage(){if(FINANCIALS_PAGE_HIDDEN)notFound();return <PageShell label="FINANCIALS" image={{src:"/images/wdf-img-19.jpeg",alt:"Community members taking part in an organizational meeting"}} title={<>Transparency you can <em>read.</em></>}><div className="finance-grid"><div className="finance-card"><small>2024</small><strong>LKR 3,896M</strong><span>Total assets</span></div><div className="finance-card"><small>2024</small><strong>LKR 2,117M</strong><span>Total liabilities</span></div><div className="finance-card"><small>2024</small><strong>LKR 1,780M</strong><span>Net worth</span></div></div><div className="report-list">{reports.map(y=><div key={y}><div><span>ANNUAL REPORT</span><h3>{y}</h3></div><a href={`/reports/annual-report-${y}.pdf`} target="_blank" rel="noreferrer">View report <Arrow/></a></div>)}</div></PageShell>}
