'use client';

import { useMemo, useState } from 'react';
import { trackEvent } from '@/utils/analytics';
import styles from './DataAnalyticsHiringCompanies.module.css';

const CATEGORIES = [
  { id: 'all', label: 'All Companies' },
  { id: 'big-tech', label: 'Big Tech & AI' },
  { id: 'consulting', label: 'Consulting & Big 4' },
  { id: 'it-services', label: 'IT & Enterprise' }
];

const COMPANIES = [
  {
    id: 'deloitte',
    name: 'Deloitte',
    category: 'consulting',
    sectorLabel: 'Consulting & Big 4',
    logo: '/assets/icons/companies/deloitte.svg',
    color: '#86BC24',
    tagline: 'Enterprise Analytics & Risk Advisory',
    description:
      'Deloitte hires large cohorts of analysts to build executive KPI dashboards, financial models, supply-chain insights, and AI-assisted business reporting for global clients.',
    roles: ['Business Analyst', 'Data Analyst', 'BI Developer', 'Risk Analytics Associate'],
    skills: ['SQL', 'Excel', 'Power BI', 'Tableau', 'Python', 'Statistics'],
    matchPct: 95,
    matchNote: 'Strong overlap with our Excel, SQL, Power BI & Tableau modules.'
  },
  {
    id: 'accenture',
    name: 'Accenture',
    category: 'consulting',
    sectorLabel: 'Consulting & Big 4',
    logo: '/assets/icons/companies/accenture.svg',
    color: '#A100FF',
    tagline: 'Applied Intelligence & Data Operations',
    description:
      'Accenture recruits analytics talent across banking, retail, telecom, and healthcare teams to clean enterprise data, automate reporting pipelines, and turn metrics into action.',
    roles: ['Data Analytics Specialist', 'Reporting Analyst', 'Data Engineer Trainee', 'BI Analyst'],
    skills: ['SQL', 'Python', 'Power BI', 'Excel', 'ETL', 'Pandas'],
    matchPct: 94,
    matchNote: 'Aligned with hands-on SQL queries, data wrangling & dashboard capstones.'
  },
  {
    id: 'google',
    name: 'Google',
    category: 'big-tech',
    sectorLabel: 'Big Tech & AI',
    logo: '/assets/icons/companies/google.svg',
    color: '#4285F4',
    tagline: 'Product, Growth & Marketing Analytics',
    description:
      'Google relies on data analysts and decision scientists to evaluate product experiments, measure user retention, optimize ad ecosystems, and communicate clear data stories.',
    roles: ['Data Analyst', 'Product Analyst', 'Business Intelligence Analyst', 'Operations Analyst'],
    skills: ['SQL', 'Python', 'Statistics', 'Data Visualization', 'A/B Testing'],
    matchPct: 88,
    matchNote: 'Core foundation in SQL, Python & statistical thinking; strong portfolio required.'
  },
  {
    id: 'meta',
    name: 'Meta',
    category: 'big-tech',
    sectorLabel: 'Big Tech & AI',
    logo: '/assets/icons/companies/meta.svg',
    color: '#0081FB',
    tagline: 'Consumer Insights & Experimentation',
    description:
      'Meta’s analytics teams study engagement funnels, product launches, and advertiser performance at massive scale using SQL experimentation, Python notebooks, and crisp metrics.',
    roles: ['Data Scientist (Analytics)', 'Product Data Analyst', 'Marketing Analyst'],
    skills: ['SQL', 'Python', 'Pandas', 'Hypothesis Testing', 'Dashboards'],
    matchPct: 85,
    matchNote: 'Focuses heavily on sharp SQL problem-solving & business case framing.'
  },
  {
    id: 'nvidia',
    name: 'NVIDIA',
    category: 'big-tech',
    sectorLabel: 'Big Tech & AI',
    logo: '/assets/icons/companies/nvidia.svg',
    color: '#76B900',
    tagline: 'AI Infrastructure & Telemetry Analytics',
    description:
      'Beyond GPUs, NVIDIA hires analysts across sales operations, developer ecosystem analytics, supply chain forecasting, and AI-enabled business intelligence.',
    roles: ['Business Data Analyst', 'Operations Analyst', 'BI Developer', 'ML Data Analyst'],
    skills: ['Python', 'SQL', 'Power BI', 'Tableau', 'NumPy', 'Gen AI Basics'],
    matchPct: 86,
    matchNote: 'Great fit for students advancing from analytics into Python & AI tools.'
  },
  {
    id: 'tcs',
    name: 'TCS',
    category: 'it-services',
    sectorLabel: 'IT & Enterprise',
    logo: '/assets/icons/companies/tcs.svg',
    color: '#007DC5',
    tagline: 'Global Enterprise BI & Data Modernization',
    description:
      'One of India’s largest recruiters for freshers and career switchers, TCS deploys data analysts on banking, insurance, retail, and telecom analytics engagements worldwide.',
    roles: ['Data Analyst', 'MIS & BI Executive', 'SQL Developer', 'Power BI Consultant'],
    skills: ['Excel', 'SQL', 'Power BI', 'Python', 'Reporting Automation'],
    matchPct: 96,
    matchNote: 'Direct match for practical Excel, MySQL, Power BI & Python training.'
  },
  {
    id: 'infosys',
    name: 'Infosys',
    category: 'it-services',
    sectorLabel: 'IT & Enterprise',
    logo: '/assets/icons/companies/infosys.svg',
    color: '#3781C2',
    tagline: 'Digital Analytics & Cloud Data Platforms',
    description:
      'Infosys runs dedicated Data & Analytics practices helping global enterprises move spreadsheets to automated cloud dashboards, forecasting models, and self-service BI.',
    roles: ['Systems Engineer (Data)', 'Data Analyst', 'Tableau Developer', 'BI Associate'],
    skills: ['SQL', 'Tableau', 'Power BI', 'Python', 'Data Cleaning', 'Excel'],
    matchPct: 94,
    matchNote: 'Matches our end-to-end dashboard building & SQL interview prep.'
  },
  {
    id: 'capgemini',
    name: 'Capgemini',
    category: 'consulting',
    sectorLabel: 'Consulting & Big 4',
    logo: '/assets/icons/companies/capgemini.svg',
    color: '#12ABDB',
    tagline: 'Insights & Data Practice',
    description:
      'Capgemini’s Insights & Data teams partner with European and global brands on customer analytics, supply-chain visibility, enterprise reporting, and generative AI adoption.',
    roles: ['Data Analyst', 'BI Engineer', 'Junior Data Scientist', 'Analytics Consultant'],
    skills: ['SQL', 'Python', 'Power BI', 'Tableau', 'ETL Basics', 'Excel'],
    matchPct: 93,
    matchNote: 'Covers the exact multi-tool BI & Python workflow expected in client teams.'
  },
  {
    id: 'wipro',
    name: 'Wipro',
    category: 'it-services',
    sectorLabel: 'IT & Enterprise',
    logo: '/assets/icons/companies/wipro.svg',
    color: '#0AA496',
    tagline: 'Enterprise Data & Business Intelligence',
    description:
      'Wipro hires analytics graduates to maintain reporting suites, optimize SQL queries, build executive scorecards, and deliver actionable insights across global delivery centers.',
    roles: ['Data Analyst', 'BI Developer', 'Analytics Trainee', 'Data Operations Specialist'],
    skills: ['Excel', 'SQL', 'Power BI', 'Python', 'Data Quality'],
    matchPct: 95,
    matchNote: 'Ideal entry pathway for beginners building real dashboard portfolios.'
  },
  {
    id: 'hcl',
    name: 'HCLTech',
    category: 'it-services',
    sectorLabel: 'IT & Enterprise',
    logo: '/assets/icons/companies/hcl.svg',
    color: '#0082D5',
    tagline: 'Data Engineering & Decision Analytics',
    description:
      'HCLTech recruits analysts across engineering, healthcare, and financial accounts for KPI tracking, automated reporting workflows, and modern BI platform migrations.',
    roles: ['Data Analyst', 'BI Reporting Analyst', 'SQL Data Specialist', 'Junior Analyst'],
    skills: ['SQL', 'Excel', 'Power BI', 'Tableau', 'Python'],
    matchPct: 94,
    matchNote: 'Closely aligned with structured lab assignments and mock technical rounds.'
  }
];

