import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import PageShell from '@/components/PageShell';
import Arrow from '@/components/Arrow';

export const metadata = pageMetadata({
  title: 'About Us',
  description: "Learn about the Women's Development Federation in Hambantota, Sri Lanka: its history, vision, mission, values and organizational structure supporting women and families.",
  path: '/about',
});

const employeeDepartments = [
  { name: "Managing Director's Office", total: 1, roles: [["Managing Director / Director", 1]] },
  { name: 'Operations Management', total: 1, roles: [['Management Staff', 1]] },
  { name: 'Planning Section', total: 1, roles: [['Planning Staff', 1]] },
  { name: 'Human Resources & Institutional Affairs', total: 6, roles: [['Management Staff', 1], ['Support / Administrative Staff', 5]] },
  { name: 'Finance Department', total: 9, roles: [['Management Staff', 2], ['Coordinator / Staff', 2], ['Support Staff', 1], ['Officers', 4]] },
  { name: 'Bank Development Department', total: 5, roles: [['Management Staff', 1], ['Deputy Manager', 1], ['Coordinators', 2], ['Assistant', 1]] },
  { name: 'Livelihood Development Department', total: 34, roles: [['Management Staff', 1], ['Coordinators', 2], ['Officer / Support Staff', 1], ['Field Staff', 30]] },
  { name: 'Insurance Department', total: 3, roles: [['Management Staff', 1], ['Coordinator', 1], ['Officer', 1]] },
  { name: 'Special Projects Department', total: 2, roles: [['Management Staff', 1], ['Coordinator', 1]] },
  { name: 'Media Department', total: 1, roles: [['Media Staff', 1]] },
  { name: 'Entrepreneurship Department', total: 2, roles: [['Management Staff', 1], ['Assistant', 1]] },
  { name: 'Welfare / Human Resource Centre', total: 11, roles: [['Management Staff', 1], ['Coordinator', 1], ['Officer', 1], ['Support Staff', 8]] },
  { name: 'Operations & Evaluation', total: 1, roles: [['Management Staff', 1]] },
  { name: 'Audit Department', total: 35, roles: [['Management Staff', 1], ['Deputy Manager', 1], ['Coordinators', 1], ['Assistants', 2], ['Field / Other Staff', 30]] },
  { name: 'Investigation Department', total: 10, roles: [['Management Staff', 1], ['Coordinator', 1], ['Investigation Staff', 8]] },
] as const;

