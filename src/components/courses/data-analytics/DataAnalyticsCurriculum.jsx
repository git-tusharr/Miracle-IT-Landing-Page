'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { SITE_CONFIG } from '@/config/siteConfig';
import CurriculumVisualMockup from './CurriculumVisualMockup';

const SHARED_MONTHS = [
  {
    month: 1,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'shared',
    title: 'Excel for Data Analysis (Basic to Advanced)',
    kicker: 'MONTH 1 — SPREADSHEETS, FORMULAS & DASHBOARD FOUNDATION',
    description:
      'Basics, formulas, functions, data cleaning, pivot tables, charts, dashboards, and advanced functions (XLOOKUP, IF, INDEX-MATCH, conditional formatting).',
    skills: ['XLOOKUP & IF', 'INDEX-MATCH', 'Pivot Tables & Charts', 'Data Cleaning', 'Conditional Formatting', 'Dashboards'],
    tech: [
      { label: 'Excel', icon: '/assets/icons/tech/excel.svg' },
      { label: 'Dashboards', icon: '/assets/icons/tech/powerbi.svg' }
    ],
    chromeTitle: 'Excel Analytics Dashboard',
    statusPill: 'Shared Core',
    statusColor: 'green',
    visual: 'excel'
  },
  {
    month: 2,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'shared',
    title: 'SQL (MySQL) for Data Analysis',
    kicker: 'MONTH 2 — DATABASE FUNDAMENTALS & ANALYTICAL QUERYING',
    description:
      'Database fundamentals, MySQL setup, SELECT, WHERE, GROUP BY, HAVING, joins (INNER, LEFT, RIGHT), subqueries, window functions, and real-world data analysis.',
    skills: ['MySQL Setup', 'SELECT / WHERE', 'GROUP BY & HAVING', 'INNER, LEFT & RIGHT Joins', 'Subqueries', 'Window Functions'],
    tech: [
      { label: 'MySQL', icon: '/assets/icons/tech/sql.svg' },
      { label: 'SQL', icon: '/assets/icons/tech/postgresql.svg' }
    ],
    chromeTitle: 'MySQL Query Studio',
    statusPill: 'SQL Engine',
    statusColor: 'blue',
    visual: 'sql'
  },
  {
    month: 3,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'shared',
    title: 'Python Programming for Data Analytics',
    kicker: 'MONTH 3 — CORE PYTHON & JUPYTER WORKFLOWS',
    description:
      'Basics, data types, control flow, functions, modules, file handling, Jupyter Notebook, and an overview of data analysis libraries.',
    skills: ['Data Types & Control Flow', 'Functions & Modules', 'File Handling', 'Jupyter Notebook', 'Library Overview'],
    tech: [
      { label: 'Python', icon: '/assets/icons/tech/python.svg' },
      { label: 'Jupyter', icon: '/assets/icons/tech/code.svg' }
    ],
    chromeTitle: 'Jupyter Python Notebook',
    statusPill: 'Python Core',
    statusColor: 'purple',
    visual: 'python'
  },
  {
    month: 4,
    scope: 'Shared · All 3 Tracks',
    scopeTone: 'shared',
    title: 'Data Analysis with Pandas & NumPy',
    kicker: 'MONTH 4 — DATA WRANGLING & EXPLORATORY DATA ANALYSIS',
    description:
      'Pandas Series/DataFrames, cleaning, filtering, grouping, merging, NumPy arrays/operations, and Exploratory Data Analysis (EDA).',
    skills: ['Pandas Series & DataFrames', 'Cleaning & Filtering', 'Grouping & Merging', 'NumPy Arrays', 'Exploratory Data Analysis (EDA)'],
    tech: [
      { label: 'Pandas', icon: '/assets/icons/tech/pandas.svg' },
      { label: 'NumPy', icon: '/assets/icons/tech/numpy.svg' },
      { label: 'Python', icon: '/assets/icons/tech/python.svg' }
    ],
    chromeTitle: 'Pandas & NumPy EDA',
    statusPill: 'EDA Verified',
    statusColor: 'cyan',
    visual: 'pandas'
  }
];

