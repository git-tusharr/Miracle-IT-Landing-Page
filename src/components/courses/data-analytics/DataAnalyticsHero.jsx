'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function DataAnalyticsHero() {
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const interval = setInterval(() => {
      setActiveCardIndex((prev) => (prev + 1) % 5);
    }, 3400);
    return () => clearInterval(interval);
  }, [isHovered]);

  const prevCard = () => setActiveCardIndex((prev) => (prev - 1 + 5) % 5);
  const nextCard = () => setActiveCardIndex((prev) => (prev + 1) % 5);

  return (
    <>
      <section className="course-hero-section" id="overview">
    
    <div className="hero-ambient-orb hero-orb-indigo" aria-hidden="true"></div>
    <div className="hero-ambient-orb hero-orb-cyan" aria-hidden="true"></div>
    <div className="hero-tech-backdrop" aria-hidden="true">
      <div className="hero-grid-matrix"></div>
      <div className="hero-atmospheric-glow"></div>
    </div>

    <div className="container hero-container">
      <div className="course-hero-layout">
        
        
        <div className="course-hero-left">
          
          
          <div className="hero-tag">
            <span className="pulsing-dot" aria-hidden="true"></span>
            <span className="hero-tag-text">DATA ANALYTICS &amp; BUSINESS INTELLIGENCE</span>
          </div>

          
          <h1 className="course-hero-title">
            <span className="hero-title-lead">Data Analytics &amp; Data Science</span>
            <span className="hero-title-highlight">Course in Bhopal</span>
          </h1>

          
          <h2 className="course-hero-subtitle">
            Turn Raw Business Data into High-Impact Decisions
          </h2>

          <p className="course-hero-desc">
            Master advanced Excel &amp; Power Query, SQL databases, Python exploratory data analysis, Power BI business intelligence, and Tableau dashboards with hands-on workstation practice in M.P. Nagar.
          </p>

          
          <div className="course-hero-cta-group">
            <a href="#counselling-form" className="btn btn-primary btn-lg hero-main-btn btn-magnetic" data-track-cta="hero_book_visit">
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>Book Free Career Counselling Visit</span>
              <span className="btn-shimmer" aria-hidden="true"></span>
            </a>

            <a href="#curriculum" className="btn btn-secondary btn-lg hero-secondary-btn" data-track-cta="hero_explore_curriculum">
              <span>Explore Curriculum</span>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </a>
          </div>

          
          <div className="hero-stats-row">
            <div className="hero-stat-item">
              <span className="hero-stat-val">3 - 5 <span className="accent">Mo</span></span>
              <span className="hero-stat-label">Verified Duration</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-val">100<span className="accent">%</span></span>
              <span className="hero-stat-label">Lab Practice</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-val">5<span className="accent">+</span></span>
              <span className="hero-stat-label">Live Dashboards</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-val">1 : 1</span>
              <span className="hero-stat-label">Daily Mentorship</span>
            </div>
          </div>

        </div>

        
        <div className="course-hero-right" aria-label="Interactive Data Analytics Technology Stacks">
          
          <div
            className="hero-floating-stage"
            id="heroFloatingStage"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            
            
            <div className="floating-ambient-auras" aria-hidden="true">
              <div className="stage-orb orb-primary"></div>
              <div className="stage-orb orb-secondary"></div>
            </div>

            
            <div className="stage-header-badge">
              <span className="badge-sparkle">⚡</span>
              <span className="badge-text">5 In-Demand Data &amp; BI Tools</span>
              <span className="badge-sub-dot">●</span>
              <span className="badge-sub-label">Click any card to spotlight</span>
            </div>

            
            <div className="floating-cards-track" id="floatingCardsTrack">

              
              <div
                className={`floating-card card-theme-excel pos-${(0 - activeCardIndex + 5) % 5}`}
                data-index="0"
                data-tech="excel"
                role="button"
                tabIndex={0}
                aria-label="Advanced Excel Card"
                onClick={() => setActiveCardIndex(0)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveCardIndex(0); } }}
              >
                <div className="card-float-wrapper">
                  <div className="card-glow-edge" aria-hidden="true"></div>
                  <div className="card-top-pill">
                    <span className="pill-dot" aria-hidden="true"></span>
                    <span className="pill-label">EXCEL</span>
                  </div>
                  <div className="card-logo-box">
                    <div className="logo-ambient-aura" aria-hidden="true"></div>
                    <img src="/assets/icons/tech/excel.svg" alt="Excel Logo" width="66" height="66" loading="eager" />
                  </div>
                  <div className="card-body-meta">
                    <h3 className="card-tech-title">Excel &amp; Power Query</h3>
                    <span className="card-tech-role">Spreadsheet Analytics</span>
                    <p className="card-tech-frameworks">XLOOKUP • Pivot Tables • Data Models</p>
                  </div>
                </div>
              </div>

              
              <div
                className={`floating-card card-theme-sql pos-${(1 - activeCardIndex + 5) % 5}`}
                data-index="1"
                data-tech="sql"
                role="button"
                tabIndex={0}
                aria-label="SQL Databases Card"
                onClick={() => setActiveCardIndex(1)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveCardIndex(1); } }}
              >
                <div className="card-float-wrapper">
                  <div className="card-glow-edge" aria-hidden="true"></div>
                  <div className="card-top-pill">
                    <span className="pill-dot" aria-hidden="true"></span>
                    <span className="pill-label">SQL</span>
                  </div>
                  <div className="card-logo-box">
                    <div className="logo-ambient-aura" aria-hidden="true"></div>
                    <img src="/assets/icons/tech/sql.svg" alt="SQL Logo" width="66" height="66" loading="eager" />
                  </div>
                  <div className="card-body-meta">
                    <h3 className="card-tech-title">SQL Queries</h3>
                    <span className="card-tech-role">Database Extraction</span>
                    <p className="card-tech-frameworks">Complex Joins • CTEs • Window Funcs</p>
                  </div>
                </div>
              </div>

              
              <div
                className={`floating-card card-theme-python pos-${(2 - activeCardIndex + 5) % 5}`}
                data-index="2"
                data-tech="python"
                role="button"
                tabIndex={0}
                aria-label="Python & Pandas Card"
                onClick={() => setActiveCardIndex(2)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveCardIndex(2); } }}
              >
                <div className="card-float-wrapper">
                  <div className="card-glow-edge" aria-hidden="true"></div>
                  <div className="card-top-pill">
                    <span className="pill-dot" aria-hidden="true"></span>
                    <span className="pill-label">PYTHON</span>
                  </div>
                  <div className="card-logo-box">
                    <div className="logo-ambient-aura" aria-hidden="true"></div>
                    <img src="/assets/icons/tech/python.svg" alt="Python Logo" width="66" height="66" loading="eager" />
                  </div>
                  <div className="card-body-meta">
                    <h3 className="card-tech-title">Python &amp; Pandas</h3>
                    <span className="card-tech-role">Data Wrangling &amp; EDA</span>
                    <p className="card-tech-frameworks">NumPy • Matplotlib • Seaborn</p>
                  </div>
                </div>
              </div>

              
              <div
                className={`floating-card card-theme-powerbi pos-${(3 - activeCardIndex + 5) % 5}`}
                data-index="3"
                data-tech="powerbi"
                role="button"
                tabIndex={0}
                aria-label="Power BI Card"
                onClick={() => setActiveCardIndex(3)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveCardIndex(3); } }}
              >
                <div className="card-float-wrapper">
                  <div className="card-glow-edge" aria-hidden="true"></div>
                  <div className="card-top-pill">
                    <span className="pill-dot" aria-hidden="true"></span>
                    <span className="pill-label">POWER BI</span>
                  </div>
                  <div className="card-logo-box">
                    <div className="logo-ambient-aura" aria-hidden="true"></div>
                    <img src="/assets/icons/tech/powerbi.svg" alt="Power BI Logo" width="66" height="66" loading="eager" />
                  </div>
                  <div className="card-body-meta">
                    <h3 className="card-tech-title">Power BI</h3>
                    <span className="card-tech-role">Business Intelligence</span>
                    <p className="card-tech-frameworks">DAX Measures • Star Schema • KPIs</p>
                  </div>
                </div>
              </div>

              
              <div
                className={`floating-card card-theme-tableau pos-${(4 - activeCardIndex + 5) % 5}`}
                data-index="4"
                data-tech="tableau"
                role="button"
                tabIndex={0}
                aria-label="Tableau Card"
                onClick={() => setActiveCardIndex(4)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveCardIndex(4); } }}
              >
                <div className="card-float-wrapper">
                  <div className="card-glow-edge" aria-hidden="true"></div>
                  <div className="card-top-pill">
                    <span className="pill-dot" aria-hidden="true"></span>
                    <span className="pill-label">TABLEAU</span>
                  </div>
                  <div className="card-logo-box">
                    <div className="logo-ambient-aura" aria-hidden="true"></div>
                    <img src="/assets/icons/tech/tableau.svg" alt="Tableau Logo" width="66" height="66" loading="eager" />
                  </div>
                  <div className="card-body-meta">
                    <h3 className="card-tech-title">Tableau</h3>
                    <span className="card-tech-role">Visual Storytelling</span>
                    <p className="card-tech-frameworks">Interactive Stories • Geo Maps • BI</p>
                  </div>
                </div>
              </div>

            </div>

            
            <div className="stage-swap-controls" aria-label="Technology Stack Switcher">
              <button type="button" className="swap-arrow-btn prev-btn" id="heroSwapPrev" aria-label="Previous Technology" onClick={prevCard}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6" /></svg>
              </button>
              <div className="swap-indicators" id="heroSwapIndicators">
                <button type="button" className={`swap-dot ${activeCardIndex === 0 ? 'active' : ''}`} data-target="0" aria-label="Spotlight Excel" aria-pressed={activeCardIndex === 0} onClick={() => setActiveCardIndex(0)}></button>
                <button type="button" className={`swap-dot ${activeCardIndex === 1 ? 'active' : ''}`} data-target="1" aria-label="Spotlight SQL" aria-pressed={activeCardIndex === 1} onClick={() => setActiveCardIndex(1)}></button>
                <button type="button" className={`swap-dot ${activeCardIndex === 2 ? 'active' : ''}`} data-target="2" aria-label="Spotlight Python" aria-pressed={activeCardIndex === 2} onClick={() => setActiveCardIndex(2)}></button>
                <button type="button" className={`swap-dot ${activeCardIndex === 3 ? 'active' : ''}`} data-target="3" aria-label="Spotlight Power BI" aria-pressed={activeCardIndex === 3} onClick={() => setActiveCardIndex(3)}></button>
                <button type="button" className={`swap-dot ${activeCardIndex === 4 ? 'active' : ''}`} data-target="4" aria-label="Spotlight Tableau" aria-pressed={activeCardIndex === 4} onClick={() => setActiveCardIndex(4)}></button>
              </div>
              <button type="button" className="swap-arrow-btn next-btn" id="heroSwapNext" aria-label="Next Technology" onClick={nextCard}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6" /></svg>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  </section>
    </>
  );
}
