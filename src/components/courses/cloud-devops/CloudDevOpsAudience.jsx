import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function CloudDevOpsAudience() {
  return (
    <>
      <section className="audience-section" id="audience">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill">Personalized Learning Paths</span>
        <h2>Who Is This Course For?</h2>
        <p>Explore the right learning path based on your current background and cloud engineering career goals.</p>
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
          <p>Overcome textbook theory. Build real production deployments with Docker, Kubernetes, and AWS cloud architecture on dedicated workstations.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Minor &amp; Major Project Support</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Flexible Morning &amp; Evening Batches</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Hands-On Cloud &amp; Docker Labs</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
              <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
              <line x1="6" y1="6" x2="6.01" y2="6" />
              <line x1="6" y1="18" x2="6.01" y2="18" />
            </svg>
          </div>
          <span className="audience-badge">SysAdmin Upgrade</span>
          <h3>Network &amp; SysAdmins</h3>
          <p>Upgrade manual server maintenance into automated Infrastructure as Code (Terraform), container orchestration, and multi-region AWS cloud provisioning.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Linux Server Automation &amp; Bash</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> AWS VPC &amp; Cloud Networking</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Docker Migration Pipelines</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          </div>
          <span className="audience-badge">Dev Level-Up</span>
          <h3>Software Developers</h3>
          <p>Tired of saying "it works on my machine"? Master Docker containerization, Kubernetes scaling, and GitHub Actions CI/CD to control production deployments.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> End-to-End Automated CI/CD</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Kubernetes Pod Orchestration</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Terraform Infrastructure as Code</li>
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
          <h3>Recent Tech Graduates</h3>
          <p>Graduate with verified industry engineering competence. Build an undeniable GitHub portfolio featuring live AWS infrastructures and automated pipelines.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Technical Mock Interview Desk</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> 6+ Production Capstone Projects</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Verified GitHub Portfolio</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <span className="audience-badge">Career Shift</span>
          <h3>IT Support &amp; Ops Pros</h3>
          <p>Move away from repetitive support tickets. Pivot into high-growth Cloud Associate and DevOps Engineer positions with structured guidance.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Zero Coding Prerequisite Start</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Prometheus &amp; Grafana Telemetry</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> AWS Certification Roadmaps</li>
          </ul>
        </div>

      </div>

      
      <div className="audience-banner-cta">
        <div className="audience-banner-content">
          <h4>Not sure if Cloud &amp; DevOps matches your career trajectory?</h4>
          <p>Book a free 1-on-1 profile evaluation with our senior cloud mentors in M.P. Nagar. We'll map your background against current cloud hiring demands.</p>
        </div>
        <a href="#counselling-form" className="btn btn-primary btn-lg btn-magnetic" data-track-cta="audience_evaluate_profile">
          <span>Evaluate My Profile Free</span>
        </a>
      </div>

    </div>
  </section>
    </>
  );
}
