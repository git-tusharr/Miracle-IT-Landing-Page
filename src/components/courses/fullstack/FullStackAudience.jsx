import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function FullStackAudience() {
  return (
    <>
      <section className="audience-section" id="audience">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill">Personalized Learning Paths</span>
        <h2>Who Is This Course For?</h2>
        <p>Explore the right learning path based on your current background and software career goal.</p>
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
          <h3>CS / IT Students</h3>
          <p>Overcome textbook theory. Build industry-grade React and Node.js applications during your semester to gain a competitive advantage.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Minor &amp; Major Project Support</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Flexible Morning &amp; Evening Batches</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> GitHub Portfolio Creation</li>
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
          <p>Graduated with a degree but feeling underprepared for full-stack developer technical rounds? Master real-world system architecture.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Technical Mock Interview Desk</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> 5+ Production Ready Capstones</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Resume &amp; Profile Alignment</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 14 14" />
            </svg>
          </div>
          <span className="audience-badge">Zero Experience</span>
          <h3>Beginners in Web Dev</h3>
          <p>Curious about building modern web applications but not sure where to start? Begin with structured logic and clean programming foundations.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Zero Prior Coding Required</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Step-by-Step Logic Mentoring</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Hands-On Workstation Practice</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <span className="audience-badge">End-to-End Skills</span>
          <h3>Frontend + Backend Learners</h3>
          <p>Know HTML or basic styling, but need to master databases, server logic, and API communication? Connect the entire web stack end-to-end.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> REST API Architecture</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Relational SQL &amp; NoSQL DBs</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Authentication &amp; Deployment</li>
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
          <h3>Software Career Aspirants</h3>
          <p>Exploring a career shift into software engineering from non-tech, commerce, arts, or support roles with practical milestone-based guidance.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Foundation Logic Sprint</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Daily Mentor Availability</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Transparent Career Roadmap</li>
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
