import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import ResponsiveImage from '@/components/ResponsiveImage';
import Arrow from '@/components/Arrow';
import SpecialProjectStats from './SpecialProjectStats';
import { normalizeBranchName, readBranches, readSummaryReports } from '../janashakthi-banks/reportData';
import spDevi from '@/data/images/sp_devi.jpg';
import spChildrenSoc from '@/data/images/sp_children_soc.jpg';
import spSenior from '@/data/images/sp_senior.jpg';
import spGardening from '@/data/images/sp_gardning.jpg';
import womenAgainstDrugs from '@/data/images/addict.jpg';
import spWomenRights from '@/data/images/sp_women_rights.jpg';
import spNgo from '@/data/images/sp_ngo.jpg';
import spDeviBojun from '@/data/images/sp_devi_bojun.jpg';

export const metadata = pageMetadata({
  title: 'Special Projects',
  description: "WDF's 11 community Special Projects in Sri Lanka, including the Devi Youth Programme, children's and senior citizens' societies, home gardens and Women Against Drugs.",
  path: '/special-project',
});
export const dynamic = 'force-dynamic';

const specialProjects = [
  {
    title: 'Devi Youth Programme',
    kicker: 'YOUTH EMPOWERMENT · AGES 18–35',
    description: 'The Devi Youth Programme helps young women and men build confidence, leadership and practical pathways for the future. WDF supports 133 Devi Societies across 99 Janashakthi Bank Societies.',
    details: ['Psychological counselling and youth health awareness', 'Leadership and responsible internet-use training', 'Drug-prevention programmes', 'Progress reviews every other month with Devi Society Presidents, Secretaries and Organizers; new activities are planned and introduced', 'Regular savings, business ventures and access to Devi loans', 'Guidance towards vocational training and opportunities to work with WDF'],
    image: spDevi,
    imageAlt: 'Young people take part in an evening Devi Youth Programme gathering',
  },
  {
    title: 'Children’s Societies',
    kicker: 'CHILD DEVELOPMENT · AGES 6–16',
    description: 'WDF has established 449 Children’s Societies through the Janashakthi Bank Society network. They help children develop their skills, talents, confidence and leadership while supporting their wellbeing and safety.',
    details: ['Savings habits and society activities', 'Speech, drawing and quiz competitions that recognise children’s talents', 'Drug-prevention awareness and special celebrations', 'Educational trips and libraries at Janashakthi Bank Societies', 'Activities help children build confidence and respond to abuse, exploitation and violence', 'The Happy Calendar encourages positive family support when drug use affects household wellbeing'],
    image: spChildrenSoc,
    imageAlt: 'Children draw and take part in a classroom activity',
  },
  {
    title: 'Senior Citizens’ Societies',
    kicker: 'CONNECTION ACROSS GENERATIONS',
    description: 'The Division has established 572 Senior Citizens’ Societies across Janashakthi Bank Societies. These groups help reduce social isolation and give older people opportunities to connect and take part in community life.',
    details: ['Strengthen friendship and social connection', 'Create opportunities to participate in community activities', 'Recognise older people’s contributions, knowledge and experience'],
    image: spSenior,
    imageAlt: 'Older community members gathered at a society meeting',
  },
  {
    title: 'Sustainable Home Gardens',
    kicker: 'HOUSEHOLD FOOD AND RESILIENCE',
    description: 'WDF guides households in developing home gardens that provide a variety of food for their own use and support household food needs.',
    details: ['Compost pits for organic fertilizer', 'Vegetable and fruit cultivation', 'Fresh milk production', 'Leafy vegetables and greens'],
    image: spGardening,
    imageAlt: 'A woman harvesting vegetables in a home garden',
  },
  {
    title: 'Women Against Drugs',
    kicker: 'COMMUNITY-LED PREVENTION',
    description: 'WDF trains community mobilization officers attached to Janashakthi Bank Societies as drug-prevention trainers. They lead awareness programmes in villages and schools.',
    details: ['907 families surveyed; 735 introduced to savings methods and 674 encouraged to save', '37 social and festive events held without alcohol', '490 shops reached with awareness; 290 stopped selling cigarettes', '36 media responses and programmes in 12 schools', '260 people stopped or reduced cigarette, alcohol or drug use'],
    context: 'The source document reports that non-communicable diseases account for 83% of community deaths. It also cites an estimate of 50–55 deaths a day from cigarette smoking, or about 20,000 a year.',
    image: womenAgainstDrugs,
    imageAlt: 'Women march with signs during a community awareness campaign',
  },
  {
    title: 'Women’s and Children’s Rights',
    kicker: 'AWARENESS, VOICE AND PROTECTION',
    description: 'Community awareness programmes help women and families understand women’s and children’s rights and strengthen protection and participation.',
    details: ['Build confidence, leadership and understanding of rights', 'Raise awareness of gender-based violence, including technology-facilitated violence', 'Promote the protection of women and children', 'Encourage women’s active participation in community activities'],
    image: spWomenRights,
    imageAlt: 'Women march with a banner during a rights awareness campaign',
  },
  {
    title: 'Special Days and Events',
    kicker: 'CELEBRATING TOGETHER',
    description: 'Janashakthi Bank Societies organise activities and celebrations throughout the year to bring people together and mark important occasions.',
    details: ['International Women’s Day', 'Sinhala and Tamil New Year', 'Religious festivals and celebrations', 'International Day Against Drug Abuse', 'World No Tobacco Day'],
    image: '/images/wdf-img-7.jpeg',
    imageAlt: 'Women performing at a community celebration',
  },
  {
    title: 'Support Services and Livelihoods',
    kicker: 'SKILLS FOR HOME-BASED INCOME',
    description: 'Through community mobilization and Women’s Societies, WDF trains women who are not currently engaged in income-generating activities to start small businesses from home. Advisory and counselling programmes provide further support.',
    details: ['Mushroom cultivation', 'Traditional sweets and confectionery making', 'Poultry farming and handicraft production', 'Cultivation of pepper, gotukola, betel, passion fruit, butterfly pea and aloe vera'],
    image: '/images/wdf-img-26.jpeg',
    imageAlt: 'Community members learning a practical handicraft skill together',
  },
  {
    title: 'Vocational Training for Young People',
    kicker: 'PRACTICAL SKILLS AND FUTURE CHOICES',
    description: 'Through Devi Youth Societies, WDF guides young women and men towards suitable vocational training to develop their practical skills, knowledge and abilities.',
    details: ['Build work-related skills', 'Explore employment and self-employment opportunities', 'Connect training with savings, entrepreneurship and youth development', 'Support economic independence and community participation'],
    image: '/images/wdf-img-12.jpeg',
    imageAlt: 'Women developing sewing skills in a vocational training setting',
  },
  {
    title: 'Projects with NGO Partners',
    kicker: 'COLLABORATION FOR COMMUNITY CHANGE',
    description: 'WDF works with local and international non-governmental organisations on projects that strengthen women’s leadership, rights and recognition of unpaid care work.',
    details: ['Women’s Voice and Leadership Sri Lanka (New Approach), supported by The Asia Foundation', 'Train ten trainers to reach communities with women’s rights awareness', 'Strengthen women’s leadership through community-based collective organising and values-based approaches', 'Work with Women and Media Collective through awareness sessions and educational programmes on unpaid care work', 'Raise awareness of technology-facilitated gender-based violence'],
    image: spNgo,
    imageAlt: 'WDF and NGO representatives meet for an anti-trafficking project',
  },
  {
    title: 'Devi Hela Bojunhala',
    kicker: 'TRADITIONAL FOOD · LOCAL OPPORTUNITY',
    description: 'WDF manages the Devi Hela Bojunhala to promote traditional Sri Lankan food and local food production while creating income-generating opportunities.',
    details: ['Encourage traditional cooking practices', 'Promote locally grown food', 'Support women in food preparation and small-scale food production', 'Create opportunities connected to women’s entrepreneurship'],
    image: spDeviBojun,
    imageAlt: 'Women prepare food together at the Devi Hela Bojunhala',
  },
];

