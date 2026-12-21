import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function CloudDevOpsCareerSupport() {
  return (
    <>
      <section className="career-support-section" id="career-support">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill cyan">Structured Transition</span>
        <h2>Career Support</h2>
        <p>Comprehensive preparation and guidance to help you transition from practical learner to industry-ready Cloud and DevOps engineer.</p>
      </div>

      <div className="support-pillars-grid">
        
        
        <div className="support-card">
          <div className="support-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
            </svg>
          </div>
          <h3>Career Guidance &amp; Certification Roadmap</h3>
          <p>Personalized skill audits and strategic study roadmaps for industry certifications (AWS Solutions Architect Associate, CKA Kubernetes Administrator, Terraform Associate).</p>
          <span className="support-deliverable-chip">1-on-1 Mentorship Desks</span>
        </div>

        
        <div className="support-card">
          <div className="support-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <h3>Resume &amp; GitHub Portfolio Architecture</h3>
          <p>Structuring an employer-ready technical DevOps resume highlighting real Terraform IaC codebases, multi-stage Dockerfiles, and production CI/CD workflows.</p>
          <span className="support-deliverable-chip">Portfolio &amp; Repo Formatting</span>
        </div>

        
        <div className="support-card">
          <div className="support-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </div>
          <h3>Interview Question Banks &amp; System Design</h3>
          <p>Master standard DevOps interview challenges, Linux command-line riddles, Kubernetes pod networking mechanics, and real-world high-availability system architecture scenarios.</p>
          <span className="support-deliverable-chip">DevOps Question Banks</span>
        </div>

        
        <div className="support-card">
          <div className="support-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
            </svg>
          </div>
          <h3>Internship Opportunities</h3>
          <p>Guidance on securing junior Cloud Associate, DevOps Engineer Intern, and Site Reliability Engineering (SRE) trainee roles with IT services companies.</p>
          <span className="support-deliverable-chip">Internship Roadmap</span>
        </div>

        
        <div className="support-card">
          <div className="support-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="8.5" cy="7" r="4" />
              <polyline points="17 11 19 13 23 9" />
            </svg>
          </div>
          <h3>Placement Assistance &amp; Referrals</h3>
          <p>Connecting verified students with scheduled hiring drives, off-campus cloud infrastructure openings, and employer recruitment referrals.</p>
          <span className="support-deliverable-chip">Hiring Drive Alerts</span>
        </div>

        
        <div className="support-card">
          <div className="support-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
            </svg>
          </div>
          <h3>Mock Troubleshooting &amp; Terminal Rounds</h3>
          <p>Simulated technical interviews conducted by senior DevOps engineers evaluating live debugging of failing pipelines, broken Docker builds, and pod crash loops under time constraints.</p>
          <span className="support-deliverable-chip">Detailed Performance Feedback</span>
        </div>

      </div>

      
      <div className="support-disclaimer-box">
        <div className="support-disclaimer-text">
          <strong>Honest Academic Policy:</strong> We provide structured internship guidance, placement support, resume reviews, and technical mock interviews. We uphold complete integrity and do not make unsubstantiated claims regarding 100% guaranteed jobs, guaranteed placements, or guaranteed salaries.
        </div>
        <a href="#counselling-form" className="btn btn-primary btn-magnetic" data-track-cta="support_talk_counsellor">
          <span>Talk To Counsellor</span>
        </a>
      </div>

    </div>
  </section>
    </>
  );
}
