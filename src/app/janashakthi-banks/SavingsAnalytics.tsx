'use client';

import { useEffect, useRef, useState } from 'react';
import type { MonthlyReport } from './ProfitabilityAnalytics';

const number = new Intl.NumberFormat('en-LK', { maximumFractionDigits: 0 });

function SavingsTrend({ values }: { values: { month: string; value: number | null }[] }) {
  const [showAllMonths, setShowAllMonths] = useState(false);
  const width = 720;
  const height = 280;
  const left = 100;
  const right = 30;
  const top = 18;
  const bottom = 66;
  const chartWidth = width - left - right;
  const chartHeight = height - top - bottom;
  const categoryCount = values.length;
  const edgePadding = Math.min(36, chartWidth / Math.max(2, categoryCount * 2));
  const usableChartWidth = Math.max(chartWidth - edgePadding * 2, 0);
  const x = (index: number) => left + edgePadding + (categoryCount <= 1 ? usableChartWidth / 2 : index * usableChartWidth / (categoryCount - 1));
  const barStep = categoryCount > 1 ? usableChartWidth / (categoryCount - 1) : chartWidth;
  const barWidth = Math.min(38, Math.max(8, barStep * .72));
  const available = values.filter((item): item is { month: string; value: number } => item.value !== null);
  const max = Math.max(0, ...available.map(({ value }) => value));
  const range = max || 1;
  const y = (value: number) => top + (max - value) / range * chartHeight;
  const format = (value: number) => number.format(value);
  const formatAxis = (value: number) => {
    if (Math.abs(value) >= 1_000_000_000) return `${Number((value / 1_000_000_000).toFixed(1))}B`;
    if (Math.abs(value) >= 1_000_000) return `${Number((value / 1_000_000).toFixed(1))}M`;
    if (Math.abs(value) >= 1_000) return `${Number((value / 1_000).toFixed(1))}K`;
    return format(value);
  };
  const chartMonth = (month: string) => {
    const [monthName, year] = month.toLowerCase().split(' ');
    const monthIndex = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'].indexOf(monthName ?? '');
    return monthIndex >= 0 && year ? new Intl.DateTimeFormat('en', { month: 'short' }).format(new Date(Number(year), monthIndex, 1)) + " '" + year.slice(-2) : month;
  };
  const ticks = [0, 1, 2, 3, 4].map((step) => max - step * range / 4);
  const tableValues = available.slice(-12).reverse();
  const visibleTableValues = showAllMonths ? tableValues : tableValues.slice(0, 5);
  const barPath = (index: number, value: number) => {
    const barX = x(index) - barWidth / 2;
    const barY = y(value);
    const base = top + chartHeight;
    const radius = Math.min(5, barWidth / 2, Math.max(base - barY, 1));
    return `M ${barX} ${base} L ${barX} ${barY + radius} Q ${barX} ${barY} ${barX + radius} ${barY} L ${barX + barWidth - radius} ${barY} Q ${barX + barWidth} ${barY} ${barX + barWidth} ${barY + radius} L ${barX + barWidth} ${base} Z`;
  };

  return <section className="monthly-profit-trend savings-trend" aria-labelledby="savings-trend-title">
    <div className="profitability-panel-heading"><div><h3 id="savings-trend-title">Monthly savings · last 12 months</h3><p>Total savings amount over time</p></div></div>
    {available.length ? <div className="monthly-trend-data has-values-table">
      <div className="monthly-profit-chart-wrap"><svg className="monthly-profit-chart" viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Bar graph of savings amount by month for the last 12 months">
        {ticks.map((tick, step) => { const tickY = top + step * chartHeight / 4; return <g key={step}><line x1={left} x2={width - right} y1={tickY} y2={tickY} className="monthly-profit-gridline"/><text x={left - 10} y={tickY + 4} textAnchor="end" className="monthly-profit-tick">{formatAxis(tick)}</text></g>; })}
        {values.map(({ month, value }, index) => value === null ? null : <g key={`${month}-${index}`}><path d={barPath(index, value)} className="monthly-profit-bar"><title>{`${month}: ${format(value)}`}</title></path></g>)}
        {values.map(({ month }, index) => <text key={`month-${month}-${index}`} x={x(index)} y={height - 38} textAnchor="middle" className="monthly-profit-month">{chartMonth(month)}</text>)}
        <text x={(left + width - right) / 2} y={height - 8} textAnchor="middle" className="monthly-profit-axis-title">Month</text>
        <text transform={`translate(19 ${height / 2}) rotate(-90)`} textAnchor="middle" className="monthly-profit-axis-title">Savings amount</text>
      </svg></div>
      <div className={`monthly-trend-table-column ${showAllMonths ? 'expanded' : ''}`}>
        <div className="monthly-trend-table-wrap savings-month-table-wrap"><table className="monthly-trend-table"><thead><tr><th scope="col">Month</th><th scope="col">Savings value</th></tr></thead><tbody>{visibleTableValues.map(({ month, value }) => <tr key={month}><td>{month}</td><td>{format(value)}</td></tr>)}</tbody></table></div>
        {tableValues.length > 5 && <button type="button" className="savings-month-table-toggle" aria-expanded={showAllMonths} onClick={() => setShowAllMonths((expanded) => !expanded)}>{showAllMonths ? 'Show latest 5 months' : `View all ${tableValues.length} months`}</button>}
      </div>
    </div> : <p className="profit-chart-empty">Monthly savings data is unavailable for this period.</p>}
  </section>;
}