export default function DataAnalyticsHiringCompanies() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedId, setSelectedId] = useState('deloitte');

  const filteredCompanies = useMemo(() => {
    if (activeCategory === 'all') return COMPANIES;
    return COMPANIES.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  const activeCompany = useMemo(() => {
    return (
      filteredCompanies.find((c) => c.id === selectedId) ||
      filteredCompanies[0] ||
      COMPANIES[0]
    );
  }, [filteredCompanies, selectedId]);

  const activeIndex = filteredCompanies.findIndex((c) => c.id === activeCompany.id);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    const nextList = catId === 'all' ? COMPANIES : COMPANIES.filter((c) => c.category === catId);
    if (nextList.length && !nextList.some((c) => c.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
    trackEvent('da_hiring_filter', { category: catId });
  };

  const handleSelectCompany = (companyId, source = 'grid') => {
    setSelectedId(companyId);
    trackEvent('da_hiring_company_select', { company: companyId, source });
  };

  const stepCompany = (delta) => {
    if (!filteredCompanies.length) return;
    const nextIdx = (activeIndex + delta + filteredCompanies.length) % filteredCompanies.length;
    handleSelectCompany(filteredCompanies[nextIdx].id, 'nav_arrow');
  };

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${(e.clientX - rect.left).toFixed(1)}px`);
    e.currentTarget.style.setProperty('--my', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  const categoryCount = (catId) =>
    catId === 'all' ? COMPANIES.length : COMPANIES.filter((c) => c.category === catId).length;

  return (
    <section
      id="hiring-companies"
      className={styles.section}
      aria-label="Top Companies Hiring Data Analytics Professionals"
    >
      <div className={styles.container}>
        {/* Section Heading */}
        <div className={styles.header}>
          <span className={styles.pill}>
            <span className={styles.pillDot} aria-hidden="true" />
            Interactive Employer Explorer
          </span>
          <h2 className={styles.title}>
            Top Companies That Hire{' '}
            <span className={styles.titleAccent}>Data Analytics Talent</span>
          </h2>
          <p className={styles.subtitle}>
            Filter by industry and click any company logo to explore typical analytics roles, in-demand tools, and how our Data Analytics syllabus maps to their hiring expectations.
          </p>
        </div>

        {/* Clickable Infinite Logo Marquee */}
        <div className={styles.marqueeWrap} aria-label="Quick company logo strip">
          <div className={styles.marqueeTrack}>
            {COMPANIES.concat(COMPANIES).map((company, idx) => {
              const isDup = idx >= COMPANIES.length;
              const isActive = company.id === activeCompany.id;
              return (
                <button
                  key={`${company.id}-${idx}`}
                  type="button"
                  aria-hidden={isDup ? 'true' : undefined}
                  tabIndex={isDup ? -1 : 0}
                  className={`${styles.marqueeChip} ${isActive ? styles.marqueeChipActive : ''}`}
                  style={{ '--brand-color': company.color }}
                  onClick={() => {
                    setActiveCategory('all');
                    handleSelectCompany(company.id, 'marquee');
                  }}
                >
                  <span className={styles.marqueeLogoPlate}>
                    <img src={company.logo} alt={isDup ? '' : `${company.name} logo`} loading="lazy" />
                  </span>
                  <span>{company.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className={styles.filterRow} role="tablist" aria-label="Filter companies by industry">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.filterBtn} ${isActive ? styles.filterBtnActive : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
              >
                <span>{cat.label}</span>
                <span className={styles.filterCount}>{categoryCount(cat.id)}</span>
              </button>
            );
          })}
        </div>

        {/* Split Explorer: Logo Bento Grid + Role/Skill Inspector */}
        <div className={styles.explorerGrid}>
          <div className={styles.logoGrid} role="list" aria-label="Companies hiring data analysts">
            {filteredCompanies.map((company) => {
              const isActive = company.id === activeCompany.id;
              return (
                <button
                  key={company.id}
                  type="button"
                  role="listitem"
                  aria-pressed={isActive}
                  className={`${styles.companyCard} ${isActive ? styles.companyCardActive : ''}`}
                  style={{ '--brand-color': company.color }}
                  onMouseMove={handleCardMouseMove}
                  onClick={() => handleSelectCompany(company.id, 'grid')}
                >
                  {isActive && <span className={styles.activeDot} aria-hidden="true" />}
                  <div className={styles.logoPlate}>
                    <img
                      src={company.logo}
                      alt={`${company.name} logo`}
                      className={styles.logoImg}
                      loading="lazy"
                    />
                  </div>
                  <div className={styles.cardMeta}>
                    <span className={styles.cardName}>{company.name}</span>
                    <span className={styles.cardSector}>{company.sectorLabel}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Spotlight Inspector */}
          <aside
            className={styles.inspector}
            style={{ '--brand-color': activeCompany.color }}
            aria-live="polite"
            aria-label={`${activeCompany.name} data analytics hiring details`}
          >
            <div className={styles.inspectorFade} key={activeCompany.id}>
              <div className={styles.inspectorTop}>
                <span className={styles.inspectorBadge}>{activeCompany.sectorLabel}</span>
                <div className={styles.inspectorNav}>
                  <button
                    type="button"
                    className={styles.navBtn}
                    onClick={() => stepCompany(-1)}
                    aria-label="Previous company"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="15 18 9 12 15 6" />
                    </svg>
                  </button>
                  <span className={styles.navCounter}>
                    {String(activeIndex + 1).padStart(2, '0')} / {String(filteredCompanies.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    className={styles.navBtn}
                    onClick={() => stepCompany(1)}
                    aria-label="Next company"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>
              </div>

              <div className={styles.inspectorHero}>
                <div className={styles.inspectorLogoBox}>
                  <img src={activeCompany.logo} alt={`${activeCompany.name} logo`} />
                </div>
                <div>
                  <h3 className={styles.inspectorName}>{activeCompany.name}</h3>
                  <p className={styles.inspectorTagline}>{activeCompany.tagline}</p>
                </div>
              </div>

              <p className={styles.inspectorDesc}>{activeCompany.description}</p>

              <div className={styles.detailBlock}>
                <span className={styles.detailLabel}>Typical Data Analytics Roles</span>
                <div className={styles.chipGroup}>
                  {activeCompany.roles.map((role) => (
                    <span key={role} className={styles.roleChip}>
                      {role}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.detailBlock}>
                <span className={styles.detailLabel}>Key Skills Frequently Tested</span>
                <div className={styles.chipGroup}>
                  {activeCompany.skills.map((skill) => (
                    <span key={skill} className={styles.skillChip}>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.matchCard}>
                <div className={styles.matchRow}>
                  <span>Course Syllabus Alignment</span>
                  <strong>{activeCompany.matchPct}%</strong>
                </div>
                <div className={styles.matchTrack} aria-hidden="true">
                  <div
                    className={styles.matchFill}
                    style={{ width: `${activeCompany.matchPct}%` }}
                  />
                </div>
                <span className={styles.matchHint}>{activeCompany.matchNote}</span>
              </div>

              <div className={styles.inspectorFooter}>
                <a
                  href="#counselling-form"
                  className="btn btn-primary"
                  onClick={() =>
                    trackEvent('cta_click', {
                      cta_type: 'da_hiring_book_counselling',
                      company: activeCompany.id
                    })
                  }
                >
                  <span>Prepare For {activeCompany.name} Roles</span>
                </a>
                <a href="#curriculum" className={styles.secondaryLink}>
                  <span>View Syllabus</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        <p className={styles.disclaimer}>
          *Representative global and Indian employers that regularly recruit Data Analytics, BI, and Data Science professionals. Displayed for industry-reference purposes only — all company names and logos belong to their respective owners and do not imply endorsement or guaranteed placement.
        </p>
      </div>
    </section>
  );
}
