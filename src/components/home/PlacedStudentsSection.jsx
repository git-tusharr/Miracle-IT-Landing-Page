export default function PlacedStudentsSection() {
  const students = [
    {
      name: 'Akshat',
      company: 'Accenture',
      img: '/PlacedStudentsMiracleIt/Akshat-Accenture.jpg',
      tilt: '-2deg',
      floatY: '-6px'
    },
    {
      name: 'Anuj Kumar Kaushal',
      company: 'TCS',
      img: '/PlacedStudentsMiracleIt/Anuj Kumar Kaushal- TCS.jpeg',
      tilt: '2.5deg',
      floatY: '8px'
    },
    {
      name: 'Astik Sarathe',
      company: 'Infosys',
      img: '/PlacedStudentsMiracleIt/Astik Sarathe-Infosys.png',
      tilt: '-1.5deg',
      floatY: '-8px'
    },
    {
      name: 'Mohit',
      company: 'Dot9 Games',
      img: '/PlacedStudentsMiracleIt/Mohit- Dot9 Games.jpeg',
      tilt: '2deg',
      floatY: '6px'
    },
    {
      name: 'Namit Shirode',
      company: 'Uline (USA)',
      img: '/PlacedStudentsMiracleIt/Namit Shirode- Uline (USA).jpeg',
      tilt: '-2deg',
      floatY: '-5px'
    },
    {
      name: 'Prateek Gupta',
      company: 'Adit Technologies',
      img: '/PlacedStudentsMiracleIt/Prateek Gupta- Adit Technologies.jpeg',
      tilt: '1.5deg',
      floatY: '7px'
    },
    {
      name: 'RUDRESH',
      company: 'TrustTags',
      img: '/PlacedStudentsMiracleIt/RUDRESH-TrustTags.jpg',
      tilt: '-2.5deg',
      floatY: '-6px'
    },
    {
      name: 'Rani',
      company: 'Logikview Analytics',
      img: '/PlacedStudentsMiracleIt/Rani- Logikview Analytics.jpeg',
      tilt: '2deg',
      floatY: '5px'
    },
    {
      name: 'Siddhant',
      company: 'Infosys',
      img: '/PlacedStudentsMiracleIt/Siddhant- Infosys.jpeg',
      tilt: '-1.5deg',
      floatY: '-7px'
    },
    {
      name: 'Stuti Sharma',
      company: 'Silverarrow Tech',
      img: '/PlacedStudentsMiracleIt/Stuti Sharma- Silverarrow Technologies.jpeg',
      tilt: '2deg',
      floatY: '6px'
    }
  ];

  return (
    <section
      className="placed-students-section"
      id="placed-students"
      data-theme="light"
      aria-label="Verified Placed Students Showcase"
    >
      <div className="container">
        <div className="proof-students-slider-wrap" aria-label="Verified Placed Students Showcase">
          <div className="proof-students-slider-header">
            <span className="proof-slider-pill">
              <span className="ticker-pulse-dot" aria-hidden="true"></span>
              REAL ALUMNI PLACED ACROSS INDUSTRY
            </span>
            <p className="proof-slider-sub">
              Hands-on project training directly translating to verified software engineering careers
            </p>
          </div>

          <div className="proof-students-mask">
            <div className="proof-students-track">
              {/* SET 1 */}
              {students.map((st, i) => (
                <article
                  key={`st-1-${i}`}
                  className="proof-student-card"
                  style={{ '--card-tilt': st.tilt, '--card-float-y': st.floatY }}
                >
                  <div className="proof-student-card-inner">
                    <div className="proof-student-img-wrap">
                      <img
                        src={st.img}
                        alt={`${st.name} placed at ${st.company}`}
                        loading="eager"
                        className="proof-student-img"
                      />
                      <span className="proof-student-badge">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Verified
                      </span>
                    </div>
                    <div className="proof-student-info">
                      <h4 className="proof-student-name">{st.name}</h4>
                      <div className="proof-student-company-pill">
                        <span className="proof-student-at">Placed at</span>
                        <strong className="proof-student-company">{st.company}</strong>
                      </div>
                    </div>
                  </div>
                </article>
              ))}

              {/* SET 2 (Duplicate for smooth infinite marquee) */}
              {students.map((st, i) => (
                <article
                  key={`st-2-${i}`}
                  className="proof-student-card"
                  style={{ '--card-tilt': st.tilt, '--card-float-y': st.floatY }}
                  aria-hidden="true"
                >
                  <div className="proof-student-card-inner">
                    <div className="proof-student-img-wrap">
                      <img
                        src={st.img}
                        alt={`${st.name} placed at ${st.company}`}
                        loading="lazy"
                        className="proof-student-img"
                      />
                      <span className="proof-student-badge">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Verified
                      </span>
                    </div>
                    <div className="proof-student-info">
                      <h4 className="proof-student-name">{st.name}</h4>
                      <div className="proof-student-company-pill">
                        <span className="proof-student-at">Placed at</span>
                        <strong className="proof-student-company">{st.company}</strong>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