export default function SavingsAnalytics({ reports, branchName }: { reports: MonthlyReport[]; branchName?: string }) {
  const [selectedFile, setSelectedFile] = useState(reports[0]?.sourceFile ?? '');
  const [selectedBranch, setSelectedBranch] = useState('all');
  const [selectedDistrict, setSelectedDistrict] = useState('all');
  const [selectedDivision, setSelectedDivision] = useState('all');
  const [branchQuery, setBranchQuery] = useState('');
  const [branchDropdownOpen, setBranchDropdownOpen] = useState(false);
  const branchDropdownRef = useRef<HTMLDivElement>(null);
  const report = reports.find((item) => item.sourceFile === selectedFile) ?? reports[0]!;
  const reportOrdinal = (reportMonth: string) => {
    const [monthName, year] = reportMonth.toLowerCase().split(' ');
    const month = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'].indexOf(monthName ?? '');
    return month >= 0 && year ? Number(year) * 12 + month : -1;
  };
  const trendReports = [...reports].sort((a, b) => reportOrdinal(a.reportMonth) - reportOrdinal(b.reportMonth)).slice(-12);
  const trendValues = trendReports.map((item) => {
    const branch = branchName ? item.branches.find((candidate) => candidate.name.toLowerCase() === branchName.toLowerCase()) : item.branches.find((candidate) => candidate.name === selectedBranch);
    const scoped = item.branches.filter((candidate) => (selectedDistrict === 'all' || candidate.district === selectedDistrict) && (selectedDivision === 'all' || candidate.division === selectedDivision));
    const value = branchName || selectedBranch !== 'all' ? branch?.savings.totalSavingsAmount ?? null : selectedDistrict === 'all' && selectedDivision === 'all' ? item.savings.totalSavingsAmount : scoped.reduce<number | null>((sum, candidate) => candidate.savings.totalSavingsAmount === null ? sum : (sum ?? 0) + candidate.savings.totalSavingsAmount, null);
    return { month: item.reportMonth, value };
  });
  const districts = [...new Set(report.branches.map((branch) => branch.district).filter((value): value is string => Boolean(value)))].sort();
  const divisions = [...new Set(report.branches.filter((branch) => selectedDistrict === 'all' || branch.district === selectedDistrict).map((branch) => branch.division).filter((value): value is string => Boolean(value)))].sort();
  const filteredBranches = report.branches.filter((branch) => (selectedDistrict === 'all' || branch.district === selectedDistrict) && (selectedDivision === 'all' || branch.division === selectedDivision));
  const selectedBranchData = report.branches.find((branch) => branch.name === selectedBranch);
  const metrics = selectedBranchData && selectedBranch !== 'all' ? selectedBranchData.savings : selectedDistrict === 'all' && selectedDivision === 'all' ? report.savings : { totalSavingsAmount: filteredBranches.reduce<number | null>((sum, b) => b.savings.totalSavingsAmount === null ? sum : (sum ?? 0) + b.savings.totalSavingsAmount, null), savingsMembers: filteredBranches.reduce<number | null>((sum, b) => b.savings.savingsMembers === null ? sum : (sum ?? 0) + b.savings.savingsMembers, null) };
  const visibleBranches = filteredBranches
    .filter((branch) => branch.name.toLowerCase().includes(branchQuery.trim().toLowerCase()))
    .sort((a, b) => a.name.localeCompare(b.name));

  useEffect(() => {
    const closeIfOutside = (event: MouseEvent) => {
      if (event.target instanceof Node && !branchDropdownRef.current?.contains(event.target)) setBranchDropdownOpen(false);
    };
    document.addEventListener('mousedown', closeIfOutside);
    return () => document.removeEventListener('mousedown', closeIfOutside);
  }, []);

  const selectBranch = (branchName: string) => {
    setSelectedBranch(branchName);
    setBranchQuery('');
    setBranchDropdownOpen(false);
  };

  return (
    <section className="savings-analytics" aria-labelledby="savings-analytics-title">
      <div className="savings-heading profitability-heading">
        <div className="profitability-title-block">
          <h2 id="savings-analytics-title">Savings</h2>
          <span className="profitability-period">{report.reportMonth}</span>
          <p className="profitability-description">Review savings balances and member participation across Janashakthi Bank Societies.</p>
        </div>
        <div className="profit-table-filters loan-filters">
          {!branchName && <><label className="profit-table-filter">District<select aria-label="Filter savings by district" value={selectedDistrict} onChange={(event) => { setSelectedDistrict(event.target.value); setSelectedDivision('all'); setSelectedBranch('all'); }}><option value="all">All Districts</option>{districts.map((district) => <option key={district}>{district}</option>)}</select></label><label className="profit-table-filter">Division<select aria-label="Filter savings by division" value={selectedDivision} onChange={(event) => { setSelectedDivision(event.target.value); setSelectedBranch('all'); }}><option value="all">All Divisions</option>{divisions.map((division) => <option key={division}>{division}</option>)}</select></label></>}
          <label className="profit-table-filter savings-month-filter">Month
            <select value={report.sourceFile} onChange={(event) => { setSelectedFile(event.target.value); setSelectedBranch('all'); setBranchQuery(''); setBranchDropdownOpen(false); }} aria-label="Filter savings metrics by month">
              {reports.map((item) => <option key={item.sourceFile} value={item.sourceFile}>{item.reportMonth}</option>)}
            </select>
          </label>
          {!branchName && <div className="loan-branch-filter profit-table-filter" ref={branchDropdownRef}>
            <span className="loan-filter-label">Branch</span>
            <button className="loan-branch-trigger" type="button" aria-haspopup="listbox" aria-expanded={branchDropdownOpen} aria-label={`Savings branch filter: ${selectedBranchData && selectedBranch !== 'all' ? selectedBranchData.name : 'All Branches'}`} onClick={() => { setBranchDropdownOpen((open) => !open); setBranchQuery(''); }}>
              <span>{selectedBranchData && selectedBranch !== 'all' ? selectedBranchData.name : 'All Branches'}</span><span aria-hidden="true">⌄</span>
            </button>
            {branchDropdownOpen && <div className="loan-branch-menu">
              <label className="loan-branch-menu-search"><span className="visually-hidden">Search branches</span><input autoFocus type="search" value={branchQuery} onChange={(event) => setBranchQuery(event.target.value)} placeholder="Type to filter branches" onKeyDown={(event) => {
                if (event.key === 'Escape') setBranchDropdownOpen(false);
                if (event.key === 'Enter') {
                  event.preventDefault();
                  selectBranch(branchQuery ? visibleBranches[0]?.name ?? 'all' : 'all');
                }
              }} /></label>
              <div className="loan-branch-options" role="listbox" aria-label="Available branches">
                <button type="button" role="option" aria-selected={selectedBranch === 'all'} className={selectedBranch === 'all' ? 'selected' : ''} onClick={() => selectBranch('all')}>All Branches</button>
                {visibleBranches.map((branch) => <button type="button" role="option" aria-selected={selectedBranch === branch.name} className={selectedBranch === branch.name ? 'selected' : ''} key={branch.name} onClick={() => selectBranch(branch.name)}>{branch.name}</button>)}
                {visibleBranches.length === 0 && <span className="loan-branch-empty">No branches match.</span>}
              </div>
            </div>}
          </div>}
        </div>
      </div>
      <p className="loan-selection">Showing savings statistics for <strong>{branchName ?? (selectedBranchData && selectedBranch !== 'all' ? selectedBranchData.name : 'All Branches')}</strong>.</p>
      <div className="savings-metrics">
        <article className="savings-metric"><span>Total Savings Amount</span><strong>{metrics.totalSavingsAmount === null ? 'Data unavailable' : number.format(metrics.totalSavingsAmount)}</strong></article>
        <article className="savings-metric"><span>Savings Members</span><strong>{metrics.savingsMembers === null ? 'Data unavailable' : number.format(metrics.savingsMembers)}</strong></article>
      </div>
      <SavingsTrend values={trendValues} />
      <p className="savings-source">Source: {report.sourceFile}. All-branch totals sum reported branch values; blank and dash entries are excluded rather than treated as zero. Currency is not specified in the source.</p>
    </section>
  );
}
