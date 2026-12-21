import type { Metadata } from 'next';
import JsonLd from '@/components/JsonLd';
import { breadcrumbJsonLd, pageMetadata } from '@/lib/seo';
import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import ProfitabilityAnalytics from '../ProfitabilityAnalytics';
import LoansAnalytics from '../LoansAnalytics';
import SavingsAnalytics from '../SavingsAnalytics';
import MembershipAnalytics from '../MembershipAnalytics';
import MonthlyCommunityReports from '../MonthlyCommunityReports';
import { branchSlug, readBranches, readBranchNames, readInsuranceYtdData, readSummaryReports } from '../reportData';

export const dynamic = 'force-dynamic';

const branchHeroImages: Record<string, string> = {
  Angunakolapelessa: '/images/branches/Angunakolapelessa.jpeg',
  Buttala: '/images/branches/Buttala.jpeg',
  Debarawewa: '/images/branches/Debarawewa.jpeg',
  Debokkawa: '/images/branches/Debokkawa.jpeg',
  Gonnoruwa: '/images/branches/Gonnoruwa.jpeg',
  Hakuruwela: '/images/branches/Hakuruwela.jpeg',
  Kadurupokuna: '/images/branches/Kadurupokuna.jpeg',
  Kataragama: '/images/branches/Kataragama.jpeg',
  Kudagoda: '/images/branches/Kudagoda.jpeg',
  Kudawella: '/images/branches/Kudawella.jpeg',
  Middeniya: '/images/branches/Middeniya.jpeg',
  Mirijjawila: '/images/branches/Mirijjawila.jpeg',
  'Moraketi Ara': '/images/branches/Moraketi%20Ara.jpeg',
  Nakulugamuwa: '/images/branches/Nakulugamuwa.jpg',
  Nihiluwa: '/images/branches/Nihiluwa.jpeg',
  Randunuwatta: '/images/branches/Randunuwatta.jpg',
  Seenukkuwa: '/images/branches/Seenukkuwa.jpg',
  Senapura: '/images/branches/Senapura.jpg',
  Tanamalwila: '/images/branches/Tanamalwila.jpg',
  Uduvila: '/images/branches/Uduvila.jpg',
  Welandagoda: '/images/branches/Welandagoda.jpg',
};

export async function generateMetadata({ params }: { params: Promise<{ branch: string }> }): Promise<Metadata> {
  const [{ branch }, branchNames] = await Promise.all([params, readBranchNames()]);
  const name = branchNames.find((candidate) => branchSlug(candidate) === branch);
  if (!name) return { title: 'Janashakthi Bank Branch', robots: { index: false } };
  const image = branchHeroImages[name];
  return pageMetadata({
    title: `Janashakthi Bank ${name} Branch`,
    description: `Contact details, location, loans, savings and insurance performance for the ${name} branch of the Janashakthi Bank Societies run by the Women's Development Federation, Sri Lanka.`,
    path: `/janashakthi-banks/${branch}`,
    image: image ? { url: image, alt: `Janashakthi Bank ${name} branch` } : undefined,
  });
}

