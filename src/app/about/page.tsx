import Link from 'next/link';
import PageShell from '@/components/PageShell';
import Arrow from '@/components/Arrow';

export const metadata = {
  title: 'About Us',
  description: 'WDF history, vision, mission, values and organizational structure.',
};

const employeeDepartments = [
  { name: "Management Director's Office", total: 1, roles: [["Management Director / Director", 1]] },
  { name: 'Operations Management', total: 1, roles: [['Management Staff', 1]] },
  { name: 'Planning Section', total: 1, roles: [['Planning Staff', 1]] },
  { name: 'Human Resources & Institutional Affairs', total: 6, roles: [['Management Staff', 1], ['Support / Administrative Staff', 5]] },
  { name: 'Finance Department', total: 9, roles: [['Management Staff', 2], ['Coordinator / Staff', 2], ['Support Staff', 1], ['Officers', 4]] },
  { name: 'Bank Development Department', total: 5, roles: [['Management Staff', 1], ['Manager / Supervisor', 1], ['Coordinators', 2], ['Assistant', 1]] },
  { name: 'Livelihood Development Department', total: 34, roles: [['Management Staff', 1], ['Coordinators', 2], ['Officer / Support Staff', 1], ['Field Staff', 30]] },
  { name: 'Insurance Department', total: 3, roles: [['Management Staff', 1], ['Coordinator', 1], ['Officer', 1]] },
  { name: 'Special Projects Department', total: 2, roles: [['Management Staff', 1], ['Coordinator', 1]] },
  { name: 'Media Department', total: 1, roles: [['Media Staff', 1]] },
  { name: 'Entrepreneurship Department', total: 2, roles: [['Management Staff', 1], ['Assistant', 1]] },
  { name: 'Welfare / Human Resource Centre', total: 11, roles: [['Management Staff', 1], ['Coordinator', 1], ['Officer', 1], ['Support Staff', 8]] },
  { name: 'Operations & Evaluation', total: 1, roles: [['Management Staff', 1]] },
  { name: 'Audit Department', total: 35, roles: [['Management Staff', 1], ['Manager / Supervisor', 1], ['Coordinators', 1], ['Assistants', 2], ['Field / Other Staff', 30]] },
  { name: 'Investigation Department', total: 10, roles: [['Management Staff', 1], ['Coordinator', 1], ['Investigation Staff', 8]] },
] as const;

export default function AboutPage() {
  return (
    <PageShell
      label="ABOUT US"
      image={{ src: '/images/wdf-img-3.jpeg', alt: 'Older and younger women gathered at a WDF community meeting' }}
      title={<>A women-led institution built around <em>community.</em></>}
    >
      <div className="content-grid">
        <div><h3>Vision</h3><p>To become the leading women’s organization in South Asia by delivering microfinance and social development services to empower economically and socially disadvantaged families.</p></div>
        <div><h3>Mission</h3><p>To provide financial and non-financial services across economic, social, spiritual, environmental and cultural fields through participation and an integrated development process.</p></div>
      </div>

      <div className="values">
        <div className="section-label">OUR VALUES</div>
        {['Human dignity & social justice', 'Compassion', 'Transparency', 'Community-centeredness', 'Community ownership'].map((value, index) => <div key={value}><span>0{index + 1}</span><b>{value}</b></div>)}
      </div>

      <div className="structure">
        <div className="section-label">ORGANIZATIONAL STRUCTURE</div>
        <div className="org-main">WOMEN’S DEVELOPMENT FEDERATION</div>
        <div className="org-grid">{['President', 'Executive Committee', 'Advisory Board', 'Managing Director', 'Finance Division', 'Bank Development', 'Insurance & Mobilization', 'Special Projects', 'Audit', 'Investigation', 'Media', 'Human Development Centre'].map((unit) => <div key={unit}>{unit}</div>)}</div>
      </div>

      <section className="employee-hierarchy" aria-labelledby="employee-hierarchy-title">
        <div className="section-label">HEAD OFFICE STAFF</div>
        <div className="employee-hierarchy-heading">
          <div><h2 id="employee-hierarchy-title">A team of <em>122 staff.</em></h2><p>Head Office departments and their reported staff roles.</p></div>
          <span>15 departments</span>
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
      </section>

      <Link className="text-link" href="/janashakthi-banks">Explore the Janashakthi network <Arrow /></Link>
    </PageShell>
  );
}
