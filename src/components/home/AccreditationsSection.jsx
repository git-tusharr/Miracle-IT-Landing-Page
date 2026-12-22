const ACCREDITATIONS_BASE = '/assets/images/OurAccreditions';

const accreditations = [
  {
    name: 'Microsoft Certified',
    file: 'microsoft-certified.jpg',
    alt: 'Microsoft Certified badge',
    imgClass: 'accreditation-img-tall'
  },
  {
    name: 'EC-Council',
    file: 'ec-council.jpg',
    alt: 'EC-Council — Building A Culture Of Security'
  },
  {
    name: 'FutureSkills Prime',
    file: 'futureskills-prime.jpg',
    alt: 'FutureSkills Prime — A MeitY and NASSCOM Digital Skilling Initiative'
  },
  {
    name: 'Skill India',
    file: 'skill-india.jpg',
    alt: 'Skill India — Kaushal Bharat, Kushal Bharat'
  },
  {
    name: 'MSME, Government of India',
    file: 'msme-india.jpg',
    alt: 'MSME — Ministry of Micro, Small and Medium Enterprises, Government of India'
  },
  {
    name: 'Member of NASSCOM',
    file: 'nasscom-member.jpg',
    alt: 'Member of NASSCOM',
    imgClass: 'accreditation-img-framed'
  },
  {
    name: 'IT-ITeS SSC NASSCOM',
    file: 'nasscom-it-ites-ssc.jpg',
    alt: 'IT-ITeS Sector Skills Council NASSCOM'
  },
  {
    name: 'IABAC',
    file: 'iabac.jpg',
    alt: 'IABAC — International Association of Business Analytics Certifications',
    imgClass: 'accreditation-img-tall'
  },
  {
    name: 'USDLA',
    file: 'usdla.jpg',
    alt: 'USDLA — United States Distance Learning Association'
  },
  {
    name: 'TechDefence Labs & CRISP Bhopal',
    file: 'techdefence-crisp-bhopal.jpg',
    alt: 'TechDefence Labs and CRISP Bhopal — ISO 9001:2008 Certified Institution',
    imgClass: 'accreditation-img-clean-bg'
  }
];

export default function AccreditationsSection() {
  return (
    <section
      className="accreditations-section"
      id="accreditations"
      data-theme="light"
      aria-label="Our Accreditations and Recognitions"
    >
      <div className="container">
        <div className="accreditations-header">
          <span className="accreditations-pill">
            <span className="ticker-pulse-dot" aria-hidden="true"></span>
            OUR ACCREDITATIONS &amp; RECOGNITIONS
          </span>
          <h2 className="accreditations-title">
            Recognized by Leading Industry &amp; Government Bodies
          </h2>
          <p className="accreditations-sub">
            Training standards and certifications aligned with national skilling missions and global technology leaders.
          </p>
        </div>

        <div className="accreditations-grid" role="list">
          {accreditations.map((item) => (
            <div
              key={item.name}
              className="accreditation-card"
              role="listitem"
              title={item.name}
            >
              <img
                src={`${ACCREDITATIONS_BASE}/${item.file}`}
                alt={item.alt}
                loading="lazy"
                className={`accreditation-logo${item.imgClass ? ` ${item.imgClass}` : ''}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