export default async function BankBranchPage({ params }: { params: Promise<{ branch: string }> }) {
  const { branch: branchParam } = await params;
  const branchContact = (await readBranches()).find((candidate) => branchSlug(candidate.name) === branchParam);
  if (!branchContact) notFound();
  const branchName = branchContact.name;
  const insuranceData = await readInsuranceYtdData();
  const insuranceSummary = insuranceData.reports.find((item) => item.branchName.toLowerCase() === branchName.toLowerCase())?.metrics ?? [];
  const insuranceGroups = (['Treasurers Insurance', 'Divisarana Insurance'] as const)
    .map((group) => ({ group, metrics: insuranceSummary.filter((metric) => metric.group === group) }))
    .filter(({ metrics }) => metrics.length > 0);
  const otherInsuranceMetrics = insuranceSummary.filter((metric) => metric.group === null);
  const amountFormat = new Intl.NumberFormat('en-LK', { maximumFractionDigits: 2 });
  const quantityFormat = new Intl.NumberFormat('en-LK', { maximumFractionDigits: 0 });

  const reports = (await readSummaryReports()).map((report) => {
    const branch = report.branches.find((item) => item.name.toLowerCase() === branchName.toLowerCase());
    return branch ? { ...report, branches: [branch], loans: branch.loans, savings: branch.savings, membership: branch.membership } : { ...report, branches: [], loans: { ...report.loans, outstandingLoanAmount: null, numberOfBorrowers: null, monthlyLoanDisbursement: null, monthlyBorrowerCount: null, atRiskLoanAmount: null, parPercentage: null, totalArrearsLoanAmount: null, numberOfArrearsBorrowers: null }, savings: { totalSavingsAmount: null, savingsMembers: null }, membership: Object.fromEntries(Object.keys(report.membership).map((key) => [key, null])) as typeof report.membership };
  });

  return <PageShell label="JANASHAKTHI BANKS · BRANCH" image={{ src: branchHeroImages[branchName] ?? '/images/wdf-img-4.jpeg', alt: branchHeroImages[branchName] ? `Janashakthi Bank ${branchName} branch` : 'Women gathered around records at a community banking meeting' }} title={<>Janashakthi Bank, <em>{branchName}</em></>}>
    <JsonLd data={breadcrumbJsonLd([{ name: 'Janashakthi Banks', path: '/janashakthi-banks' }, { name: `${branchName} Branch`, path: `/janashakthi-banks/${branchParam}` }])} />
    <p className="branch-back-link"><a href="/janashakthi-banks#explore-bank-branches">← All Janashakthi branches</a></p>
    <section className="branch-contact-layout" aria-label={`${branchName} branch contact details`}>
      <div className="branch-contact-details">
        <div className="section-label">BRANCH CONTACT</div>
        <h2>Visit or get in touch</h2>
        <dl>
          <div><dt>Branch phone</dt><dd><a href={`tel:+94${branchContact.phone.replace(/^0/, '')}`}>+94 {branchContact.phone.replace(/^0/, '')}</a></dd></div>
          <div><dt>Branch email</dt><dd><a href={`mailto:${branchContact.email}`}>{branchContact.email}</a></dd></div>
          <div><dt>Branch manager</dt><dd>{branchContact.manager}</dd></div>
          <div><dt>Branch address</dt><dd>{branchContact.address}</dd></div>
        </dl>
      </div>
      <div className="branch-contact-visuals">
        <img className="branch-board-sign" src={`/api/branch-board/${encodeURIComponent(branchName)}`} alt={`${branchName} branch sign`} loading="lazy" />
        <div className="branch-map">
          <iframe title={`Map to ${branchName} branch`} src={`https://maps.google.com/maps?q=${encodeURIComponent(`${branchContact.address}, Sri Lanka`)}&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </section>
    <div className="branch-selected-stats">
      <ProfitabilityAnalytics reports={reports} summaryOnly />
      <LoansAnalytics reports={reports} branchName={branchName} />
      <SavingsAnalytics reports={reports} branchName={branchName} />
    </div>
    <MonthlyCommunityReports reports={reports} />
    <section className="insurance-ytd" aria-labelledby="insurance-ytd-title">
      <div className="section-label">YEAR TO DATE</div>
      <h2 id="insurance-ytd-title">Insurance Summary</h2>
      {insuranceData.reportMonth && <p className="insurance-report-period">Figures reported through {insuranceData.reportMonth}</p>}
      {insuranceSummary.length ? <>
        <div className="insurance-ytd-groups">{insuranceGroups.map(({ group, metrics }) => <article className="insurance-ytd-group-card" key={group}>
          <h3>{group}</h3>
          <div className="insurance-ytd-group-metrics">{metrics.map(({ label, value, kind }) => <div className="insurance-ytd-group-metric" key={label}>
            <span>{label}</span>
            <strong>{value === null ? (kind === 'amount' ? 'LKR 0' : '0') : kind === 'amount' ? `LKR ${amountFormat.format(value)}` : quantityFormat.format(value)}</strong>
          </div>)}</div>
        </article>)}</div>
        {otherInsuranceMetrics.length > 0 && <div className="insurance-ytd-other-grid">{otherInsuranceMetrics.map(({ label, value, kind }) => <article className="insurance-ytd-card" key={label}>
          <span>{label}</span>
          <strong>{value === null ? (kind === 'amount' ? 'LKR 0' : '0') : kind === 'amount' ? `LKR ${amountFormat.format(value)}` : quantityFormat.format(value)}</strong>
        </article>)}</div>}
      </> : <p className="insurance-ytd-empty">No year to date insurance data is available for this branch.</p>}
    </section>

  </PageShell>;
}
