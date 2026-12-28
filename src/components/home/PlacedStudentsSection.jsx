import styles from './PlacedStudentsSection.module.css';

const STUDENTS = [
  {
    name: 'Akshat',
    company: 'Accenture',
    badgeId: 'MIT-AL-01',
    accent: '#7C3AED',
    accentSoft: '#F3E8FF',
    accentBorder: '#DDD6FE',
    img: '/PlacedStudentsMiracleIt/Akshat-Accenture.jpg',
    tilt: '-1.8deg'
  },
  {
    name: 'Anuj Kumar Kaushal',
    company: 'TCS',
    badgeId: 'MIT-AL-02',
    accent: '#1D4ED8',
    accentSoft: '#DBEAFE',
    accentBorder: '#BFDBFE',
    img: '/PlacedStudentsMiracleIt/Anuj Kumar Kaushal- TCS.jpeg',
    tilt: '2deg'
  },
  {
    name: 'Astik Sarathe',
    company: 'Infosys',
    badgeId: 'MIT-AL-03',
    accent: '#0284C7',
    accentSoft: '#E0F2FE',
    accentBorder: '#BAE6FD',
    img: '/PlacedStudentsMiracleIt/Astik Sarathe-Infosys.png',
    tilt: '-1.4deg'
  },
  {
    name: 'Mohit',
    company: 'Dot9 Games',
    badgeId: 'MIT-AL-04',
    accent: '#4F46E5',
    accentSoft: '#E0E7FF',
    accentBorder: '#C7D2FE',
    img: '/PlacedStudentsMiracleIt/Mohit- Dot9 Games.jpeg',
    tilt: '1.6deg'
  },
  {
    name: 'Namit Shirode',
    company: 'Uline (USA)',
    badgeId: 'MIT-AL-05',
    accent: '#1E40AF',
    accentSoft: '#DBEAFE',
    accentBorder: '#BFDBFE',
    img: '/PlacedStudentsMiracleIt/Namit Shirode- Uline (USA).jpeg',
    tilt: '-2deg'
  },
  {
    name: 'Prateek Gupta',
    company: 'Adit Technologies',
    badgeId: 'MIT-AL-06',
    accent: '#0F766E',
    accentSoft: '#CCFBF1',
    accentBorder: '#99F6E4',
    img: '/PlacedStudentsMiracleIt/Prateek Gupta- Adit Technologies.jpeg',
    tilt: '1.4deg'
  },
  {
    name: 'Rudresh',
    company: 'TrustTags',
    badgeId: 'MIT-AL-07',
    accent: '#059669',
    accentSoft: '#D1FAE5',
    accentBorder: '#A7F3D0',
    img: '/PlacedStudentsMiracleIt/RUDRESH-TrustTags.jpg',
    tilt: '-1.8deg'
  },
  {
    name: 'Rani',
    company: 'Logikview Analytics',
    badgeId: 'MIT-AL-08',
    accent: '#2563EB',
    accentSoft: '#DBEAFE',
    accentBorder: '#BFDBFE',
    img: '/PlacedStudentsMiracleIt/Rani- Logikview Analytics.jpeg',
    tilt: '1.8deg'
  },
  {
    name: 'Siddhant',
    company: 'Infosys',
    badgeId: 'MIT-AL-09',
    accent: '#0284C7',
    accentSoft: '#E0F2FE',
    accentBorder: '#BAE6FD',
    img: '/PlacedStudentsMiracleIt/Siddhant- Infosys.jpeg',
    tilt: '-1.5deg',
    imgPos: '50% 0%',
    imgScale: '1.79',
    imgOrigin: '50% 27%'
  },
  {
    name: 'Stuti Sharma',
    company: 'Silverarrow Tech',
    badgeId: 'MIT-AL-10',
    accent: '#475569',
    accentSoft: '#F1F5F9',
    accentBorder: '#CBD5E1',
    img: '/PlacedStudentsMiracleIt/Stuti Sharma- Silverarrow Technologies.jpeg',
    tilt: '1.6deg',
    imgPos: '50% 0%',
    imgScale: '1.92',
    imgOrigin: '11.6% 26.7%'
  }
];

