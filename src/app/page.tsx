import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import ResponsiveImage from '@/components/ResponsiveImage';
import SouthernCoverageMap from '@/components/SouthernCoverageMap';
import Arrow from '@/components/Arrow';
import { locations, programs } from '@/lib/site';
import { getNewsArticles } from '@/lib/news';
import { urlForImage } from '@/sanity/image';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/seo';
import { readSummaryReports } from './janashakthi-banks/reportData';
import homeHeroSmall from '@/data/images/home_hero_small.jpg';
import homeJanashakthiBank from '@/data/images/home_janashakthi_bank.jpg';
import spDevi from '@/data/images/sp_devi.jpg';
import spChildrenSoc from '@/data/images/sp_children_soc.jpg';
import spSenior from '@/data/images/sp_senior.jpg';
import spGardening from '@/data/images/sp_gardning.jpg';
import womenAgainstDrugs from '@/data/images/addict.jpg';
import entrepreneurshipHome from '@/data/images/enter_home.jpg';

const amount = new Intl.NumberFormat('en-LK', { maximumFractionDigits: 0 });
const percentage = new Intl.NumberFormat('en-LK', { maximumFractionDigits: 2 });
const programLinks: Record<string, string> = {
 '01': '/janashakthi-banks',
 '02': '/social-mobilisation',
 '03': '/social-mobilisation',
 '04': '/social-mobilisation',
 '05': '/special-project',
 '06': '/special-project',
 '07': '/special-project',
 '08': '/special-project',
 '09': '/entrepreneurship',
 '10': '/viharamahadevi-hrd-centre',
};

const featuredSpecialProjects = [
 { image: spDevi, alt: 'Young people take part in an evening Devi Youth Programme gathering', title: 'Devi Youth Programme', text: 'Young people build confidence, leadership, savings habits and pathways to training and work.' },
 { image: spChildrenSoc, alt: 'Children draw and take part in a classroom activity', title: 'Children’s Societies', text: 'Societies support children’s skills, wellbeing, creativity, confidence and leadership.' },
 { image: spSenior, alt: 'Older community members gathered at a society meeting', title: 'Senior Citizens’ Societies', text: 'Community groups help older people build connections and take part in community life.' },
 { image: spGardening, alt: 'A woman harvesting vegetables in a home garden', title: 'Sustainable Home Gardens', text: 'Households receive guidance to grow vegetables, fruit and other food for their families.' },
 { image: womenAgainstDrugs, alt: 'Women march with signs during a community awareness campaign', title: 'Women Against Drugs', text: 'Trained community officers lead drug-prevention awareness activities in villages and schools.' },
];

// Home page title and description, written around the site's main search terms. The title is
// absolute so the layout's "%s | Women's Development Federation" template is not appended twice.
const homeTitle = "Women's Development Federation | Women Empowerment Sri Lanka";
const homeDescription = "Women's Development Federation (WDF), Hambantota, empowers women in Sri Lanka through Janashakthi Bank savings and loans, micro insurance and entrepreneurship.";

export const metadata: Metadata = {
 title: { absolute: homeTitle },
 description: homeDescription,
 alternates: { canonical: `${SITE_URL}/` },
 openGraph: { title: homeTitle, description: homeDescription, url: `${SITE_URL}/`, siteName: SITE_NAME, type: 'website', locale: 'en_LK', images: [DEFAULT_OG_IMAGE] },
 twitter: { card: 'summary_large_image', title: homeTitle, description: homeDescription, images: [DEFAULT_OG_IMAGE.url] },
};

export const revalidate = 86_400;