export default async function SpecialProjectPage() {
  const [branchDirectory, monthlyReports] = await Promise.all([readBranches(), readSummaryReports()]);
  const regions = new Map(branchDirectory.map(({ name, district, division }) => [normalizeBranchName(name), { district, division }]));
  const reports = monthlyReports.map((report) => ({
    ...report,
    branches: report.branches.map((branch) => ({ ...branch, ...regions.get(normalizeBranchName(branch.name)) })),
  }));
  return (
    <PageShell
      label="WHAT WE DO / SPECIAL PROJECTS"
      image={{ src: '/images/wdf-img-2.jpeg', alt: 'Children gathered at a community activity' }}
      title={<>Practical support for <em>stronger communities.</em></>}
    >
      <section className="special-intro">
        <div>
          <div className="section-label">A SOCIAL DEVELOPMENT DIVISION</div>
          <h2>Responding to needs across <em>every generation.</em></h2>
        </div>
        <div>
          <p className="large-copy">The Women’s Development Federation focuses on poverty alleviation and women’s empowerment, with social development as another important part of its work.</p>
          <p>Janashakthi Bank Societies are the Federation’s economic arm. The Special Projects Division leads social development through specialised community programmes.</p>
        </div>
      </section>

      <SpecialProjectStats reports={reports} />

      <div className="special-project-list">
        {specialProjects.map((project, index) => (
          <section className={`special-project-feature${index % 2 ? ' is-reversed' : ''}`} key={project.title}>
            <div className="special-project-copy">
              <div className="section-label">{String(index + 1).padStart(2, '0')} / {project.kicker}</div>
              <h2>{project.title}</h2>
              <p>{project.description}</p>
              {'context' in project && <p className="special-project-context">{project.context}</p>}
              <ul>{project.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </div>
            <div className="special-project-image"><ResponsiveImage src={project.image} alt={project.imageAlt} /></div>
          </section>
        ))}
      </div>

      <section className="special-division-context">
        <div className="section-label">HOW THE DIVISION’S WORK CONNECTS</div>
        <h2>Social development, rooted in <em>community networks.</em></h2>
        <p>The document describes Janashakthi Bank Societies as WDF’s economic arm and the Special Projects Division as its social development arm. The programmes connect society groups, community mobilization officers and Women’s Societies with support for wellbeing, rights, skills and livelihoods.</p>
        <p>Across the 11 activities, the Division combines regular community participation with practical support: children’s libraries and learning events, youth savings and vocational guidance, home food production, awareness and protection activities, and opportunities for women to build home-based income.</p>
        <small>Programme descriptions and reported figures on this page are based on the supplied Special Projects Division English translation.</small>
      </section>

      <section className="special-contact"><div><div className="section-label light">CONNECTED COMMUNITY WORK</div><h2>Explore WDF’s wider <em>development programmes.</em></h2><p>Learn about community groups and services connected with Special Projects.</p></div><div><Link className="text-link" href="/social-mobilisation">Social Mobilisation <Arrow /></Link><Link className="text-link" href="/janashakthi-banks">Janashakthi Banks <Arrow /></Link></div></section>
    </PageShell>
  );
}
