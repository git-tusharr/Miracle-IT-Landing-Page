import Link from 'next/link';
import CurriculumTimelineController from '@/components/courses/CurriculumTimelineController';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function FullStackCurriculum() {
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
        A structured learning flow from foundational client markup to live cloud-deployed capstones. Only verified, industry-standard technologies.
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
          <div className="timeline-node-checkpoint is-active" data-target-stage="1" aria-label="Jump to Stage 1: Frontend Engineering">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">01</div>
              <h3 className="panel-stage-title">Frontend Engineering</h3>
              <div className="panel-milestone-kicker">• WEEKS 1–4 — FRONTEND ARCHITECTURE MILESTONE</div>
              <p className="panel-stage-description">
                Build responsive, high-performance web applications using component-driven React.js, modern JavaScript, and accessible CSS architecture.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">React 19 &amp; Hooks</span>
                <span className="skill-chip">Modern ES6+ JavaScript</span>
                <span className="skill-chip">CSS Grid &amp; Flexbox</span>
                <span className="skill-chip">Responsive &amp; Accessible UI</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/html5.svg" alt="HTML5" width="18" height="18" loading="lazy" />
                    <span>HTML5</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/css3.svg" alt="CSS3" width="18" height="18" loading="lazy" />
                    <span>CSS3</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/javascript.svg" alt="JavaScript" width="18" height="18" loading="lazy" />
                    <span>JavaScript</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/react.svg" alt="React" width="18" height="18" loading="lazy" />
                    <span>React.js</span>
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
                <div className="card-chrome-title">Stage 1 Output: Interactive React Analytics Dashboard</div>
                <div className="card-status-pill green">Verified UI</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage1-frontend-ui.jpg" alt="Stage 1 Production React UI Dashboard" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-2" data-stage="2">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="2" aria-label="Jump to Stage 2: Backend Architecture">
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
                <div className="card-chrome-title">Stage 2 Output: RESTful API Gateway &amp; Microservices</div>
                <div className="card-status-pill blue">API Engine</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage2-backend-architecture.jpg" alt="Stage 2 Backend Architecture Diagram" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">02</div>
              <h3 className="panel-stage-title">Backend Architecture &amp; APIs</h3>
              <div className="panel-milestone-kicker">• WEEKS 5–8 — BACKEND &amp; REST APIS MILESTONE</div>
              <p className="panel-stage-description">
                Engineer secure, scalable RESTful microservices, business logic routing, and token authentication with Node.js and Express.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">RESTful API Architecture</span>
                <span className="skill-chip">Node.js &amp; Express Routing</span>
                <span className="skill-chip">JWT &amp; Role-Based Auth</span>
                <span className="skill-chip">Middleware &amp; Security</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/nodejs.svg" alt="Node.js" width="18" height="18" loading="lazy" />
                    <span>Node.js</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/express.svg" alt="Express" width="18" height="18" loading="lazy" />
                    <span>Express.js</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/python.svg" alt="Python" width="18" height="18" loading="lazy" />
                    <span>Python / APIs</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/sql.svg" alt="SQL" width="18" height="18" loading="lazy" />
                    <span>SQL &amp; Auth</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-3" data-stage="3">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="3" aria-label="Jump to Stage 3: Database Engineering">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">03</div>
              <h3 className="panel-stage-title">Database Engineering &amp; Modeling</h3>
              <div className="panel-milestone-kicker">• WEEKS 9–11 — RELATIONAL &amp; NOSQL ARCHITECTURE MILESTONE</div>
              <p className="panel-stage-description">
                Design relational schemas in PostgreSQL and flexible document stores in MongoDB with index optimization and data integrity.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">PostgreSQL Relational Tables</span>
                <span className="skill-chip">MongoDB Collections &amp; Aggregations</span>
                <span className="skill-chip">Indexing &amp; Query Optimization</span>
                <span className="skill-chip">ACID Compliance &amp; ORMs</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/postgresql.svg" alt="PostgreSQL" width="18" height="18" loading="lazy" />
                    <span>PostgreSQL</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/mongodb.svg" alt="MongoDB" width="18" height="18" loading="lazy" />
                    <span>MongoDB</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/sql.svg" alt="SQL" width="18" height="18" loading="lazy" />
                    <span>SQL Tables</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/javascript.svg" alt="JavaScript" width="18" height="18" loading="lazy" />
                    <span>ORMs &amp; Schemas</span>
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
                <div className="card-chrome-title">Stage 3 Output: Relational &amp; Document Data Model</div>
                <div className="card-status-pill purple">Schema Verified</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage3-database-schema.jpg" alt="Stage 3 Database Schema Modeling" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-4" data-stage="4">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="4" aria-label="Jump to Stage 4: DevOps & Cloud">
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
                <div className="card-chrome-title">Stage 4 Output: Automated Docker CI/CD Cloud Pipeline</div>
                <div className="card-status-pill cyan">Cloud Ready</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage4-devops-ci-cd.jpg" alt="Stage 4 DevOps CI/CD Pipeline" className="stage-img" loading="lazy" />
              </div>
            </div>
          </div>

          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">04</div>
              <h3 className="panel-stage-title">DevOps, Cloud &amp; CI/CD Pipelines</h3>
              <div className="panel-milestone-kicker">• WEEKS 12–14 — CLOUD &amp; DOCKER DEPLOYMENT MILESTONE</div>
              <p className="panel-stage-description">
                Containerize full-stack applications with Docker and build automated deployment pipelines pushing code to cloud servers.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">Docker Containerization</span>
                <span className="skill-chip">GitHub Actions CI/CD</span>
                <span className="skill-chip">AWS / Cloud Server Hosting</span>
                <span className="skill-chip">Nginx Reverse Proxy &amp; SSL</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/docker.svg" alt="Docker" width="18" height="18" loading="lazy" />
                    <span>Docker</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/git.svg" alt="Git" width="18" height="18" loading="lazy" />
                    <span>GitHub Actions</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/aws.svg" alt="AWS" width="18" height="18" loading="lazy" />
                    <span>AWS Cloud</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/linux.svg" alt="Linux" width="18" height="18" loading="lazy" />
                    <span>Linux / Nginx</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="timeline-stage-zone" id="stage-zone-5" data-stage="5">
        
        
        <div className="timeline-node-wrapper">
          <div className="timeline-node-checkpoint" data-target-stage="5" aria-label="Jump to Stage 5: Production Capstones">
            <span className="checkpoint-halo"></span>
            <span className="checkpoint-core"></span>
          </div>
        </div>

        <div className="stage-row stage-row-odd">
          
          <div className="stage-col stage-text-col">
            <div className="stage-text-card">
              <div className="stage-big-number">05</div>
              <h3 className="panel-stage-title">Production Capstone Projects</h3>
              <div className="panel-milestone-kicker">• WEEKS 15–16 — PRODUCTION CAPSTONE DEPLOYMENT</div>
              <p className="panel-stage-description">
                Deliver complete, industry-standard full-stack web applications live to production with live monitoring and GitHub portfolio presentation.
              </p>

              
              <div className="stage-skills-list">
                <span className="skill-chip">Full Stack MERN Capstones</span>
                <span className="skill-chip">Live Production Deployment</span>
                <span className="skill-chip">System Design &amp; Architecture</span>
                <span className="skill-chip">Verified Portfolio Presentation</span>
              </div>

              
              <div className="panel-tech-strip">
                <span className="tech-strip-label">Core Technologies:</span>
                <div className="tech-badges-list">
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/mern.svg" alt="MERN" width="18" height="18" loading="lazy" />
                    <span>MERN Stack</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/nextjs.svg" alt="Next.js" width="18" height="18" loading="lazy" />
                    <span>Next.js</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/docker.svg" alt="Production" width="18" height="18" loading="lazy" />
                    <span>Cloud Host</span>
                  </div>
                  <div className="tech-badge">
                    <img src="/assets/icons/tech/git.svg" alt="Portfolio" width="18" height="18" loading="lazy" />
                    <span>Live Portfolio</span>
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
                <div className="card-chrome-title">Stage 5 Output: Live MerchantOS Full-Stack SaaS Product</div>
                <div className="card-status-pill orange">Live Capstone</div>
              </div>
              <div className="card-media-wrap">
                <img src="/assets/images/curriculum/stage5-fullstack-capstone.jpg" alt="Stage 5 Full-Stack Capstone Web Application" className="stage-img" loading="lazy" />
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
        <span className="end-node-label">5 STAGES COMPLETED — READY FOR INDUSTRY ROLES</span>
      </div>

    </div>

    
    <div className="curriculum-bottom-milestone-card">
      <div className="milestone-content">
        <span className="milestone-kicker">Free 1-on-1 Roadmap Consultation</span>
        <h3 className="milestone-title">Ready to Navigate All 5 Stages?</h3>
        <p className="milestone-desc">
          Schedule a personalized counselling session at our M.P. Nagar campus. We'll map your current skills directly to this full-stack engineering curriculum.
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
