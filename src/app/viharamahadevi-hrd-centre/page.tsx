import { pageMetadata } from '@/lib/seo';
import Image from 'next/image';

export const metadata = pageMetadata({
  title: 'Vihara Maha Devi Human Resource Development Centre',
  description: 'Vihara Maha Devi Human Resource Development Centre, Mirijjawila, Hambantota: residential and one-day training, conferences, workshops, accommodation and catering near Hambantota Port.',
  path: '/viharamahadevi-hrd-centre',
});

const services = [
  'Residential training programmes', 'One-day training programmes', 'Corporate training programmes',
  'Conferences and workshops', 'Facilities for meetings and events', 'Food and catering services',
  'Accommodation facilities', 'Hospitality services',
];

const facilityGroups = [
  { title: 'Accommodation', items: ['Comfortable rooms', 'Clean bathrooms with hot and cold water', 'Short-term and long-term stays', 'A safe environment'] },
  { title: 'Food and catering', items: ['Nutritious and delicious meals', 'Local and international cuisine', 'Breakfast, lunch and dinner', 'Special menus for groups'] },
  { title: 'Lecture halls', items: ['Modern lecture halls', 'Sound systems and projectors', 'Conference and workshop facilities', 'Group meeting spaces'] },
  { title: 'Around the centre', items: ['Vehicle parking', 'Rest and relaxation areas', 'Gardens and open spaces', 'Accommodation for visitors and tourists'] },
];

const centreImages = [
  { src: '/images/vihara-hrd-centre/front-entrance.jpeg', alt: 'The main entrance and garden path at Vihara Maha Devi Human Resource Development Centre', caption: 'Welcome to the centre', className: 'hrd-gallery-feature' },
  { src: '/images/vihara-hrd-centre/lecture-hall.jpeg', alt: 'Seating and presentation space in the centre lecture hall', caption: 'Lecture hall', className: '' },
  { src: '/images/vihara-hrd-centre/accommodation.jpeg', alt: 'Twin room prepared for guests staying at the centre', caption: 'Guest accommodation', className: '' },
  { src: '/images/vihara-hrd-centre/garden-walkway.jpeg', alt: 'Garden walkway beside the centre buildings', caption: 'Centre grounds', className: '' },
  { src: '/images/vihara-hrd-centre/grounds.jpeg', alt: 'The centre building and landscaped grounds', caption: 'Learning and gathering spaces', className: '' },
  { src: '/images/vihara-hrd-centre/entrance.jpeg', alt: 'The centre entrance framed by trees and a garden path', caption: 'A quiet setting', className: '' },
  { src: '/images/vihara-hrd-centre/devi-rest.jpeg', alt: 'Devi Rest building at the centre', caption: 'Devi Rest', className: '' },
  { src: '/images/vihara-hrd-centre/swarnamali-building.jpeg', alt: 'Swarnamali building among the centre gardens', caption: 'Swarnamali Building', className: '' },
];