export default function AboutPage() {
  return (
    <PageShell
      label="ABOUT US"
      image={{ src: '/images/5.jpg', alt: 'WDF community members presenting flowers to a woman at an outdoor gathering' }}
      title={<>A women-led institution built around <em>community.</em></>}
    >
      <section className="about-story" aria-labelledby="about-story-title">
        <div className="section-label">OUR STORY</div>
        <h2 id="about-story-title">The Beginning of the Women’s Development Federation</h2>

        <p>The Women’s Development Federation (WDF), also known as the Women’s Development Maha Sangamaya, was established in response to the social and economic challenges faced by women and disadvantaged families in Sri Lanka.</p>
        <p>During 1987 and 1988, Hambantota District experienced a period of severe unrest and violence. Government buildings, vehicles and public infrastructure were destroyed, while many young lives were lost. Many of those affected came from economically disadvantaged families, leaving mothers and families facing immense grief and hardship.</p>
        <p>This situation raised an important question: <strong>How could women be empowered to overcome these challenges and build a better future for their families?</strong></p>

        <h3>Recognising the Need for Change</h3>
        <p>In 1988, the government introduced the Janasaviya programme as a national initiative to address poverty. A social and economic assessment conducted through the programme revealed serious challenges among disadvantaged families, including poor access to education, safe drinking water and proper sanitation, as well as increasing debt caused by healthcare expenses.</p>
        <p>Discussions with Janasaviya support teams highlighted the need to organise women into strong community-based groups to address these issues collectively.</p>
        <p>It was against this background that the idea of establishing a dedicated organisation for women emerged.</p>

        <h3>Establishment of the Federation</h3>
        <p>The Women’s Development Federation was formally established as a non-governmental organisation on <strong>29 December 1989</strong>, at a special general meeting attended by the chairwomen of 124 women's societies from the Hambantota and Sooriyawewa Divisional Secretariat divisions.</p>
        <p>At this historic meeting, the Federation's constitution was approved, an Executive Committee was appointed to oversee administration and management, and a Board of Advisors was established to provide guidance and direction.</p>
        <p><strong>Mr. W. G. Mithrarathna</strong>, the founder of the Women’s Development Federation and the Janashakthi Bank Societies, served as the first Honorary Chairman of the Board of Advisors.</p>

        <h3>A Small Beginning with a Greater Vision</h3>
        <p>In its early days, the Federation worked alongside the Janasaviya programme in Hambantota District. With the guidance and encouragement of Mr. Susil Siriwardena, the Janasaviya Commissioner, the women's initiative gradually gained strength and direction.</p>
        <p>The Federation's vision was to empower economically and socially disadvantaged women and help families overcome poverty. Its initial efforts focused on forming women's societies at village level, enabling women to identify common challenges and work together towards solutions, particularly in improving family health and living conditions.</p>
        <p>Despite having very limited financial resources, experience and facilities, the Federation continued its work through commitment and voluntary support. Two young women came forward to assist with its activities. Without a permanent office, the organisation initially operated from a small room in a building belonging to a Buddhist association near the Kachcheri in Hambantota.</p>
        <p>From these humble beginnings, the Women’s Development Federation began building a movement rooted in women's leadership, community participation and collective empowerment.</p>
        <p className="about-story-closing"><strong>Our story is one of determination, unity and the belief that empowered women can transform families and communities.</strong></p>
      </section>

      <div className="content-grid">
        <div><h3>Vision</h3><h4>To become the leading women’s organization in South Asia by delivering microfinance and social development services to empower economically and socially disadvantaged families.</h4></div>
        <div><h3>Mission</h3><h4>To provide financial and non-financial services across economic, social, spiritual, environmental and cultural fields through participation and an integrated development process.</h4></div>
      </div>

      <section className="values" aria-labelledby="values-title">
        <header className="values-heading"><div className="section-label light">OUR VALUES</div><h2 id="values-title">Principles that <em>guide our work.</em></h2></header>
        <div className="values-grid">{['Human dignity & social justice', 'Compassion', 'Transparency', 'Community-centeredness', 'Community ownership'].map((value, index) => <article key={value}><span>0{index + 1}</span><b>{value}</b></article>)}</div>
      </section>
      <section className="employee-hierarchy" aria-labelledby="employee-hierarchy-title">
        <div className="section-label">WOMEN’S DEVELOPMENT FEDERATION</div>
        <div className="employee-hierarchy-heading">
          <div><h2 id="employee-hierarchy-title">Organizational <em>Structure</em></h2><p>Head Office departments and their reported staff roles.</p></div>
        </div>
 
        <div className="employee-tree-scroll">
          <div className="employee-tree">
            <article className="employee-tree-root"><span>HEAD OFFICE</span><strong>122</strong><small>STAFF</small></article>
            <div className="employee-tree-branches">
              {employeeDepartments.map((department, index) => (
                <div className="employee-tree-row" key={department.name}>
                  <article className="employee-department"><span>{String(index + 1).padStart(2, '0')}</span><h3>{department.name}</h3><b>{department.total} staff</b></article>
                  <ul className="employee-roles" aria-label={`${department.name} roles`}>
                    {department.roles.map(([role, count]) => <li key={role}><span>{role}</span><b>{count}</b></li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="staff-summary">
          <h3>Number of Staff</h3>
          <table>
            <thead><tr><th scope="col">Bank</th><th scope="col">No. of staff</th></tr></thead>
            <tbody>
              <tr className="staff-summary-detail"><td>Managers</td><td>110</td></tr>
              <tr className="staff-summary-detail"><td>Assistant Managers</td><td>98</td></tr>
              <tr className="staff-summary-detail"><td>Assistant Social Mobilisation Managers</td><td>166</td></tr>
              <tr className="staff-summary-subtotal"><th scope="row">Total Bank Staff</th><td>374</td></tr>
              <tr><td>Head Office</td><td>122</td></tr>
              <tr className="staff-summary-total"><th scope="row">Total Staff</th><td>496</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <Link className="text-link centre" href="/janashakthi-banks">Explore the Janashakthi network <Arrow /></Link>
    </PageShell>
  );
}
