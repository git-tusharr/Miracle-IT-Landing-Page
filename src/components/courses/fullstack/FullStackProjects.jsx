import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function FullStackProjects() {
  return (
    <>
      <section className="projects-section" id="projects">
    <div className="container">
      
      <div className="section-head">
        <span className="section-tag-pill">Practical Competence</span>
        <h2>Build With Real Projects</h2>
        <p>Proof of practical competence. Build, test, and deploy real full-stack web applications on your live GitHub portfolio.</p>
      </div>

      <div className="projects-grid">
        
        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/project-development.webp" alt="Full Stack Project Development at Miracle IT" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Live Cloud Deployed</span>
            </span>
            <span className="project-type-tag">Full Stack Web App</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">DevPulse — Developer Job Portal &amp; Tech Community</h3>
            <p className="project-desc">
              A comprehensive developer community and job board with role-based JWT authentication, resume upload pipelines, and real-time application tracking.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Role-based authentication, modular REST API controller patterns, file uploads, and full-text search aggregation.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">React.js</span>
              <span className="tech-chip highlight">Node.js</span>
              <span className="tech-chip highlight">Express</span>
              <span className="tech-chip highlight">MongoDB</span>
              <span className="tech-chip">REST APIs</span>
            </div>
          </div>
        </div>

        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/computer-lab.webp" alt="E-Commerce Database Schema Engineering in Bhopal Lab" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Live Cloud Deployed</span>
            </span>
            <span className="project-type-tag">E-Commerce Architecture</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">ShopSphere — Multi-Vendor Marketplace Engine</h3>
            <p className="project-desc">
              Scalable e-commerce application featuring product catalog management, relational inventory sync, persistent user carts, and checkout pipelines.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Relational database schema normalization, transaction consistency, cart state persistence, and webhook integration.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">React</span>
              <span className="tech-chip highlight">Node.js</span>
              <span className="tech-chip highlight">Express</span>
              <span className="tech-chip highlight">PostgreSQL</span>
              <span className="tech-chip">SQL</span>
            </div>
          </div>
        </div>

        
        <div className="project-card">
          <div className="project-thumb-frame">
            <img src="/assets/images/classroom.webp" alt="Application Architecture at Miracle IT" loading="lazy" />
          </div>
          <div className="project-header-bar">
            <span className="project-status">
              <span className="pulse-dot"></span>
              <span>Live Cloud Deployed</span>
            </span>
            <span className="project-type-tag">Booking &amp; Scheduling Engine</span>
          </div>
          <div className="project-body">
            <h3 className="project-title">CareSync — Appointment Booking &amp; Service Portal</h3>
            <p className="project-desc">
              Doctor and service scheduling platform with calendar slot conflict prevention, patient record management, and administrative dashboards.
            </p>
            <div className="project-practice-box">
              <span className="practice-title">What the learner practices:</span>
              <p>Real-time slot reservation logic, relational data integrity, automated status notifications, and administrative analytics.</p>
            </div>
            <div className="project-stack-wrap">
              <span className="tech-chip highlight">React.js</span>
              <span className="tech-chip highlight">Node.js</span>
              <span className="tech-chip highlight">Express</span>
              <span className="tech-chip highlight">MongoDB</span>
              <span className="tech-chip">Git / GitHub</span>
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