const TRACK_META = {
  5: {
    label: '5-Month Track',
    sub: 'Core + Power BI & Tableau',
    summary: 'Months 1–4 shared analytics core finished with interactive Power BI & Tableau business dashboards.'
  },
  7: {
    label: '7-Month Track',
    sub: 'Analytics + ETL & Gen AI',
    summary: 'Adds Matplotlib & Seaborn storytelling, deep Power BI & Tableau, plus ETL, Gen AI for Analytics & Capstone.'
  },
  9: {
    label: '9-Month Track',
    sub: 'Full Gen AI + Agentic AI',
    badge: 'Complete AI Track',
    summary: 'Our flagship path: shared core, Python viz, BI dashboards, Airflow/SSIS pipelines, Gen AI & Agentic AI capstone.'
  }
};

function getMonthsForTrack(track) {
  if (track === 5) {
    return [
      ...SHARED_MONTHS,
      {
        month: 5,
        scope: '5-Month Track Finale',
        scopeTone: 'track',
        title: 'Data Visualization with Power BI & Tableau',
        kicker: 'MONTH 5 — BUSINESS INTELLIGENCE & DASHBOARD FINALE',
        description:
          'Data modeling, DAX, interactive dashboards, Tableau visualizations, business dashboards.',
        skills: ['Data Modeling', 'DAX Formulas', 'Interactive Dashboards', 'Tableau Visualizations', 'Business Dashboards'],
        tech: [
          { label: 'Power BI', icon: '/assets/icons/tech/powerbi.svg' },
          { label: 'Tableau', icon: '/assets/icons/tech/tableau.svg' }
        ],
        chromeTitle: 'Power BI & Tableau BI Suite',
        statusPill: 'Track Capstone',
        statusColor: 'orange',
        visual: 'bi'
      }
    ];
  }

  const branchMonths56 = [
    {
      month: 5,
      scope: '7- & 9-Month Tracks',
      scopeTone: 'branch',
      title: 'Data Visualization (Matplotlib & Seaborn)',
      kicker: 'MONTH 5 — STATISTICAL VISUALIZATION & STORYTELLING',
      description:
        'Visualization principles, chart customization, statistical visualizations, storytelling with data.',
      skills: ['Visualization Principles', 'Chart Customization', 'Statistical Visualizations', 'Storytelling with Data'],
      tech: [
        { label: 'Python', icon: '/assets/icons/tech/python.svg' },
        { label: 'Pandas', icon: '/assets/icons/tech/pandas.svg' }
      ],
      chromeTitle: 'Matplotlib & Seaborn Plots',
      statusPill: 'Data Viz',
      statusColor: 'blue',
      visual: 'dataviz'
    },
    {
      month: 6,
      scope: '7- & 9-Month Tracks',
      scopeTone: 'branch',
      title: 'Power BI & Tableau (Interactive Dashboards)',
      kicker: 'MONTH 6 — ENTERPRISE BI MODELING & REPORTS',
      description:
        'Data modeling, DAX basics, interactive reports, Tableau basics to advanced visualizations, and real-world business dashboards.',
      skills: ['Data Modeling', 'DAX Basics', 'Interactive Reports', 'Tableau Basic to Advanced', 'Real-World Business Dashboards'],
      tech: [
        { label: 'Power BI', icon: '/assets/icons/tech/powerbi.svg' },
        { label: 'Tableau', icon: '/assets/icons/tech/tableau.svg' }
      ],
      chromeTitle: 'Interactive BI Dashboards',
      statusPill: 'BI Mastery',
      statusColor: 'cyan',
      visual: 'bi'
    }
  ];

  if (track === 7) {
    return [
      ...SHARED_MONTHS,
      ...branchMonths56,
      {
        month: 7,
        scope: '7-Month Track Finale',
        scopeTone: 'track',
        title: 'ETL, Gen AI for Analytics & Capstone Projects',
        kicker: 'MONTH 7 — PIPELINES, LLM TOOLS & PORTFOLIO FINALE',
        description:
          'ETL concepts, Airflow/SSIS basics, ChatGPT/prompt engineering/LLM tools, end-to-end project, portfolio building, and interview prep.',
        skills: ['ETL Concepts', 'Airflow / SSIS Basics', 'ChatGPT & Prompt Engineering', 'LLM Tools', 'End-to-End Project', 'Portfolio & Interview Prep'],
        tech: [
          { label: 'Gen AI', icon: '/assets/icons/tech/openai.svg' },
          { label: 'SQL', icon: '/assets/icons/tech/sql.svg' },
          { label: 'GitHub', icon: '/assets/icons/tech/github.svg' }
        ],
        chromeTitle: 'ETL + Gen AI Capstone',
        statusPill: 'Live Capstone',
        statusColor: 'orange',
        visual: 'genai'
      }
    ];
  }

  return [
    ...SHARED_MONTHS,
    ...branchMonths56,
    {
      month: 7,
      scope: '9-Month Track',
      scopeTone: 'ai',
      title: 'ETL & Data Pipelines (Airflow / SSIS Concepts)',
      kicker: 'MONTH 7 — PIPELINE DESIGN & AUTOMATION',
      description:
        'ETL concepts, Airflow/SSIS basics, pipeline design/automation, and an end-to-end data pipeline project.',
      skills: ['ETL Concepts', 'Airflow Basics', 'SSIS Basics', 'Pipeline Design & Automation', 'End-to-End Pipeline Project'],
      tech: [
        { label: 'SQL', icon: '/assets/icons/tech/sql.svg' },
        { label: 'Docker', icon: '/assets/icons/tech/docker.svg' },
        { label: 'AWS', icon: '/assets/icons/tech/aws.svg' }
      ],
      chromeTitle: 'Airflow & SSIS DAG Pipeline',
      statusPill: 'ETL Pipeline',
      statusColor: 'cyan',
      visual: 'etl'
    },
    {
      month: 8,
      scope: '9-Month Track',
      scopeTone: 'ai',
      title: 'Generative AI for Analytics',
      kicker: 'MONTH 8 — LLMS, PROMPTS & AI-POWERED INSIGHTS',
      description:
        'Intro to Gen AI and LLMs, prompt engineering for data analysis, using ChatGPT & AI tools for reports/insights/automation, and real-world mini projects.',
      skills: ['Intro to Gen AI & LLMs', 'Prompt Engineering', 'ChatGPT & AI Tools', 'Automated Reports & Insights', 'Real-World Mini Projects'],
      tech: [
        { label: 'Gen AI', icon: '/assets/icons/tech/openai.svg' },
        { label: 'LLMs', icon: '/assets/icons/tech/huggingface.svg' }
      ],
      chromeTitle: 'Gen AI Analytics Copilot',
      statusPill: 'Gen AI Lab',
      statusColor: 'purple',
      visual: 'genai'
    },
    {
      month: 9,
      scope: '9-Month Track Capstone',
      scopeTone: 'peak',
      title: 'Agentic AI, Capstone & Career Preparation',
      kicker: 'MONTH 9 — MULTI-AGENT WORKFLOWS, DEPLOYMENT & INTERVIEW PREP',
      description:
        'AI agents, multi-agent workflows, LangChain concepts, building automation agents for data tasks, end-to-end capstone project (Data Analytics + Gen AI + Agentic AI), deployment, portfolio building, and interview prep.',
      skills: ['AI Agents', 'Multi-Agent Workflows', 'LangChain Concepts', 'Automation Agents', 'Full Capstone & Deployment', 'Portfolio & Interview Prep'],
      tech: [
        { label: 'Agentic AI', icon: '/assets/icons/tech/openai.svg' },
        { label: 'HuggingFace', icon: '/assets/icons/tech/huggingface.svg' },
        { label: 'GitHub', icon: '/assets/icons/tech/github.svg' }
      ],
      chromeTitle: 'Multi-Agent AI Capstone',
      statusPill: 'Live Capstone',
      statusColor: 'orange',
      visual: 'agentic'
    }
  ];
}

