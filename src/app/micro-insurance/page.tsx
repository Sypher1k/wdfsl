import type { Metadata } from 'next';
import Link from 'next/link';
import ResponsiveImage from '@/components/ResponsiveImage';
import Arrow from '@/components/Arrow';
import { readBranches, readInsuranceYtdData } from '../janashakthi-banks/reportData';
import InsuranceYtdSummary from './InsuranceYtdSummary';

export const metadata: Metadata = {
  title: 'Micro Insurance',
  description: 'Learn about WDF’s community-based approach to social security and how to enquire about available insurance services.',
};

export const dynamic = 'force-dynamic';

const faqs = [
  {
    question: 'What is micro insurance?',
    answer: 'Micro insurance refers to protection services designed with the needs of people on lower incomes in mind. The exact cover and terms depend on each policy. WDF can share current policy information when you enquire.',
  },
  {
    question: 'Who can enquire about WDF’s insurance services?',
    answer: 'Anyone interested in learning about available services can contact WDF or speak with their relevant Janashakthi Bank Society. Eligibility, if applicable, is determined by the terms of each policy.',
  },
  {
    question: 'What insurance policies are available?',
    answer: 'WDF offers Loan Insurance, Housing Loan Insurance, Divisarana Social Protection, Savings Relief Protection, Treasurer’s Insurance, Bank Insurance, Building Insurance and Health Insurance. Contact WDF to confirm current availability and terms.',
  },
  {
    question: 'How can I obtain policy information?',
    answer: 'Contact WDF directly or ask your relevant Janashakthi Bank Society to help you find information about currently available services. Ask for the policy terms before making a decision.',
  },
  {
    question: 'Where can I get assistance?',
    answer: 'Call WDF on 047-2220499 or 047-2221022, email hwdf94@yahoo.com, or use the Contact Us page to find the Federation’s address and enquiry details.',
  },
];

const schemes = [
  { name: 'Loan Insurance', audience: 'Janashakthi Bank Society members with self-employment, cultivation, housing, fishing, chena cultivation or consumer loans.', summary: 'Protection against specified events that can affect a borrower or a loan-funded project.', details: 'Cover includes death or permanent disability of the member or business operator, droughts and floods, robbery or theft of project assets, and project destruction by fire. For self-employment, cultivation and housing loans, contribution rates are 3% up to LKR 49,999, 2% from LKR 50,000 to LKR 99,999, and 1% above LKR 100,000. Fishing and chena cultivation loans have a 2% rate, and consumer loans have a 1.5% rate. Fishing-trip losses are not compensated, and chena losses from lack of rain or roaming animals are excluded. The Bank Society contributes 1% of the loan amount to WDF’s insurance fund, and compensation on a member’s behalf is paid to the Bank Society. Members may receive a 10% reward after five consecutive loan cycles without compensation. A society that receives no compensation during the year may allocate 10% to member welfare, subject to its board’s agreement. Confirm conditions and current rates with WDF.' },
  { name: 'Housing Loan Insurance', audience: 'Housing loan borrowers.', summary: 'One of eight insurance schemes.', details: 'Contact WDF for current coverage, contributions and eligibility.' },
  { name: 'Divisarana Social Protection', audience: 'A member’s family includes the mother, father and unmarried children.', summary: 'A community scheme that collects small member contributions, with support from village assistant coordinators.', details: 'Membership costs LKR 100, with contributions of LKR 50 monthly, LKR 275 for six months or LKR 550 yearly. Cover starts six months after the completed application and payment are submitted to the Bank Society. Hospitalisation support is LKR 200 per day after more than five days, for up to 10 days, with a LKR 3,000 maximum; this benefit is payable once per year. Other benefits include LKR 5,000 for a family death, and surgery benefits of LKR 25,000 for heart, brain and kidney surgeries; LKR 10,000 for cancer-related surgery and hysterectomy; and LKR 5,000 for kidney-stone removal and related kidney-cleaning procedures. A further heart-related surgery lists LKR 10,000 at a government hospital and LKR 25,000 at a private hospital. Only one listed surgery benefit is payable in a year. A 10% no-claim reward is available after five years. The hospital amounts do not align mathematically, and one surgery name is unclear. Confirm all details with WDF.' },
  { name: 'Savings Relief Protection', audience: 'Members who maintain savings with a Janashakthi Bank Society.', summary: 'Automatically available to qualifying savers, with no member contribution.', details: 'A minimum LKR 5,000 savings balance must be held for at least 90 days. Support is available in connection with the death of a member or specified relatives, and educational assistance for a child passing the Grade 5 Scholarship Examination or qualifying for university or a college of education. Benefits increase with savings. Confirm current eligibility and benefit amounts with WDF.' },
  { name: 'Treasurer’s Insurance', audience: 'Treasurers of women’s societies who collect and hold member funds before handover.', summary: 'Protection against financial loss while collected money is held or transported.', details: 'Cover includes theft from a residence, robbery while transporting funds, loss or damage from sudden fire, flooding or similar natural disasters, and loss caused by a terrorist act. The Bank Society contributes LKR 5 per month for each active treasurer, with a maximum insurance amount of LKR 25,000. Verify current amounts and conditions with WDF.' },
  { name: 'Bank Insurance', audience: 'Janashakthi Bank Societies.', summary: 'Cover for society money kept in safes and money transported to and from government banks.', details: 'The premium depends on the amount of money held by Bank Society staff, and annual payment is due to WDF before 31 January. No rate is specified. Contact WDF for current terms.' },
  { name: 'Building Insurance', audience: 'Janashakthi Bank Societies with completed buildings and equipment.', summary: 'Protection for Bank Society buildings and equipment.', details: 'Cover includes fire, hostile acts, riots, civil commotion, malicious acts, cyclones, floods, electrical faults, vehicle impact and explosions. The one-year premium is LKR 0.40 against value; the calculation unit is not specified. Confirm the amount and current terms with WDF.' },
  { name: 'Health Insurance', audience: 'Permanent female staff of Janashakthi Bank Societies, the Viharamaha Devi Human Resources Centre and WDF.', summary: 'A staff health scheme that pays medical examination costs.', details: 'The scheme is funded by contributions equal to 1% of annual profits from profitable Bank Societies and the named institutions, with a maximum of LKR 100,000 per employee. Confirm current eligibility and limits with WDF.' },
];