export default function ViharamahadeviCentrePage() {
  return <main className="hrd-page">
    <section className="hrd-hero">
      <div className="hrd-hero-inner">
        <p className="hrd-kicker">Women’s Development Federation · Mirijjawila, Hambantota</p>
        <h1>Space to learn.<br/><em>Room to grow.</em></h1>
        <p className="hrd-lead">A comfortable, safe and friendly place for training, conferences and residential programmes, with modern facilities, accommodation and meals together in one place.</p>
        <div className="hrd-actions"><a className="hrd-button" href="#services">Explore the centre <span>↓</span></a><a className="hrd-text-link" href="#contact">Make an enquiry <span>↗</span></a></div>
        <div className="hrd-hero-note"><span>Established 1999</span><i/> <span>Training · Stay · Gather</span></div>
      </div>
      <div className="hrd-hero-art hrd-hero-photo"><Image src="/images/vihara-hrd-centre/main.jpeg" alt="Vihara Maha Devi Human Resource Development Centre sign at Mirijjawila" fill priority sizes="(max-width: 600px) 100vw, 42vw"/><span className="hrd-art-caption">Vihara Maha Devi Human Resource<br/>Development Centre<br/>Mirijjawila</span></div>
    </section>

    <section className="hrd-gallery hrd-wrap" aria-label="Vihara Maha Devi Human Resource Development Centre facilities">
      <div className="hrd-gallery-heading"><p className="hrd-label">A look around the centre</p><h2>Spaces made for<br/><em>learning and rest.</em></h2></div>
      <div className="hrd-gallery-grid">{centreImages.map((image) => <figure className={image.className} key={image.src}>
        <Image src={image.src} alt={image.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
        <figcaption>{image.caption}</figcaption>
      </figure>)}</div>
    </section>

    <section className="hrd-intro hrd-wrap">
      <div><p className="hrd-label">A place with purpose</p><h2>Learning grows<br/>in the right <em>setting.</em></h2></div>
      <div className="hrd-intro-copy"><p>The Vihara Maha Devi Human Resource Development Centre is the training centre of the Women’s Development Federation, located in Mirijjawila in Hambantota District. It officially opened on 27 September 1999 with support from the United States Agency for International Development (USAID). The centre began with two meeting halls and a hostel with basic facilities.</p><p>Today, it hosts the centre’s own training programmes as well as programmes conducted by government and non-government organisations. Its 11-member team includes three office staff, two security guards and six other staff members. The centre has remained financially sustainable and profitable each year.</p></div>
    </section>

    <section className="hrd-purpose">
      <div className="hrd-wrap hrd-purpose-grid">
        <article><p className="hrd-label">Our vision</p><h2>To become the most outstanding human development centre in Sri Lanka.</h2></article>
        <article><p className="hrd-label">Our mission</p><p>To contribute to the development of comprehensive human capital by providing staff of government and non-government organisations with accommodation, nutritious and delicious meals, and a supportive learning and teaching environment to strengthen their capacities across various fields.</p></article>
      </div>
    </section>

    <section className="hrd-services hrd-wrap" id="services">
      <div className="hrd-section-heading"><div><p className="hrd-label">What we offer</p><h2>Everything together,<br/><em>under one roof.</em></h2></div><p>Facilities and hospitality to support focused learning, useful conversations and comfortable stays.</p></div>
      <div className="hrd-service-grid">{services.map((service, i) => <article key={service}><span>{String(i + 1).padStart(2, '0')}</span><h3>{service}</h3><b aria-hidden="true">↗</b></article>)}</div>
    </section>

    <section className="hrd-buildings">
      <div className="hrd-wrap"><p className="hrd-label">A centre that has grown with its community</p><h2>Built for gathering<br/>and <em>learning.</em></h2>
        <div className="hrd-timeline">
          <article><span>1999</span><div><h3>The centre opens</h3><p>Inaugurated with two meeting halls and a hostel with basic facilities.</p></div></article>
          <article><span>2007</span><div><h3>A larger lecture hall</h3><p>A lecture hall was completed, with capacity for approximately 150 people.</p></div></article>
          <article><span>2011</span><div><h3>Devi Rest · 5 November</h3><p>A two-storey building opened with nine air-conditioned rooms and accommodation capacity for up to 20 people.</p></div></article>
          <article><span>2017</span><div><h3>Swarnamali Building · 29 December</h3><p>An air-conditioned lecture hall and six rooms opened, with accommodation capacity for 16 people.</p></div></article>
        </div>
      </div>
    </section>

    <section className="hrd-facilities hrd-wrap">
      <div className="hrd-section-heading"><div><p className="hrd-label">Comfort and convenience</p><h2>Facilities for a<br/><em>better stay.</em></h2></div><p>Whether you are here for a day or a residential programme, practical essentials help make your visit comfortable.</p></div>
      <div className="hrd-facility-grid">{facilityGroups.map((group, i) => <article key={group.title}><span>0{i + 1}</span><h3>{group.title}</h3><ul>{group.items.map(item => <li key={item}>{item}</li>)}</ul></article>)}</div>
    </section>

    <section className="hrd-location"><div className="hrd-wrap hrd-location-grid"><div><p className="hrd-label">In the heart of Hambantota</p><h2>Make the centre<br/>your <em>starting point.</em></h2></div><div><p>Located close to Hambantota Port, the centre can also provide accommodation for people working in port-related activities. Educational and recreational groups can enjoy comfortable accommodation and meals.</p><p>Nearby places of interest include Hambantota Port, the Bird Park, botanical gardens, hot springs, the scenic coastline of Ussangoda, Bundala and Yala National Parks, and historic sites including Kataragama, Kirinda, Sithulpawwa and Mulkirigala.</p></div></div></section>

    <section className="hrd-contact" id="contact"><div className="hrd-wrap"><div className="hrd-contact-heading"><div><p className="hrd-label">Plan your visit</p><h2>We’d be glad<br/>to welcome you.</h2><p>Talk to us about training, accommodation, conferences or group visits.</p></div><address><span>Vihara Maha Devi Human Resource Development Centre</span><span>100 Feet Road, Mirijjawila,<br/>Hambantota, Sri Lanka</span><a href="tel:0472221286">047-2221286</a><a href="mailto:cviharamahadevi@yahoo.com">cviharamahadevi@yahoo.com</a><span>Facebook: Devi Rest</span></address></div></div></section>
  </main>;
}
