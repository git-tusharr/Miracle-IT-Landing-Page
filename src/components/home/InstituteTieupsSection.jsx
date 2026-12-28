import styles from './InstituteTieupsSection.module.css';

const TIEUPS_BASE = '/assets/images/InstitueTieups';

const TIEUPS = [
  {
    name: 'LNCT Group of Colleges',
    sublabel: 'Group of Colleges',
    file: 'lnct-group-of-colleges.png',
    alt: 'LNCT Group of Colleges logo',
    variant: 'logoWide'
  },
  {
    name: 'Bansal Group of Institutes',
    sublabel: 'BGI Bhopal',
    file: '0dHu_6TOo0uwUgYDYucx6YSWNX9WqKNg_f9cYxOzPpgPvqQt-OI-toZCtQM0Okzsux1C4jASt1L_3LTMEOaHh6QA5GngAyftvDjH_ldFqIm0BILXWpDkhKFxDnCJ0rdLveiCd1UGPEG4pm6AuGuyFJ68aeVnRnGHd0-8l0f.jpg',
    alt: 'Bansal Group of Institutes — BGI Bhopal logo'
  },
  {
    name: 'Oriental Group of Institutes',
    sublabel: 'Bhopal',
    file: 'K-tHnq57rcLXUjMWKUkqbCeuEQ5dIlC6pYxNr0rE8gowCWbXlogvqNjWBr6ZCDoEditsq2-zrvLOJvPWHZ0JwcnQ1GEB8b4zq7l4f_w_wzDWYx8wiGBFNtHEWR_ahVX9QhhYNidNqK1hDjmyPhVjd9L-XiOoBbcJPYYnKF3.jpg',
    alt: 'Oriental Group of Institutes, Bhopal logo'
  },
  {
    name: 'SIRT Bhopal',
    sublabel: 'Sagar Institute of Research & Tech',
    file: 'Dyxf0ZmG0zpCHL455k1eSD9zfQmpXvWn029RmYZW9e0JDjsSyfcpeFyUQazn68dTQulHY6ZdUAQITiku8-VyW32G2qG4fVGHM5sCw1-DOqPNzXq-49NSwLyU-GXBV2_68lNBvQHbteJVVsWFYj7DnBtFt3Z1oC71jK7ZtrtGYixO9UozOCgoFHS.jpg',
    alt: 'Sagar Institute of Research & Technology (SIRT), Bhopal logo',
    variant: 'logoSirt'
  },
  {
    name: 'TIT Technocrats',
    sublabel: 'Estd. 1999 · NBA Accredited',
    file: 'idUKo4_Kvq_logos.jpeg',
    alt: 'TIT Technocrats — NBA Accredited logo',
    variant: 'logoBadge'
  },
  {
    name: 'SAGE University',
    sublabel: 'Bhopal',
    file: 'idv2u0fKET_logos.jpeg',
    alt: 'SAGE University Bhopal logo',
    variant: 'logoSage'
  },
  {
    name: 'Barkatullah University',
    sublabel: 'Bhopal',
    file: 'HTA_TtuJxHl3xN8B3hexpXa1fcg4HxQpqhLG2ccYBMBahJvxiQCifJJ5BdUNu0_jvFI7KRxTvp7ynlyhv8AsCfZx36LzQ0-37t4IosfO8b5SEqcuZMugvBoBxq8w86yKqQx8BffKMgspo56zdPkgBf2P5p8Ag4BSaBzmO5o.jpg',
    alt: 'Barkatullah Vishwavidyalaya, Bhopal logo'
  },
  {
    name: 'IPS Academy',
    sublabel: 'Knowledge, Skill, Values',
    file: 'EiV1thz4NvwC2M2rg0a6iBLuThAY0Z3yvg39TBewaSuoAjHlGypfP_zEtuH8zQrDk3I8jGQ5bxW6hcI5uEaUFTtg5Fgd7_l0Mfwh1MMvylX9eui1ats-fCltuxvXHeEzA_dA2m4LUvgtWlhZV9y7oNvrqtiYnVrBwbkYcOM.jpg',
    alt: 'IPS Academy — Knowledge, Skill, Values logo'
  },
  {
    name: 'Mittal Group of Institutes',
    sublabel: 'Established 2007',
    file: 'logo-BRq1D85D.png',
    alt: 'Mittal Group of Institutes logo',
    variant: 'logoWide'
  },
  {
    name: 'Madhyanchal Professional University',
    sublabel: 'Professional University',
    file: 'rlkdlxltSsMR55yxocFEmQCnWyya3P21BKdZ3UYEJz2qIqZNlqJ3JGNdVke0wIn7-OPCH8thEVdE2LHvT3DASzpHFmIbXy0nWuRjWEfcvsOPq8MoHEKRhcOjMXyqipX-U9P-ru5_LpqPjYgMviC3DeDlYE6O6XxW8gCq6tB.jpg',
    alt: 'Madhyanchal Professional University logo',
    variant: 'logoWide'
  }
];

const HIGHLIGHTS = [
  'Institutional Training Tie-Ups',
  'Campus Workshops & Tech Bootcamps',
  'Career Readiness & Skill Alignment'
];

export default function InstituteTieupsSection() {
  return (
    <section
      className={styles.section}
      id="institute-tieups"
      data-theme="light"
      aria-labelledby="institute-tieups-heading"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.header}>
          <span className={styles.pill}>
            <span className={styles.pillDot} aria-hidden="true"></span>
            OUR INSTITUTE TIE-UPS
          </span>
          <h2 id="institute-tieups-heading" className={styles.title}>
            Trusted Academic &amp; Institute Partnerships
          </h2>
          <p className={styles.subtitle}>
            Collaborating with leading universities and engineering institutes across the region to deliver practical training, workshops, and industry-ready skills.
          </p>
        </div>

        <div className={styles.grid} role="list">
          {TIEUPS.map((item) => (
            <article
              key={item.name}
              className={styles.card}
              role="listitem"
              title={item.name}
            >
              <div className={styles.logoStage}>
                <img
                  src={`${TIEUPS_BASE}/${item.file}`}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`${styles.logo}${item.variant ? ` ${styles[item.variant]}` : ''}`}
                />
              </div>
              <div className={styles.meta}>
                <h3 className={styles.name}>{item.name}</h3>
                <p className={styles.sublabel}>{item.sublabel}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.highlights} aria-label="Partnership Highlights">
          {HIGHLIGHTS.map((label) => (
            <span key={label} className={styles.highlightItem}>
              <svg
                className={styles.highlightIcon}
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                <polyline points="22 4 12 14.01 9 11.01" />
              </svg>
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