export default async function MicroInsurancePage() {
  const insuranceData = await readInsuranceYtdData();
  const insuranceByBranch = new Map(insuranceData.reports.map((report) => [report.branchName.toLowerCase(), report.metrics]));
  const insuranceBranches = (await readBranches()).map((branch) => ({
    name: branch.name,
    district: branch.district,
    division: branch.division,
    metrics: insuranceByBranch.get(branch.name.toLowerCase()) ?? [],
  }));

  return (
    <main className="page micro-insurance">
      <section className="micro-hero">
        <div className="micro-hero-copy">
          <div className="eyebrow">WOMEN’S DEVELOPMENT FEDERATION · HAMBANTOTA</div>
          <h1>Micro<br /><em>Insurance</em></h1>
          <p className="hero-lead">Protecting families. Strengthening communities. Building financial security.</p>
          <p>At the Women’s Development Federation, we believe that families should have access to support and protection when unexpected challenges arise. Through our community-based development network, we work to strengthen social security and improve the financial resilience of women and their families.</p>
          <div className="actions"><Link className="btn dark" href="/contact">Contact WDF <Arrow /></Link><a className="btn ghost" href="#policies">Explore insurance services</a></div>
          <div className="micro-hero-note"><span>COMMUNITY-LED</span><span>ROOTED IN SOCIAL DEVELOPMENT</span></div>
        </div>
        <div className="micro-hero-image"><ResponsiveImage src="/images/micro-insurance-main.jpg" alt="A WDF representative hands a document to a woman member at a Janashakthi Bank Society" /></div>
      </section>

      <InsuranceYtdSummary branches={insuranceBranches} reportMonth={insuranceData.reportMonth} />

      <section className="section micro-introduction">
        <div className="section-label">01 / WHY PROTECTION MATTERS</div>
        <div className="micro-intro-grid">
          <h2>Security that starts with <em>people.</em></h2>
          <div><p className="large-copy">An unexpected event can put pressure on a household’s finances and wellbeing. Accessible protection can help families understand their options and plan for difficult circumstances.</p><p>Poverty can keep low-income families from accessing conventional insurance, even when illness, accidents, death or natural disasters threaten their livelihoods and savings. WDF’s Social Protection Division develops schemes for people on lower incomes, with Janashakthi Bank Societies helping connect members with community-based support.</p><p>These aims connect financial inclusion with family stability: reducing sudden financial strain, helping protect savings and living standards, and supporting people who have limited access to conventional financial services.</p></div>
        </div>
        <div className="protection-ribbon" aria-label="How protection supports families"><span>Prepare for uncertainty</span><i>✳</i><span>Reduce household strain</span><i>✳</i><span>Build resilience together</span></div>
      </section>

      <section className="section micro-community-gallery" aria-label="Community members and Janashakthi Bank Society representatives">
        <div className="section-label">COMMUNITY SUPPORT IN PRACTICE</div>
        <div className="micro-community-gallery-grid">
          <figure><ResponsiveImage src="/images/micro-insurance-member-support.jpg" alt="A member receives a document from a society representative" /><figcaption>Support through local relationships</figcaption></figure>
          <figure><ResponsiveImage src="/images/micro-insurance-community.jpg" alt="Women gathered at a community meeting" /><figcaption>Connected through the community network</figcaption></figure>
          <figure><ResponsiveImage src="/images/micro-insurance-society.jpg" alt="A member and representative meet at a Janashakthi Bank Society" /><figcaption>Member services at a local society</figcaption></figure>
        </div>
      </section>

      <section className="section micro-policies" id="policies">
        <div className="section-label">02 / OUR INSURANCE POLICIES</div>
        <div className="micro-section-heading"><div><h2>Eight schemes.<br /><em>Community protection.</em></h2></div><p>These schemes include contribution rates, benefits and eligibility details. Open a scheme to learn more. Confirm current availability and full policy terms with WDF before relying on any figures.</p></div>
        <div className="micro-schemes">{schemes.map((scheme, index) => <details className="micro-scheme" key={scheme.name}><summary><span className="micro-scheme-number">0{index + 1}</span><span className="micro-scheme-title"><b>{scheme.name}</b><small>{scheme.summary}</small></span><span className="micro-scheme-toggle" aria-hidden="true">+</span></summary><div className="micro-scheme-content"><p><b>Described for</b>{scheme.audience}</p><p><b>Policy details</b>{scheme.details}</p><Link className="text-link" href="/contact">Ask WDF about current terms <Arrow /></Link></div></details>)}</div>
        <p className="policy-note">Policy details may change. Contact WDF to confirm current terms.</p>
      </section>

      <section className="micro-purpose">
        <div className="micro-purpose-image"><ResponsiveImage src="/images/micro-insurance-network.jpg" alt="Women members gathered at a Janashakthi Bank Society" /></div>
        <div className="micro-purpose-copy"><div className="section-label light">03 / SUPPORTING FAMILY RESILIENCE</div><h2>Protection is part of a <em>stronger safety net.</em></h2><p>Microinsurance offers affordable protection against unexpected risks, helping low-income households manage illness, accidents, death and natural disasters.</p><ul><li>Reduce the financial burden of sudden events</li><li>Help protect family income and savings</li><li>Support financial risk management</li><li>Connect underserved households with financial services</li></ul><p className="micro-qualification">Scheme benefits and eligibility depend on current official terms from WDF.</p></div>
      </section>

      <section className="section micro-network">
        <div className="section-label">04 / ACCESS THROUGH OUR COMMUNITY NETWORK</div>
        <div className="micro-network-grid"><div><h2>Local relationships.<br /><em>Shared progress.</em></h2><p className="large-copy">WDF works through a network connected to Janashakthi Bank Societies, women’s groups and members.</p></div><div><p>Village assistant coordinators support Divisarana contributions. Applications and payments for the scheme may be submitted through Janashakthi Bank Societies, which are part of WDF’s community-based approach.</p><p>For current information, contact WDF or your relevant Janashakthi Bank Society. Ask which schemes are currently offered and request the official policy terms, including eligibility, contributions, benefits, exclusions and any application steps.</p><Link className="text-link" href="/janashakthi-banks">Learn about Janashakthi Banks <Arrow /></Link></div></div>
      </section>

      <section className="section micro-document-notes">
        <div className="section-label">05 / BACKGROUND</div>
        <div className="micro-section-heading"><div><h2>Why the schemes <em>began.</em></h2></div><p>WDF’s social protection work responds to community finance needs and the risks faced by members.</p></div>
        <div className="micro-document-grid"><article><span>ORIGINS</span><h3>A response to real risks</h3><p>WDF was established in 1989. Early Janashakthi Bank Societies and women’s societies in Hambantota and Sooriyawewa faced challenges protecting savings and recovering loans in remote communities with limited resources.</p></article><article><span>OVERALL OBJECTIVE</span><h3>Affordable protection</h3><p>The overall objective is to provide low-income people with financial protection against unexpected risks at an affordable cost. Other aims include reducing sudden losses, helping protect family economic stability and living standards, and widening access to insurance and the financial system.</p></article></div>
        <p className="micro-qualification">Housing Loan Insurance has no separate coverage description. Divisarana hospitalisation figures do not align, one surgery name is unclear, and the calculation unit for the Building Insurance premium is unspecified. Contact WDF to confirm current terms.</p>
      </section>

      <section className="section micro-faq">
        <div className="micro-faq-heading"><div className="section-label">06 / FREQUENTLY ASKED QUESTIONS</div><h2>Questions, <em>answered.</em></h2><p>For policy-specific information, WDF is the best place to start.</p></div>
        <div className="micro-faq-list">{faqs.map(({ question, answer }) => <details key={question}><summary>{question}<span aria-hidden="true">+</span></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="micro-contact"><div><div className="section-label light">07 / TALK WITH WDF</div><h2>Find out how you and your family can access protection.</h2><p>Contact the Women’s Development Federation to learn more about its micro insurance services and available policies.</p></div><div className="micro-contact-actions"><Link className="btn light-btn" href="/contact">Contact WDF <Arrow /></Link><span>047-2220499<br />047-2221022<br />hwdf94@yahoo.com</span></div></section>
    </main>
  );
}
