import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function CybersecurityAudience() {
  return (
    <>
      <section className="audience-section" id="audience">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill">Personalized Learning Paths</span>
        <h2>Who Is This Course For?</h2>
        <p>Explore the right learning path based on your current background and cyber security career goals.</p>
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
          <p>Overcome theoretical networking textbooks. Build hands-on offensive penetration testing and packet analysis skills in our dedicated security lab.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Minor &amp; Major Project Support</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Flexible Morning &amp; Evening Batches</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Capture-The-Flag (CTF) Practice</li>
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
          <p>Level up your routing and hardware experience into vulnerability management, bastion host hardening, and automated threat hunting.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Advanced Linux Security</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Firewall &amp; iptables Hardening</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> SIEM Log Architecture</li>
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
          <p>Graduated with a degree but feeling underprepared for security analyst rounds? Build verified VAPT audit reports and vulnerability assessments.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Technical Mock Interview Desk</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> 5+ Production Security Labs</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> VAPT Report Portfolio</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <span className="audience-badge">Career Shift</span>
          <h3>IT Support &amp; Helpdesk</h3>
          <p>Tired of routine ticketing and basic desktop troubleshooting? Pivot into corporate SOC Tier-1 analyst and vulnerability assessment roles.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> SOC Tier-1 Playbooks</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Incident Response Flow</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Malware Analysis Basics</li>
          </ul>
        </div>

        
        <div className="audience-card">
          <div className="audience-icon-wrap">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <span className="audience-badge">Hands-On Hacking</span>
          <h3>Ethical Hacking Aspirants</h3>
          <p>Passionate about ethical hacking and cybersecurity tools? Master Kali Linux, Metasploit, and OWASP Top 10 with authorized, legal lab environments.</p>
          <ul className="audience-perks-list">
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> 100% Authorized Security Lab</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Daily Mentor Guidance</li>
            <li><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12" /></svg> Ethical Standards &amp; Laws</li>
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
