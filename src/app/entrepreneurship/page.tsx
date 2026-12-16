import { pageMetadata } from '@/lib/seo';
import PageShell from '@/components/PageShell';
import ResponsiveImage from '@/components/ResponsiveImage';

export const metadata = pageMetadata({
  title: 'Entrepreneurship Development Division',
  description: "WDF's Entrepreneurship Development Division helps women in Hambantota start and grow businesses with business advice, business plans, training and access to markets.",
  path: '/entrepreneurship',
});

const services = [
  'Business advice and guidance',
  'Business plan development',
  'Practical advice on product pricing and business management',
  'Training programmes, workshops and awareness sessions',
  'Specialised workshops to develop financial literacy, digital marketing, the use of modern technology and leadership skills',
  'Creating market opportunities for women entrepreneurs’ products and organising trade exhibitions',
  'Coordinating access to financial and legal support, including information on business registration and obtaining standards certification',
  'Awareness and social support to help women balance unpaid care responsibilities at home with their business activities',
];

const participants = [
  'Women with a business idea who are looking for guidance to get started',
  'Women who operate self-employment or home-based businesses',
  'Women entrepreneurs who want to take their businesses to the next level',
];

const progress = [
  ['Number of Janashakthi Bank members', '97,826', '679', '98,505'],
  ['Number of members engaged in business', '15,797', '438', '16,235'],
  ['Number of beneficiary training programmes conducted following training of trainers', '37', '8', '45'],
  ['Number of participants in beneficiary training programmes', '892', '284', '1,176'],
  ['Number of new entrepreneurs established after beneficiary training', '107', '52', '159'],
  ['Loan amount provided to new entrepreneurs (LKR)', '15,692,500.00', '5,965,000.00', '21,657,500.00'],
  ['Number of loans provided for businesses following beneficiary training', '175', '58', '233'],
  ['Loan amount provided for businesses following beneficiary training (LKR)', '18,712,000.00', '7,073,000.00', '25,785,000.00'],
  ['Number of technical training programmes conducted', '95', '39', '134'],
  ['Number of participants in technical training programmes', '1,776', '1,041', '2,817'],
  ['Number of new businesses started following technical training', '235', '70', '305'],
  ['Loan amount provided for new businesses started following technical training (LKR)', '2,910,000.00', '1,900,000.00', '4,810,000.00'],
  ['Number of businesses registered', '266', '62', '328'],
  ['Number of businesses with a business plan prepared', '70', '30', '100'],
  ['Number of beneficiaries maintaining daily income and expenditure records', '122', '58', '180'],
];

export default function EntrepreneurshipPage() {
  return (
    <PageShell
      label="WOMEN’S DEVELOPMENT FEDERATION / ENTREPRENEURSHIP"
      image={{ src: '/images/entrepreneurship-main-training.jpg', alt: 'A facilitator leads a business training session for women entrepreneurs' }}
      title={<>Turn your dream of becoming a successful woman entrepreneur into <em>reality!</em></>}
    >
      <section className="entre-intro">
        <div><div className="section-label">OUR MAIN OBJECTIVE</div><h2>Women’s potential, <em>economic opportunity.</em></h2></div>
        <p>The main objective of the Entrepreneurship Development Division is to economically empower women associated with the Women’s Development Federation and help bring their entrepreneurial potential to the forefront. We support women who wish to start a new business as well as entrepreneurs who want to develop and expand their existing small and medium-sized businesses. By providing the knowledge, guidance and resources they need, we aim to strengthen entrepreneurship, improve businesses, reduce poverty and help women and their families achieve a better quality of life.</p>
      </section>

      <section className="entre-gallery" aria-label="Entrepreneurship programme activities">
        <figure className="entre-gallery-main"><ResponsiveImage src="/images/entrepreneurship-training-discussion.jpg" alt="Women take part in a group discussion during a business training programme" /></figure>
        <figure><ResponsiveImage src="/images/entrepreneurship-practical-training.jpg" alt="A facilitator demonstrates a practical skill to women entrepreneurs" /></figure>
        <figure><ResponsiveImage src="/images/entrepreneurship-business-skills.jpg" alt="Women listen and share ideas during an entrepreneurship workshop" /></figure>
        <figure><ResponsiveImage src="/images/entrepreneurship-nursery.jpg" alt="Young plants growing in a nursery as an example of an income-generating activity" /></figure>
      </section>

      <section className="entre-services">
        <div className="entre-heading"><div><div className="section-label">PRACTICAL SUPPORT</div><h2>From first idea to <em>next steps.</em></h2></div><p>Guidance, skills and connections to help women build and grow sustainable businesses.</p></div>
        <div className="entre-service-grid">{services.map((service, index) => <article key={service}><span>0{index + 1}</span><p>{service}</p></article>)}</div>
      </section>

      <section className="entre-join">
        <div><div className="section-label light">WHO CAN JOIN US?</div><h2>There’s a place for <em>your next idea.</em></h2><p>Whether you are preparing to begin or ready to grow, the Division supports women at different stages of their business journey.</p></div>
        <ul>{participants.map((participant) => <li key={participant}>{participant}</li>)}</ul>
      </section>

      <section className="entre-progress">
        <div className="entre-heading"><div><div className="section-label">PROGRESS</div><h2>Entrepreneurship Development <em>Division.</em></h2></div><p>Progress as at 31 October 2026</p></div>
        <div className="entre-table-wrap"><table className="entre-table"><thead><tr><th scope="col">Indicator</th><th scope="col">Previous month position</th><th scope="col">Progress during the month</th><th scope="col">Current position</th></tr></thead><tbody>{progress.map(([indicator, previous, monthly, current], index) => <tr key={indicator}><th scope="row"><span>{String(index + 1).padStart(2, '0')}</span>{indicator}</th><td>{previous}</td><td>{monthly}</td><td>{current}</td></tr>)}</tbody></table></div>
      </section>
    </PageShell>
  );
}
