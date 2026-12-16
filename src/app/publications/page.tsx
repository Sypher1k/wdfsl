import { pageMetadata } from '@/lib/seo';
import PageShell from '@/components/PageShell';
import Arrow from '@/components/Arrow';
import { reports } from '@/lib/site';

export const metadata = pageMetadata({
  title: 'Publications & Newsletters',
  description: "Read or download Women's Development Federation annual reports (2022 to 2025) and editions of the Devi e-newsletter.",
  path: '/publications',
});

export default function PublicationsPage() {
  const annualReports = [...reports].sort((a, b) => b - a);
  const newsletters = [
    { title: 'October 2026', file: 'Devi_2026_Ocober' },
    { title: 'October 2025', file: 'Devi_2025_October' },
    { title: 'June 2025', file: 'Devi_2025_June' },
    { title: 'April 2025', file: 'Devi_2025_April' },
  ];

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
      <section className="newsletter-library" aria-labelledby="newsletter-heading">
        <div className="newsletter-library-heading">
          <div>
            <div className="section-label">E-NEWSLETTER</div>
            <h2 id="newsletter-heading">DEVI newsletters</h2>
          </div>
          <p>Stories, updates and community news from WDF.</p>
        </div>
        <div className="newsletter-grid">
          {newsletters.map(({ title, file }) => (
            <a
              className="newsletter-card"
              key={file}
              href={`/e-newsletter/${file}.pdf`}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open the ${title} DEVI newsletter in a new tab`}
            >
              <span className="newsletter-thumbnail-wrap">
                <img className="newsletter-thumbnail" src={`/e-newsletter/${file}.jpg`} alt={`${title} DEVI newsletter cover`} loading="lazy" />
              </span>
              <span className="newsletter-card-title">DEVI · {title}</span>
              <span className="newsletter-card-action">Open newsletter <Arrow /></span>
            </a>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
