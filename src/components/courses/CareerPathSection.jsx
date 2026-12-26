import styles from './CareerPathSection.module.css';

const CAREER_DATA = {
  'data-analytics': {
    subtitle:
      'Typical role progression from entry-level analyst to senior data and AI leadership across India.',
    rangeSummary: '₹3 LPA – ₹25+ LPA',
    stages: [
      {
        step: '01',
        tag: 'Starting role',
        role: 'Entry-Level Data Analyst',
        salary: '₹3 – 5 LPA',
        barWidth: 22,
        skills: 'Excel, MySQL & core reporting'
      },
      {
        step: '02',
        tag: 'Core role',
        role: 'Data Analyst',
        salary: '₹5 – 8 LPA',
        barWidth: 38,
        skills: 'Python, Pandas, Power BI & Tableau'
      },
      {
        step: '03',
        tag: 'Senior',
        role: 'Senior Data Analyst',
        salary: '₹8 – 12 LPA',
        barWidth: 56,
        skills: 'ETL pipelines, KPI strategy & Gen AI'
      },
      {
        step: '04',
        tag: 'Lead',
        role: 'Analytics Manager',
        salary: '₹12 – 18 LPA',
        barWidth: 76,
        skills: 'Team leadership & BI architecture'
      },
      {
        step: '05',
        tag: 'Peak track',
        role: 'Data Scientist',
        salary: '₹25+ LPA',
        barWidth: 100,
        skills: 'ML, Gen AI & Agentic AI systems',
        isPeak: true
      }
    ]
  },
  fullstack: {
    subtitle:
      'Typical role progression from junior web developer to senior engineering leadership across India.',
    rangeSummary: '₹3 LPA – ₹25+ LPA',
    stages: [
      {
        step: '01',
        tag: 'Starting role',
        role: 'Junior Web Developer',
        salary: '₹3 – 5 LPA',
        barWidth: 22,
        skills: 'HTML, CSS, JavaScript & responsive UI'
      },
      {
        step: '02',
        tag: 'Core role',
        role: 'Full Stack Developer',
        salary: '₹5 – 9 LPA',
        barWidth: 40,
        skills: 'React, Node.js, REST APIs & SQL / MongoDB'
      },
      {
        step: '03',
        tag: 'Senior',
        role: 'Senior Full Stack Engineer',
        salary: '₹9 – 15 LPA',
        barWidth: 62,
        skills: 'Next.js, system design, testing & deployment'
      },
      {
        step: '04',
        tag: 'Lead',
        role: 'Tech Lead',
        salary: '₹15 – 22 LPA',
        barWidth: 82,
        skills: 'Architecture reviews, performance & mentoring'
      },
      {
        step: '05',
        tag: 'Peak track',
        role: 'Principal / Engineering Manager',
        salary: '₹25+ LPA',
        barWidth: 100,
        skills: 'Scalable distributed systems & delivery',
        isPeak: true
      }
    ]
  },
  'ai-ml': {
    subtitle:
      'Typical role progression from Python & ML trainee to senior AI engineering roles across India.',
    rangeSummary: '₹3.5 LPA – ₹25+ LPA',
    stages: [
      {
        step: '01',
        tag: 'Starting role',
        role: 'Junior Python / ML Trainee',
        salary: '₹3.5 – 6 LPA',
        barWidth: 24,
        skills: 'Python, NumPy, Pandas & math foundations'
      },
      {
        step: '02',
        tag: 'Core role',
        role: 'Machine Learning Engineer',
        salary: '₹6 – 10 LPA',
        barWidth: 44,
        skills: 'Scikit-Learn, XGBoost & feature pipelines'
      },
      {
        step: '03',
        tag: 'Senior',
        role: 'Deep Learning / AI Engineer',
        salary: '₹10 – 16 LPA',
        barWidth: 64,
        skills: 'PyTorch, TensorFlow, OpenCV & NLP'
      },
      {
        step: '04',
        tag: 'Lead',
        role: 'GenAI / MLOps Specialist',
        salary: '₹16 – 24 LPA',
        barWidth: 84,
        skills: 'LLM APIs, RAG, FastAPI & model serving'
      },
      {
        step: '05',
        tag: 'Peak track',
        role: 'Lead AI Scientist',
        salary: '₹25+ LPA',
        barWidth: 100,
        skills: 'Custom model architecture & AI strategy',
        isPeak: true
      }
    ]
  },
  cybersecurity: {
    subtitle:
      'Typical role progression from security analyst trainee to enterprise security leadership across India.',
    rangeSummary: '₹3 LPA – ₹25+ LPA',
    stages: [
      {
        step: '01',
        tag: 'Starting role',
        role: 'Security Analyst Trainee',
        salary: '₹3 – 5 LPA',
        barWidth: 22,
        skills: 'Networking basics, Linux & packet analysis'
      },
      {
        step: '02',
        tag: 'Core role',
        role: 'SOC Analyst / Jr. Pentester',
        salary: '₹5 – 8.5 LPA',
        barWidth: 40,
        skills: 'Wireshark, SIEM logs & alert triage'
      },
      {
        step: '03',
        tag: 'Senior',
        role: 'Penetration Tester',
        salary: '₹8.5 – 14 LPA',
        barWidth: 60,
        skills: 'Kali Linux, Metasploit & OWASP Top 10'
      },
      {
        step: '04',
        tag: 'Lead',
        role: 'Senior Security Engineer',
        salary: '₹14 – 22 LPA',
        barWidth: 82,
        skills: 'Server hardening, incident response & audits'
      },
      {
        step: '05',
        tag: 'Peak track',
        role: 'Security Architect / Lead',
        salary: '₹25+ LPA',
        barWidth: 100,
        skills: 'Enterprise defense & risk governance',
        isPeak: true
      }
    ]
  },
  'cloud-devops': {
    subtitle:
      'Typical role progression from cloud support engineer to cloud architecture roles across India.',
    rangeSummary: '₹3.5 LPA – ₹25+ LPA',
    stages: [
      {
        step: '01',
        tag: 'Starting role',
        role: 'Junior Cloud Support Engineer',
        salary: '₹3.5 – 5.5 LPA',
        barWidth: 22,
        skills: 'Linux administration, Git & AWS basics'
      },
      {
        step: '02',
        tag: 'Core role',
        role: 'Cloud / DevOps Engineer',
        salary: '₹5.5 – 9.5 LPA',
        barWidth: 42,
        skills: 'Docker, EC2, VPC, S3 & CI/CD pipelines'
      },
      {
        step: '03',
        tag: 'Senior',
        role: 'Senior DevOps Engineer',
        salary: '₹9.5 – 16 LPA',
        barWidth: 64,
        skills: 'Kubernetes, Terraform & GitHub Actions'
      },
      {
        step: '04',
        tag: 'Lead',
        role: 'Site Reliability Engineer (SRE)',
        salary: '₹16 – 24 LPA',
        barWidth: 84,
        skills: 'Monitoring, scaling & production reliability'
      },
      {
        step: '05',
        tag: 'Peak track',
        role: 'Cloud Architect',
        salary: '₹25+ LPA',
        barWidth: 100,
        skills: 'Multi-cloud design, security & cost control',
        isPeak: true
      }
    ]
  }
};