export default function DataAnalyticsCurriculum() {
  const [selectedTrack, setSelectedTrack] = useState(9);
  const [activeMonth, setActiveMonth] = useState(1);
  const timelineRef = useRef(null);
  const spineRef = useRef(null);
  const progressBarRef = useRef(null);
  const endNodeRef = useRef(null);
  const isProgrammaticRef = useRef(false);
  const resetTimerRef = useRef(null);

  const months = useMemo(() => getMonthsForTrack(selectedTrack), [selectedTrack]);

  useEffect(() => {
    setActiveMonth(1);
    const timelineEl = timelineRef.current;
    const spineEl = spineRef.current;
    const progressEl = progressBarRef.current;
    const endEl = endNodeRef.current;
    if (!timelineEl || !spineEl) return;

    const getZones = () => Array.from(timelineEl.querySelectorAll('.timeline-stage-zone'));

    const calibrate = () => {
      const zones = getZones();
      const firstNode = zones[0]?.querySelector('.timeline-node-checkpoint');
      if (!firstNode || !endEl) return;
      const cRect = timelineEl.getBoundingClientRect();
      const fRect = firstNode.getBoundingClientRect();
      const eRect = endEl.getBoundingClientRect();
      const startY = fRect.top + fRect.height / 2 - cRect.top;
      const endY = eRect.top + eRect.height / 2 - cRect.top;
      spineEl.style.top = `${startY}px`;
      spineEl.style.height = `${Math.max(0, endY - startY)}px`;
      spineEl.style.bottom = 'auto';
    };

    const updateOnScroll = () => {
      const zones = getZones();
      if (!zones.length) return;
      const vh = window.innerHeight || 800;
      const center = vh * 0.5;
      const sRect = spineEl.getBoundingClientRect();

      if (sRect.height > 0 && progressEl) {
        const ratio = Math.min(1, Math.max(0, (center - sRect.top) / sRect.height));
        progressEl.style.height = `${(ratio * 100).toFixed(1)}%`;
      }

      if (isProgrammaticRef.current) return;

      let bestMonth = 1;
      let minDist = Infinity;
      zones.forEach((zone) => {
        const r = zone.getBoundingClientRect();
        const zCenter = r.top + r.height / 2;
        const d = Math.abs(zCenter - center);
        if (d < minDist) {
          minDist = d;
          bestMonth = Number(zone.dataset.stage) || 1;
        }
      });
      setActiveMonth(bestMonth);
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        updateOnScroll();
        ticking = false;
      });
    };

    const onResize = () => {
      calibrate();
      updateOnScroll();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    calibrate();
    updateOnScroll();
    const t1 = setTimeout(onResize, 120);
    const t2 = setTimeout(onResize, 450);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(resetTimerRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [selectedTrack]);

  const jumpToMonth = (monthNum) => {
    setActiveMonth(monthNum);
    const el = document.getElementById(`da-month-zone-${selectedTrack}-${monthNum}`);
    if (!el) return;
    isProgrammaticRef.current = true;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => {
      isProgrammaticRef.current = false;
    }, 800);
  };

  return (
    <>
      <section className="curriculum-section" id="curriculum" data-theme="bright">
        <div className="container curriculum-container">
          <div className="section-head curriculum-section-head">
            <div className="section-tag-pill">
              <span className="pill-dot"></span>
              <span>MONTH-BY-MONTH CURRICULUM</span>
            </div>
            <h2 className="curriculum-main-title">Month-by-Month Curriculum Breakdown</h2>
            <p className="curriculum-main-subtitle">
              Months 1–4 are shared across all three tracks. Choose the 5-, 7-, or 9-month track to explore each month&rsquo;s skills, tools, and capstone.
            </p>
            <div className="curriculum-interaction-hint">
              <span className="hint-mouse-icon" aria-hidden="true">
                <span className="hint-mouse-wheel"></span>
              </span>
              <span>Scroll to illuminate all {selectedTrack} months</span>
            </div>
          </div>

          <div className="da-track-switcher-wrap">
            <div className="da-track-tabs" role="tablist" aria-label="Select Data Analytics course track">
              {[5, 7, 9].map((track) => {
                const meta = TRACK_META[track];
                const isSelected = selectedTrack === track;
                return (
                  <button
                    key={track}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`da-track-tab${isSelected ? ' is-active' : ''}`}
                    onClick={() => setSelectedTrack(track)}
                  >
                    {meta.badge && <span className="da-track-badge">{meta.badge}</span>}
                    <span className="da-track-tab-title">{meta.label}</span>
                    <span className="da-track-tab-sub">{meta.sub}</span>
                  </button>
                );
              })}
            </div>

            <div className="da-track-summary">
              <div className="da-track-summary-left">
                <span className="da-track-pill">{selectedTrack} Months Total</span>
                <p className="da-track-summary-text">{TRACK_META[selectedTrack].summary}</p>
              </div>
              <div className="da-track-meter" aria-label="Month selector">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((m) => {
                  const included = m <= selectedTrack;
                  const isCurrent = included && activeMonth === m;
                  return (
                    <button
                      key={m}
                      type="button"
                      disabled={!included}
                      className={`da-meter-pill${included ? ' is-included' : ''}${isCurrent ? ' is-current' : ''}${m >= 7 && included ? ' is-ai' : ''}${m === selectedTrack ? ' is-finale' : ''}`}
                      onClick={() => included && jumpToMonth(m)}
                      aria-label={included ? `Jump to Month ${m}` : `Month ${m} not in ${selectedTrack}-month track`}
                    >
                      M{m}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div
            className="curriculum-timeline"
            id="curriculumTimeline"
            ref={timelineRef}
            key={`track-${selectedTrack}`}
            aria-label={`${selectedTrack}-Month Curriculum Progression Timeline`}
          >
            <div className="timeline-spine" id="timelineSpine" ref={spineRef} aria-hidden="true">
              <div className="timeline-track-inactive"></div>
              <div className="timeline-track-progress" id="timelineProgressBar" ref={progressBarRef}>
                <div className="timeline-head-beacon"></div>
              </div>
            </div>

            {months.map((item, idx) => {
              const isOdd = (idx + 1) % 2 !== 0;
              const isActive = activeMonth === item.month;
              const isCompleted = activeMonth > item.month;
              const numStr = String(item.month).padStart(2, '0');

              const textCol = (
                <div className="stage-col stage-text-col">
                  <div className="stage-text-card da-month-text-card">
                    <div className="da-month-header-row">
                      <span className="stage-big-number">{numStr}</span>
                      <span className={`da-scope-badge tone-${item.scopeTone}`}>{item.scope}</span>
                    </div>
                    <h3 className="panel-stage-title">
                      Month {item.month} — {item.title}
                    </h3>
                    <div className="panel-milestone-kicker">• {item.kicker}</div>
                    <p className="panel-stage-description">{item.description}</p>

                    <div className="stage-skills-list">
                      {item.skills.map((skill) => (
                        <span key={skill} className="skill-chip">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="panel-tech-strip">
                      <span className="tech-strip-label">Core Technologies:</span>
                      <div className="tech-badges-list">
                        {item.tech.map((t) => (
                          <div key={t.label} className="tech-badge">
                            <img src={t.icon} alt={t.label} width="18" height="18" loading="lazy" />
                            <span>{t.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );

              const visualCol = (
                <div className="stage-col stage-visual-col">
                  <div className="stage-picture-card stage-visual-card">
                    <div className="card-chrome-header">
                      <div className="window-controls">
                        <span className="ctrl-dot dot-close"></span>
                        <span className="ctrl-dot dot-min"></span>
                        <span className="ctrl-dot dot-max"></span>
                      </div>
                      <div className="card-chrome-title">{item.chromeTitle}</div>
                      <div className={`card-status-pill ${item.statusColor}`}>{item.statusPill}</div>
                    </div>
                    <div className="card-media-wrap da-mock-wrap">
                      <CurriculumVisualMockup variant={item.visual} />
                    </div>
                  </div>
                </div>
              );

              return (
                <div
                  key={`${selectedTrack}-${item.month}`}
                  className={`timeline-stage-zone da-month-zone${isActive ? ' is-active' : ''}`}
                  id={`da-month-zone-${selectedTrack}-${item.month}`}
                  data-stage={item.month}
                  onMouseEnter={() => setActiveMonth(item.month)}
                >
                  <div className="timeline-node-wrapper">
                    <button
                      type="button"
                      className={`timeline-node-checkpoint${isActive ? ' is-active' : ''}${isCompleted ? ' is-completed' : ''}`}
                      onClick={() => jumpToMonth(item.month)}
                      aria-label={`Jump to Month ${item.month}: ${item.title}`}
                    >
                      <span className="checkpoint-halo"></span>
                      <span className="checkpoint-core"></span>
                    </button>
                  </div>

                  <div className={`stage-row ${isOdd ? 'stage-row-odd' : 'stage-row-even'}`}>
                    {isOdd ? (
                      <>
                        {textCol}
                        {visualCol}
                      </>
                    ) : (
                      <>
                        {visualCol}
                        {textCol}
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="timeline-end-node-wrapper" aria-hidden="true">
              <div className="timeline-end-node" ref={endNodeRef}>
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span className="end-node-label">
                {selectedTrack} MONTHS COMPLETED — READY FOR DATA ANALYST ROLES
              </span>
            </div>
          </div>

          <div className="curriculum-bottom-milestone-card">
            <div className="milestone-content">
              <span className="milestone-kicker">Free 1-on-1 Roadmap Consultation</span>
              <h3 className="milestone-title">Not Sure Between 5, 7, or 9 Months?</h3>
              <p className="milestone-desc">
                Visit our M.P. Nagar campus for a personalized counselling session. We&rsquo;ll map your background directly to the ideal Data Analytics, Gen AI, or Agentic AI track.
              </p>
            </div>
            <div className="milestone-actions">
              <a href="#counselling-form" className="btn btn-primary" data-track-cta="curriculum_milestone_book">
                <span>Book Free Counselling Visit</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
              <a href={`tel:${SITE_CONFIG.phone}`} className="btn btn-outline" data-track-cta="curriculum_milestone_call">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Call: +91 78800 03127</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="seam-horizon-divider seam-bright-to-dark" aria-hidden="true">
        <svg className="seam-horizon-svg" viewBox="0 0 1440 96" preserveAspectRatio="none" fill="none">
          <path className="seam-dark-fill" d="M 0,28 Q 720,86 1440,28 L 1440,96 L 0,96 Z" fill="#07090E" />
          <path className="seam-energy-rim" d="M 0,28 Q 720,86 1440,28" stroke="#FF7A00" strokeWidth="2.5" strokeLinecap="round" />
        </svg>

        <div className="seam-conduit-hub">
          <div className="conduit-spine-stem"></div>
          <div className="conduit-chip">
            <span className="conduit-dot pulse"></span>
            <span className="conduit-tag">TRANSITION TO PRACTICE</span>
            <span className="conduit-sep">•</span>
            <span className="conduit-title">How You Learn In The Lab</span>
            <svg className="conduit-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
