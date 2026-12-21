import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function DataAnalyticsAudience() {
  return (
    <>
      <section className="audience-section" id="audience">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill">Personalized Learning Paths</span>
        <h2>Who Is This Course For?</h2>
        <p>Explore the right learning path based on your current background and data analytics career goals.</p>
      </div>

      <div className="audience-grid">
        
        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
              <path d="M6 12v5c3 3 9 3 12 0v-5" />
            </svg>
          </div>
          <span className="audience-badge">College Students</span>
          <h3>CS / IT / BCA Students</h3>
          <p>Overcome textbook database theory. Master complex SQL queries, database indexing, and interactive Power BI dashboards during your semester.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Minor &amp; Major Project Support</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Flexible Morning &amp; Evening Batches</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Power BI Portfolio Creation</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <span className="audience-badge">Commerce &amp; BBA</span>
          <h3>Commerce &amp; Finance Grads</h3>
          <p>Leverage your business and accounting instincts into high-growth Data Analyst &amp; Business Intelligence Consultant roles.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Financial &amp; KPI Modeling</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Zero Heavy Coding Required</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Corporate Report Automation</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </div>
          <span className="audience-badge">Job Seekers</span>
          <h3>Recent Graduates</h3>
          <p>Graduated with a degree but missing hands-on corporate analytical skills? Build end-to-end dashboards using SQL, Python, and Power BI.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Technical SQL Interview Desk</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> 5+ Production Ready Dashboards</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Resume &amp; Profile Alignment</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="12 2 2 7 12 12 22 7 12 2" />
              <polyline points="2 17 12 22 22 17" />
              <polyline points="2 12 12 17 22 12" />
            </svg>
          </div>
          <span className="audience-badge">Skill Upgrade</span>
          <h3>Excel &amp; Ops Specialists</h3>
          <p>Tired of slow manual spreadsheets and repetitive reporting? Transition to automated SQL pipelines, Power Query ETL, and dynamic Power BI.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Advanced Power Query &amp; DAX</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Automated Business Workflows</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Executive Presentation Skills</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
              <polyline points="17 6 23 6 23 12" />
            </svg>
          </div>
          <span className="audience-badge">Career Switchers</span>
          <h3>Career Switchers to Tech</h3>
          <p>Looking to transition into analytics from non-tech, sales, or operations roles with step-by-step practical guidance and transparent milestones.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Zero Prior Coding Required</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Daily Mentor Availability</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Structured Industry Roadmap</li>
          </ul>
        </div>

      </div>

      <div className="audience-cta-box">
        <a href="#counselling-form" className="btn btn-primary btn-lg btn-magnetic" data-track-cta="audience_check_eligibility">
          <span>Check Eligibility</span>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </a>
      </div>

    </div>
  </section>
    </>
  );
}