export default function CareerPathSection({ course = 'data-analytics' }) {
  const data = CAREER_DATA[course] || CAREER_DATA['data-analytics'];

  return (
    <section
      className={styles.section}
      id="career-path"
      aria-label="Advertised Career Path and Salary Ranges"
    >
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headingGroup}>
            <span className={styles.kicker}>Career Progression</span>
            <h2 className={styles.title}>Advertised Career Path &amp; Salary Ranges</h2>
            <p className={styles.subtitle}>{data.subtitle}</p>
          </div>

          <div className={styles.summaryStat}>
            <span className={styles.summaryLabel}>Indicative range</span>
            <span className={styles.summaryRange}>{data.rangeSummary}</span>
          </div>
        </div>

        <div className={styles.tableWrap}>
          <div className={styles.tableHead} aria-hidden="true">
            <span>Level</span>
            <span>Role</span>
            <span>Core Focus</span>
            <span className={styles.headBar}>Scale</span>
            <span className={styles.headRight}>Salary Range</span>
          </div>

          <ol className={styles.list}>
            {data.stages.map((stage) => (
              <li
                key={stage.role}
                className={`${styles.row} ${stage.isPeak ? styles.rowPeak : ''}`}
              >
                <span className={styles.stepCell}>{stage.step}</span>

                <div className={styles.roleCell}>
                  <h3 className={styles.roleTitle}>{stage.role}</h3>
                  <span className={styles.stageTag}>{stage.tag}</span>
                </div>

                <p className={styles.skillsCell}>{stage.skills}</p>

                <div className={styles.barCell} aria-hidden="true">
                  <span className={styles.barTrack}>
                    <span
                      className={styles.barFill}
                      style={{ width: `${stage.barWidth}%` }}
                    />
                  </span>
                </div>

                <div className={styles.salaryCell}>{stage.salary}</div>
              </li>
            ))}
          </ol>
        </div>

        <p className={styles.disclaimer}>
          *Advertised indicative salary ranges across India; actual compensation depends on skills, portfolio, experience, and employer.
        </p>
      </div>
    </section>
  );
}
