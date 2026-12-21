import Link from 'next/link';
import CurriculumTimelineController from '@/components/courses/CurriculumTimelineController';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function DataAnalyticsCurriculum() {
  return (
    <>
      <section className="curriculum-section" id="curriculum" data-theme="bright">
  <div className="container curriculum-container">
    
    
    <div className="section-head curriculum-section-head">
      <div className="section-tag-pill">
        <span className="pill-dot"></span>
        <span>STRUCTURED LEARNING PATH</span>
      </div>
      <h2 className="curriculum-main-title">Structured 5-Stage Mastery Flow</h2>
      <p className="curriculum-main-subtitle">
        A structured learning flow from raw spreadsheet data wrangling to automated cloud-published business intelligence dashboards.
      </p>
      <div className="curriculum-interaction-hint">
        <span className="hint-mouse-icon" aria-hidden="true">
          <span className="hint-mouse-wheel"></span>
        </span>
        <span>Scroll to explore the 5 stages</span>
      </div>
    </div>

    
    <div className="curriculum-timeline" id="curriculumTimeline" aria-label="Curriculum Progression Timeline">
      
      
      <div className="timeline-spine" id="timelineSpine" aria-hidden="true">
        <div className="timeline-track-inactive"></div>
        <div className="timeline-track-progress" id="timelineProgressBar">
          <div className="timeline-head-beacon"></div>
        </div>
      </div>

      
      <div className="timeline-stage-zone is-active" id="stage-zone-1" data-stage="1">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint is-active" data-target-stage="1" aria-label="Jump to Stage 1: Excel &amp; Power Query">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">01</div>
              <h3 className="panel-stage-title">Advanced Excel &amp; Power Query</h3>
              <div className="panel-milestone-kicker">• WEEKS 1–3 — FOUNDATIONAL SPREADSHEETS &amp; ETL MILESTONE</div>
              <p className="panel-stage-description">
                Clean, merge, and transform messy real-world corporate records into structured analytical tables using modern lookup functions, Pivot Tables, and automated Power Query ETL.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">XLOOKUP &amp; Dynamic Formulas</span>
                <span className="skill-chip">Power Query Automated ETL</span>
                <span className="skill-chip">Pivot Tables &amp; Slicers</span>
                <span className="skill-chip">Data Validation &amp; Modeling</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/excel.svg" alt="Excel" width="18" height="18" loading="lazy" />
                    <span>Excel</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/excel.svg" alt="Power Query" width="18" height="18" loading="lazy" />
                    <span>Power Query</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/sql.svg" alt="Data Modeling" width="18" height="18" loading="lazy" />
                    <span>Data Models</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 1 Output: Automated Financial &amp; Sales Model</div>
                <div className="card-status-pill green">Verified Model</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage1-frontend-ui.jpg" alt="Stage 1 Financial &amp; Sales Dashboard" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-2" data-stage="2">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="2" aria-label="Jump to Stage 2: SQL Querying">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-even">
          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 2 Output: Relational Schema &amp; Multi-Table Queries</div>
                <div className="card-status-pill blue">SQL Engine</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage3-database-schema.jpg" alt="Stage 2 Relational Database Schema" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">02</div>
              <h3 className="panel-stage-title">Relational SQL &amp; Query Mastery</h3>
              <div className="panel-milestone-kicker">• WEEKS 4–7 — DATABASE EXTRACTION MILESTONE</div>
              <p className="panel-stage-description">
                Extract, filter, and aggregate millions of rows from enterprise relational databases with multi-table JOINs, subqueries, CTEs, and analytical window functions.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">Complex Multi-Table JOINs</span>
                <span className="skill-chip">GROUP BY &amp; Aggregations</span>
                <span className="skill-chip">Common Table Expressions (CTEs)</span>
                <span className="skill-chip">Window Functions (RANK, DENSE_RANK)</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/sql.svg" alt="SQL" width="18" height="18" loading="lazy" />
                    <span>SQL</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/postgresql.svg" alt="PostgreSQL" width="18" height="18" loading="lazy" />
                    <span>PostgreSQL</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/sql.svg" alt="MySQL" width="18" height="18" loading="lazy" />
                    <span>MySQL</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-3" data-stage="3">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="3" aria-label="Jump to Stage 3: Python Analytics">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">03</div>
              <h3 className="panel-stage-title">Python Wrangling &amp; Exploratory Analysis</h3>
              <div className="panel-milestone-kicker">• WEEKS 8–11 — PYTHON &amp; EDA DATA SCIENCE MILESTONE</div>
              <p className="panel-stage-description">
                Harness Pandas and NumPy for automated data cleansing, feature transformations, statistical summary metrics, and visual distribution mapping with Matplotlib and Seaborn.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">Pandas DataFrames &amp; Series</span>
                <span className="skill-chip">NumPy Vectorized Calculations</span>
                <span className="skill-chip">Missing Data &amp; Outlier Imputation</span>
                <span className="skill-chip">Matplotlib &amp; Seaborn Charts</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/python.svg" alt="Python" width="18" height="18" loading="lazy" />
                    <span>Python</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/pandas.svg" alt="Pandas" width="18" height="18" loading="lazy" />
                    <span>Pandas</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/numpy.svg" alt="NumPy" width="18" height="18" loading="lazy" />
                    <span>NumPy</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 3 Output: Exploratory Data Analysis on 100K+ Rows</div>
                <div className="card-status-pill purple">EDA Verified</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage2-backend-architecture.jpg" alt="Stage 3 Python EDA Pipeline" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-4" data-stage="4">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="4" aria-label="Jump to Stage 4: Power BI">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-even">
          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 4 Output: Enterprise Operations &amp; Revenue KPI Dashboard</div>
                <div className="card-status-pill cyan">Power BI Ready</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage4-devops-ci-cd.jpg" alt="Stage 4 Power BI Modeling Pipeline" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">04</div>
              <h3 className="panel-stage-title">Power BI, DAX &amp; Interactive Dashboards</h3>
              <div className="panel-milestone-kicker">• WEEKS 12–14 — BUSINESS INTELLIGENCE MILESTONE</div>
              <p className="panel-stage-description">
                Design star schemas, write robust DAX calculated columns and measures, and build interactive drill-through reports published to Power BI Cloud Service.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">Star Schema &amp; Data Relationships</span>
                <span className="skill-chip">DAX Measures &amp; Time Intelligence</span>
                <span className="skill-chip">Drill-Through Reports &amp; Slicers</span>
                <span className="skill-chip">Power BI Service Publishing</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/powerbi.svg" alt="Power BI" width="18" height="18" loading="lazy" />
                    <span>Power BI</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/sql.svg" alt="DAX" width="18" height="18" loading="lazy" />
                    <span>DAX</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/excel.svg" alt="Data Modeling" width="18" height="18" loading="lazy" />
                    <span>Star Schema</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-5" data-stage="5">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="5" aria-label="Jump to Stage 5: Tableau &amp; Capstones">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">05</div>
              <h3 className="panel-stage-title">Tableau &amp; Executive Data Storytelling</h3>
              <div className="panel-milestone-kicker">• WEEKS 15–16 — EXECUTIVE VISUALIZATION CAPSTONE</div>
              <p className="panel-stage-description">
                Deliver complete, multi-page analytical capstones in Tableau with geographical heatmaps, executive storytelling dashboards, and verified GitHub &amp; portfolio presentation.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">Tableau Visual Storyboards</span>
                <span className="skill-chip">Geographical Mapping &amp; Heatmaps</span>
                <span className="skill-chip">Executive KPI Summaries</span>
                <span className="skill-chip">Public Analytics Portfolio</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/tableau.svg" alt="Tableau" width="18" height="18" loading="lazy" />
                    <span>Tableau</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/powerbi.svg" alt="Power BI" width="18" height="18" loading="lazy" />
                    <span>Power BI</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/python.svg" alt="Python" width="18" height="18" loading="lazy" />
                    <span>Python</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/git.svg" alt="Portfolio" width="18" height="18" loading="lazy" />
                    <span>Portfolio</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-visual-col">
            <div className="stage-picture-card stage-visual-card">
              <div className="card-chrome-header">
                <div className="window-controls">
                  <span className="ctrl-dot dot-close"></span>
                  <span className="ctrl-dot dot-min"></span>
                  <span className="ctrl-dot dot-max"></span>
                </div>
                <div className="card-chrome-title">Stage 5 Output: Multi-Channel Customer Churn &amp; LTV Dashboard</div>
                <div className="card-status-pill orange">Live Capstone</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage5-fullstack-capstone.jpg" alt="Stage 5 Tableau Analytics Capstone" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-end-node-wrapper" aria-hidden="true">
        <div className="timeline-end-node">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <span className="end-node-label">5 STAGES COMPLETED — READY FOR DATA ANALYST ROLES</span>
      </div>

    </div>

    
    <div className="curriculum-bottom-milestone-card">
      <div className="milestone-content">
        <span className="milestone-kicker">Free 1-on-1 Roadmap Consultation</span>
        <h3 className="milestone-title">Ready to Master All 5 Data Stages?</h3>
        <p className="milestone-desc">
          Schedule a personalized counselling session at our M.P. Nagar campus. We'll map your current analytical background directly to this data analytics syllabus.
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
        <a href="tel:+917880003127" className="btn btn-outline" data-track-cta="curriculum_milestone_call">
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
    <path className="seam-dark-fill" d="M 0,28 Q 720,86 1440,28 L 1440,96 L 0,96 Z" fill="#07090E"/>
    <path className="seam-energy-rim" d="M 0,28 Q 720,86 1440,28" stroke="#FF7A00" strokeWidth="2.5" strokeLinecap="round"/>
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
      <CurriculumTimelineController />
    </>
  );
}