export default async function HomePage() {
 const [reports, newsArticles] = await Promise.all([readSummaryReports(), getNewsArticles()]);
 const latestNews = newsArticles.slice(0, 5);
 const latestReport = reports[0];
 const latestReportMonth = latestReport?.reportMonth.toLowerCase().replace(/^\w/, (letter) => letter.toUpperCase());
 const latestYear = Number(latestReport?.reportMonth.split(' ').pop());
 const ytdReports = reports.filter((report) => Number(report.reportMonth.split(' ').pop()) === latestYear);
 const sumReported = (values: (number | null)[]) => {
  const available = values.filter((value): value is number => value !== null);
  return available.length ? available.reduce((total, value) => total + value, 0) : null;
 };
 const latestMonthlyProfit = latestReport ? sumReported(latestReport.branches.map((branch) => branch.monthlyProfit)) : null;
 const ytdProfit = latestReport ? sumReported(latestReport.branches.map((branch) => branch.yearToDateProfit)) : null;
 const ytdLending = sumReported(ytdReports.map((report) => report.loans.monthlyLoanDisbursement));
 const formatAmount = (value: number | null) => value === null ? '—' : amount.format(value);
 const stats = [
  [formatAmount(latestMonthlyProfit), 'Monthly Profit · ' + (latestReportMonth ?? 'latest month'), 'Reported monthly profit across all societies'],
  [formatAmount(ytdProfit), 'Total Profit YTD', 'Year to date through ' + (latestReportMonth ?? 'latest report')],
  [formatAmount(latestReport?.loans.monthlyLoanDisbursement ?? null), 'Monthly Lending · ' + (latestReportMonth ?? 'latest month'), 'Reported loan disbursements for the month'],
  [formatAmount(ytdLending), 'Total Lending YTD', 'Cumulative reported monthly loan disbursements this year'],
  [formatAmount(latestReport?.loans.outstandingLoanAmount ?? null), 'Outstanding Loan Amount (Total)', 'Total reported outstanding loans · ' + (latestReportMonth ?? 'latest month')],
  [formatAmount(latestReport?.loans.numberOfBorrowers ?? null), 'No. of Borrowers', 'Reported borrowers across all societies · ' + (latestReportMonth ?? 'latest month')],
  [formatAmount(latestReport?.savings.totalSavingsAmount ?? null), 'Savings (Total)', 'Total reported savings · ' + (latestReportMonth ?? 'latest month')],
  [latestReport?.loans.parPercentage === null || latestReport?.loans.parPercentage === undefined ? '—' : percentage.format(latestReport.loans.parPercentage) + '%', 'PAR · ' + (latestReportMonth ?? 'latest month'), 'Portfolio at risk across reported outstanding loans'],
  ['109', 'Janashakthi Bank Societies', 'A community network supporting women and families'],
 ];
 return <main>
  <section className="hero"><div className="hero-copy"><h1 className="eyebrow">Women’s Development Federation – Empowering Women in Sri Lanka</h1><p className="hero-title">Women.<br/><i>Families.</i><br/><span>Communities.</span></p><p className="hero-lead">A people-centred organization working across economic and social development to strengthen women, families and communities.</p><div className="actions"><Link className="btn dark" href="/what-we-do">Explore our work <Arrow/></Link></div></div><div className="hero-visual"><div className="photo photo-main"><ResponsiveImage src="/images/home_hero_main.webp?v=2" alt="Women gathered together at a community event in Sri Lanka"/></div><div className="photo photo-small"><ResponsiveImage src={homeHeroSmall} alt="Women prepare food together during an indoor community activity"/></div><div className="seal"><Image src="/images/hwdf_logo.png" alt="Women’s Development Federation logo" width={170} height={168} priority /></div></div></section>
  <section className="intro section"><div className="section-label">01 / WHO WE ARE</div><div className="intro-grid"><h2>Development that begins <em>with people.</em></h2><div><p className="large-copy">WDF brings financial and non-financial services together across economic, social, spiritual, environmental and cultural fields to empower women and their families.</p><Link className="text-link" href="/about">Our story &amp; values <Arrow/></Link></div></div></section>
  <section className="stats-band"><div className="section-label light">02 / BANK PERFORMANCE</div><div className="stats-grid bank-stats-grid">{stats.map(([n,t,d])=><div className="stat" key={t}><strong>{n}</strong><b>{t}</b><small>{d}</small></div>)}</div><Link className="btn light-btn" href="/janashakthi-banks#profitability">See More Analytics <Arrow/></Link></section>
  <section className="locations section"><div className="section-label">03 / GEOGRAPHICAL AREAS</div><div className="split-head"><h2>Rooted in the <em>South.</em></h2><p>Explore the Divisional Secretariat divisions within WDF’s southern districts.</p></div><SouthernCoverageMap/><div className="location-grid">{locations.map(([name,count,detail])=><div className="location" key={name}><div className="location-num">{count}</div><h3>{name}</h3><p>{detail}</p></div>)}</div></section>
  <section className="programs section"><div className="section-label">04 / WHAT WE DO</div><div className="split-head"><h2>More than <em>financial services.</em></h2><p>WDF’s work connects economic opportunity with social development, community participation and human development.</p></div><div className="program-grid">{programs.map(([n,t,d])=><Link className="program" key={t} href={programLinks[n] ?? '/what-we-do'}><span>{n}</span><h3>{t}</h3><p>{d}</p><Arrow/></Link>)}</div></section>
  <section className="bank-feature"><div className="bank-image"><ResponsiveImage src={homeJanashakthiBank} alt="Women participating in a Janashakthi Bank Society meeting"/></div><div className="bank-copy"><div className="section-label light">05 / JANASHAKTHI BANKS</div><h2>Community finance, <em>built from within.</em></h2><p>The Janashakthi Bank Society model brings women together around savings, credit, participation and income generation.</p><div className="bank-points"><span>SAVINGS</span><span>LOANS</span><span>OWNERSHIP</span><span>COMMUNITY</span></div><Link className="btn light-btn" href="/janashakthi-banks">Explore Janashakthi Banks <Arrow/></Link></div></section>
  <section className="editorial section"><div className="editorial-image"><ResponsiveImage src="/images/wdf-img-12.jpeg" alt="A woman developing sewing skills as part of a livelihood activity"/></div><div className="editorial-copy"><div className="section-label">06 / WOMEN’S EMPOWERMENT</div><h2>Creating pathways to <em>economic independence.</em></h2><p>Women are supported through savings, access to credit, entrepreneurship, vocational training, counselling and community organizations.</p><Link className="text-link" href="/social-mobilisation">Discover women’s empowerment <Arrow/></Link></div></section>
  <section className="projects-preview section"><div className="section-label">07 / SPECIAL PROJECTS</div><div className="split-head"><h2>Projects rooted in <em>community.</em></h2></div><div className="project-grid">{featuredSpecialProjects.map((project) => <article key={project.title}><div className="project-photo"><ResponsiveImage src={project.image} alt={project.alt}/></div><small>SPECIAL PROJECTS</small><h3>{project.title}</h3><p>{project.text}</p></article>)}<Link className="project-grid-more" href="/special-project"><span>See all projects</span><Arrow/></Link></div></section>
  <section className="bank-feature entrepreneurship-feature"><div className="bank-image"><ResponsiveImage src={entrepreneurshipHome} alt="Women attend a group learning session for an entrepreneurship programme"/></div><div className="bank-copy"><div className="section-label light">08 / ENTREPRENEURSHIP</div><h2>Turn an idea into <em>opportunity.</em></h2><p>WDF’s Entrepreneurship Development Division helps women start and grow businesses through practical guidance, business planning, training and access to markets and support.</p><Link className="btn light-btn" href="/entrepreneurship">Explore Entrepreneurship <Arrow/></Link></div></section>
  <section className="news-preview section"><div className="section-label">09 / NEWS &amp; MEDIA</div><div className="split-head"><h2>Updates from the <em>Federation.</em></h2><Link className="text-link" href="/news-media">Visit newsroom <Arrow/></Link></div><div className="home-news-grid">{latestNews.map((article) => { const image = article.mainImage?.asset ? urlForImage(article.mainImage).width(900).height(580).fit('crop').url() : null; return <article className="home-news-card" key={article._id}>{image && <Link href={`/news-media/${article.slug}`} className="home-news-image"><Image src={image} alt={article.mainImage?.alt || article.title} fill sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"/></Link>}<div className="home-news-body"><div className="home-news-meta"><span>{article.category || 'News'}</span>{article.publishedAt && <time dateTime={article.publishedAt}>{new Intl.DateTimeFormat('en-LK',{day:'2-digit',month:'long',year:'numeric'}).format(new Date(article.publishedAt))}</time>}</div><h3><Link href={`/news-media/${article.slug}`}>{article.title}</Link></h3>{article.excerpt && <p>{article.excerpt}</p>}<Link className="text-link" href={`/news-media/${article.slug}`}>Read article <Arrow/></Link></div></article>})}<Link className="home-news-more" href="/news-media"><span className="section-label">NEWS &amp; EVENTS</span><strong>See all news and events</strong><span className="home-news-more-arrow"><Arrow/></span></Link></div></section>
 </main>;
}
