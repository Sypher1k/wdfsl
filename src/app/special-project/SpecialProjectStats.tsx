'use client';

import { useState } from 'react';
import type { MembershipMetrics, MonthlyReport } from '../janashakthi-banks/ProfitabilityAnalytics';

type Metric = readonly [string, number | null];
type Group = { title: string; metrics: (membership: MembershipMetrics) => Metric[] };

const groups: Group[] = [
  { title: "Senior Citizens' Welfare", metrics: (m) => [["Senior Citizens' Society Count", m.seniorCitizensSocietyCount], ['Senior Citizen Member Count', m.seniorCitizenMemberCount]] },
  { title: "Children's Development", metrics: (m) => [["Children's Society Count", m.childrensSocietyCount], ["Children's Society Member Count", m.childrensSocietyMemberCount]] },
  { title: 'Home Gardening Initiatives', metrics: (m) => [['Model Home Garden Count', m.modelHomeGardenCount], ['Home Garden Demonstration Count', m.homeGardenDemonstrationCount]] },
  { title: 'Community Support & Social Engagement', metrics: (m) => [['Support Services Provided (Monthly)', m.supportServicesMonthly], ['Special Day Celebrations (Monthly)', m.specialDayCelebrationsMonthly], ['Creative Programmes (Monthly)', m.creativeProgrammesMonthly]] },
  { title: 'Devi Society Network', metrics: (m) => [['Devi Society Member Count', m.deviSocietyMemberCount], ['Devi Society Count', m.deviSocietyCount]] },
];

const count = new Intl.NumberFormat('en-LK', { maximumFractionDigits: 0 });

export default function SpecialProjectStats({ reports }: { reports: MonthlyReport[] }) {
  const [selectedFile, setSelectedFile] = useState(reports[0]?.sourceFile ?? '');
  const [district, setDistrict] = useState('all');
  const [division, setDivision] = useState('all');
  const [branchName, setBranchName] = useState('all');
  const report = reports.find(({ sourceFile }) => sourceFile === selectedFile) ?? reports[0];
  if (!report) return null;

  const districts = [...new Set(report.branches.map((branch) => branch.district).filter((value): value is string => Boolean(value)))].sort();
  const divisions = [...new Set(report.branches.filter((branch) => district === 'all' || branch.district === district).map((branch) => branch.division).filter((value): value is string => Boolean(value)))].sort();
  const filteredBranches = report.branches.filter((branch) => (district === 'all' || branch.district === district) && (division === 'all' || branch.division === division));
  const branch = filteredBranches.find(({ name }) => name === branchName);
  const membership = branch ? branch.membership : Object.fromEntries(Object.keys(report.membership).map((key) => {
    const values = filteredBranches.map(({ membership: item }) => item[key as keyof MembershipMetrics]).filter((value): value is number => value !== null);
    return [key, values.length ? values.reduce((sum, value) => sum + value, 0) : null];
  })) as MembershipMetrics;

  return <section className="special-project-analytics" aria-labelledby="special-project-analytics-title">
    <div className="special-project-analytics-heading">
      <div><div className="section-label">COMMUNITY DEVELOPMENT</div><h2 id="special-project-analytics-title">Community Development &amp; Social Welfare Programmes</h2><p>Explore reported programme figures by month, district, division and Janashakthi Bank Society.</p></div>
      <div className="profit-table-filters special-project-filters">
        <label className="profit-table-filter">Month<select value={report.sourceFile} onChange={(event) => { setSelectedFile(event.target.value); setBranchName('all'); }} aria-label="Filter community programme statistics by month">{reports.map((item) => <option key={item.sourceFile} value={item.sourceFile}>{item.reportMonth}</option>)}</select></label>
        <label className="profit-table-filter">District<select value={district} onChange={(event) => { setDistrict(event.target.value); setDivision('all'); setBranchName('all'); }}><option value="all">All Districts</option>{districts.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="profit-table-filter">Division<select value={division} onChange={(event) => { setDivision(event.target.value); setBranchName('all'); }}><option value="all">All Divisions</option>{divisions.map((item) => <option key={item}>{item}</option>)}</select></label>
        <label className="profit-table-filter">Branch<select value={branchName} onChange={(event) => setBranchName(event.target.value)}><option value="all">All Branches</option>{filteredBranches.map(({ name }) => <option key={name}>{name}</option>)}</select></label>
      </div>
    </div>
    <p className="community-report-period">Showing {report.reportMonth} figures for {branch ? branch.name : branchName === 'all' ? (division === 'all' ? district === 'all' ? 'all branches' : district : division) : branchName}.</p>
    <div className="community-welfare-grid">{groups.map((group) => <article className="community-welfare-card" key={group.title}>
      <h4>{group.title}</h4><div className="community-report-metrics">{group.metrics(membership).map(([label, value]) => <article className="community-report-metric" key={label}><span>{label}</span><strong>{value === null ? '—' : count.format(value)}</strong></article>)}</div>
    </article>)}</div>
  </section>;
}
