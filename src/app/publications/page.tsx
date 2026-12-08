import PageShell from '@/components/PageShell';
import Arrow from '@/components/Arrow';
import { reports } from '@/lib/site';

export const metadata = { title: 'Publications' };

export default function PublicationsPage() {
  const annualReports = [...reports].sort((a, b) => b - a);

  return (
    <PageShell
      label="PUBLICATIONS"
      image={{ src: '/images/wdf-img-15.jpeg', alt: 'Women and community members reviewing materials at a meeting' }}
      title={<>Knowledge, reports and <em>resources.</em></>}
    >
      <div className="publication-intro content-grid">
        <div>
          <h3>Annual reports</h3>
          <p>WDF’s published annual reports provide a record of programmes, organizational activity and financial information across reporting years.</p>
        </div>
        <div>
          <h3>Organizational resources</h3>
          <p>The publication library can grow to include programme briefs, research, policy resources, training materials and other official WDF documents.</p>
        </div>
      </div>
      <div className="report-list annual-report-list" aria-label="Annual reports">
        {annualReports.map((year) => (
          <a
            className="annual-report-row"
            key={year}
            href={`/reports/annual-report-${year}.pdf`}
            target="_blank"
            rel="noreferrer"
            aria-label={`Read or download the ${year} annual report (opens in a new tab)`}
          >
            <span className="annual-report-details">
              <span className="annual-report-label">ANNUAL REPORT</span>
              <span className="annual-report-year">{year}</span>
            </span>
            <span className="annual-report-action">Read / download <Arrow /></span>
          </a>
        ))}
      </div>
      <div className="publication-note">
        <div className="section-label">PUBLICATION NOTE</div>
        <p>This section is intentionally structured as a publication library. New official WDF publications can be added here without changing the site architecture.</p>
      </div>
    </PageShell>
  );
}