function AlumniIdCard({ student, lazy = false, ariaHidden = false }) {
  const cardStyle = {
    '--card-tilt': student.tilt,
    '--card-accent': student.accent,
    '--card-accent-soft': student.accentSoft,
    '--card-accent-border': student.accentBorder
  };

  const photoStyle = {
    '--img-pos': student.imgPos || '50% 18%',
    '--img-scale': student.imgScale || '1',
    '--img-origin': student.imgOrigin || '50% 25%'
  };

  return (
    <article
      className={styles.badgeUnit}
      style={cardStyle}
      aria-hidden={ariaHidden || undefined}
    >
      {/* Hanging lanyard strap & metal alligator clip */}
      <div className={styles.lanyardStrap} aria-hidden="true"></div>
      <div className={styles.metalClip} aria-hidden="true"></div>

      {/* PVC Corporate ID Badge */}
      <div className={styles.idCard}>
        <div className={styles.cardHeader}>
          <span className={styles.punchSlot} aria-hidden="true"></span>
          <div className={styles.headerMeta}>
            <span className={styles.brandLabel}>Miracle Alumni</span>
            <span className={styles.verifiedTag}>
              <svg
                width="9"
                height="9"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
              Verified
            </span>
          </div>
        </div>

        <div className={styles.cardBody}>
          <div className={styles.photoRow}>
            {/* Subtle EMV Smart Chip */}
            <span className={styles.smartChip} aria-hidden="true">
              <svg viewBox="0 0 24 18" fill="none" stroke="#78350F" strokeWidth="1.2">
                <line x1="8" y1="0" x2="8" y2="18" />
                <line x1="16" y1="0" x2="16" y2="18" />
                <line x1="0" y1="6" x2="8" y2="6" />
                <line x1="0" y1="12" x2="8" y2="12" />
                <line x1="16" y1="6" x2="24" y2="6" />
                <line x1="16" y1="12" x2="24" y2="12" />
                <rect x="8" y="4" width="8" height="10" rx="1" />
              </svg>
            </span>

            <div className={styles.photoFrame}>
              <div className={styles.photoInner}>
                <img
                  src={student.img}
                  alt={`${student.name} placed at ${student.company}`}
                  loading={lazy ? 'lazy' : 'eager'}
                  className={styles.photo}
                  style={photoStyle}
                />
              </div>
            </div>
          </div>

          <div className={styles.identity}>
            <h4 className={styles.name}>{student.name}</h4>
            <span className={styles.roleLabel}>Placed At</span>
            <span className={styles.companyBadge} title={student.company}>
              <span className={styles.companyDot} aria-hidden="true"></span>
              {student.company}
            </span>
          </div>
        </div>

        <div className={styles.cardFooter} aria-hidden="true">
          <div className={styles.codeRow}>
            <span className={styles.codeTag}>ID NO.</span>
            <span>{student.badgeId}</span>
          </div>
          <div className={styles.barcode}></div>
        </div>
      </div>
    </article>
  );
}

export default function PlacedStudentsSection() {
  return (
    <section
      className="placed-students-section"
      id="placed-students"
      data-theme="light"
      aria-label="Verified Placed Students Showcase"
    >
      <div className="container">
        <div className={styles.header}>
          <span className="proof-slider-pill">
            <span className="ticker-pulse-dot" aria-hidden="true"></span>
            REAL ALUMNI PLACED ACROSS INDUSTRY
          </span>
          <p className="proof-slider-sub">
            Hands-on project training directly translating to verified software engineering careers
          </p>
        </div>

        <div className={styles.marqueeWrap}>
          <div className={styles.rail} aria-hidden="true"></div>
          <div className={styles.track}>
            {/* SET 1 */}
            {STUDENTS.map((student) => (
              <AlumniIdCard key={`id-1-${student.badgeId}`} student={student} />
            ))}
            {/* SET 2 (Duplicate for seamless infinite marquee) */}
            {STUDENTS.map((student) => (
              <AlumniIdCard
                key={`id-2-${student.badgeId}`}
                student={student}
                lazy
                ariaHidden
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
