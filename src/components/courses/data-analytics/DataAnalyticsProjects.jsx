import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function DataAnalyticsProjects() {
  return (
    <>
      <section className="projects-section" id="projects">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill">Practical Competence</span>
        <h2>Build With Real Business Datasets</h2>
        <p>Proof of practical competence. Clean, model, and publish real data analytics dashboards on your live portfolio.</p>
      </div>

      <div className="projects-grid">
        
        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/project-development.webp" alt="E-Commerce Sales Analytics Project at Miracle IT" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Live BI Dashboard</span>
            </span>
            <span className="project-type-tag">Power BI + SQL</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">MarketPulse — E-Commerce Sales &amp; Profitability Dashboard</h3>
            <p className="project-desc">
              Comprehensive sales performance tracking, region-wise profit margins, return rate analysis, and customer cohort repeat-purchase rates across 500K+ transaction records.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Star schema database modeling, complex DAX measures (YTD, MTD, YoY growth), multi-table SQL queries, and interactive drill-down slicers.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">Power BI</span>
              <span className="tech-chip highlight">SQL</span>
              <span className="tech-chip highlight">DAX</span>
              <span className="tech-chip highlight">Power Query</span>
              <span className="tech-chip">Excel</span>
            </div>
          </div>
        </div>

        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/computer-lab.webp" alt="Financial Risk Analysis in Bhopal Lab" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Python Analytics Capstone</span>
            </span>
            <span className="project-type-tag">Python + EDA</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">FinTrack — Bank Loan Default &amp; Credit Risk Analysis</h3>
            <p className="project-desc">
              Financial risk evaluation notebook identifying customer delinquency probability, debt-to-income ratio correlations, and demographic trends across commercial lending portfolios.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Data cleansing with Pandas, statistical outlier filtering, correlation matrix heatmaps, and Matplotlib executive distribution charts.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">Python</span>
              <span className="tech-chip highlight">Pandas</span>
              <span className="tech-chip highlight">NumPy</span>
              <span className="tech-chip highlight">Seaborn</span>
              <span className="tech-chip">Matplotlib</span>
            </div>
          </div>
        </div>

        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/classroom.webp" alt="Healthcare Analytics Dashboard at Miracle IT" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Executive Storyboard</span>
            </span>
            <span className="project-type-tag">Tableau + SQL</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">HealthScope — Hospital Operations &amp; Bed Allocation Tracker</h3>
            <p className="project-desc">
              Healthcare operations dashboard monitoring patient admission wait times, ER department throughput, ICU bed occupancy, and physician resource allocation.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Geographic maps, interactive dashboard actions, calculated fields, parameter controls, and executive data storytelling.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">Tableau</span>
              <span className="tech-chip highlight">SQL</span>
              <span className="tech-chip highlight">Excel</span>
              <span className="tech-chip highlight">Data Storytelling</span>
              <span className="tech-chip">Git / Portfolio</span>
            </div>
          </div>
        </div>

      </div>

      <div style={{ textAlign: 'center' }}>
        <a href="#counselling-form" className="btn btn-secondary btn-lg" data-track-cta="projects_discuss">
          <span>Discuss Projects</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          </svg>
        </a>
      </div>

    </div>
  </section>
    </>
  );
}
