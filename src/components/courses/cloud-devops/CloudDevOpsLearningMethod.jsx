import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function CloudDevOpsLearningMethod() {
  return (
    <>
      <section className="learning-method-section" id="learning-method">
    <div className="container">
      
      
      <div className="section-head">
        <span className="section-tag-pill emerald">Cloud-First Pedagogy</span>
        <h2>How You'll Learn</h2>
        <p>A transparent, practical engineering journey designed to replace passive tutorials with hands-on cloud architecture, container management, and automated deployments.</p>
      </div>

      
      <div className="stacked-method-layout">
        
        
        <aside className="method-sticky-hero" aria-label="Learning Journey Overview">
          <div className="method-hero-card">
            
            
            <div className="hero-card-visual">
              <img
                src="/assets/images/computer-lab.webp"
                alt="Miracle IT Cloud and DevOps Workstation Lab in Bhopal"
                className="hero-visual-img"
                loading="lazy"
                width="640"
                height="400"
               />
              <div className="hero-visual-glow" aria-hidden="true"></div>
              
              
              <div className="hero-visual-badge">
                <span className="pulse-beacon" style={{ background: '#FF7A00', boxShadow: '0 0 10px #FF7A00' }}></span>
                <span>M.P. Nagar Lab • Zone-2</span>
              </div>

              
              <div className="hero-visual-chip">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" className="chip-icon">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                </svg>
                <span>Lab-First Cloud Practice</span>
              </div>
            </div>

            
            <div className="hero-card-content">
              <div className="hero-card-eyebrow">
                <span className="eyebrow-dot"></span>
                <span>The 4-Stage Learning Cycle</span>
              </div>

              <h3 className="hero-card-title">
                From Whiteboard Cloud Architecture to Live Production Clusters
              </h3>

              <p className="hero-card-desc">
                Cloud and DevOps engineering cannot be learned through passive video watching. Our 4-stage pedagogical loop ensures you master theoretical architecture in smart classrooms, provision real cloud resources and containers on dedicated workstations, build production Terraform IaC modules, and debug 1-on-1 with senior DevOps practitioners.
              </p>

              
              <div className="hero-card-metrics">
                <div className="hero-metric-box">
                  <span className="metric-num">80<span className="metric-accent">%</span></span>
                  <span className="metric-lbl">Lab Practice</span>
                </div>
                <div className="hero-metric-box">
                  <span className="metric-num">1:1</span>
                  <span className="metric-lbl">Daily Mentorship</span>
                </div>
                <div className="hero-metric-box">
                  <span className="metric-num">100<span className="metric-accent">%</span></span>
                  <span className="metric-lbl">Dedicated PC</span>
                </div>
              </div>
            </div>

          </div>
        </aside>

        
        <div className="stacked-cards-column" aria-label="Step-by-Step Learning Progression">
          
          
          <article className="stacked-card card-step-1" data-step="1">
            <div className="card-ambient-glow" aria-hidden="true"></div>
            
            <div className="card-top-row">
              <span className="card-step-badge">01</span>
              <div className="card-icon-bubble">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
            </div>

            <div className="card-body-content">
              <h3 className="step-card-title">Architecture &amp; System Design Breakdown</h3>
              <p className="step-card-desc">
                Every topic begins with real-world architectural thinking. Understand why microservices exist, how high availability works across multiple AWS availability zones, and how automated deployment pipelines prevent manual production downtime.
              </p>

              <div className="step-deliverable-box">
                <span className="deliverable-label">What happens in class:</span>
                <p>Interactive whiteboard system diagrams, VPC CIDR block planning, and architectural discussions analyzing enterprise failure cases.</p>
              </div>

              <div className="step-meta-chips">
                <span className="meta-chip">Multi-AZ Planning</span>
                <span className="meta-chip">Failure Resiliency</span>
                <span className="meta-chip">Architectural Best Practices</span>
              </div>
            </div>
          </article>

          
          <article className="stacked-card card-step-2" data-step="2">
            <div className="card-ambient-glow" aria-hidden="true"></div>
            
            <div className="card-top-row">
              <span className="card-step-badge">02</span>
              <div className="card-icon-bubble">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="4 17 10 11 4 5" />
                  <line x1="12" y1="19" x2="20" y2="19" />
                </svg>
              </div>
            </div>

            <div className="card-body-content">
              <h3 className="step-card-title">Hands-On Workstation Terminal Labs</h3>
              <p className="step-card-desc">
                Move directly from the lecture desk to your dedicated lab workstation. Write Linux Bash scripts, build multi-stage Docker containers, configure Nginx load balancing, and troubleshoot errors in real time.
              </p>

              <div className="step-deliverable-box">
                <span className="deliverable-label">What happens in the lab:</span>
                <p>100% individual workstation terminal practice writing real configuration files, Dockerfiles, and container networking scripts.</p>
              </div>

              <div className="step-meta-chips">
                <span className="meta-chip">Dedicated Lab PC</span>
                <span className="meta-chip">Docker CLI &amp; Compose</span>
                <span className="meta-chip">Bash Automation</span>
              </div>
            </div>
          </article>

          
          <article className="stacked-card card-step-3" data-step="3">
            <div className="card-ambient-glow" aria-hidden="true"></div>
            
            <div className="card-top-row">
              <span className="card-step-badge">03</span>
              <div className="card-icon-bubble">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                </svg>
              </div>
            </div>

            <div className="card-body-content">
              <h3 className="step-card-title">Live Cloud Provisioning &amp; Cluster Deployment</h3>
              <p className="step-card-desc">
                Deploy real workloads to the cloud. Write Terraform templates to provision AWS VPCs, configure Kubernetes Pod autoscalers, set up Ingress domains, and implement GitHub Actions CI/CD to auto-deploy commits.
              </p>

              <div className="step-deliverable-box">
                <span className="deliverable-label">What you build:</span>
                <p>Live, production-accessible web applications running on AWS cloud infrastructure and scalable Kubernetes clusters.</p>
              </div>

              <div className="step-meta-chips">
                <span className="meta-chip">AWS Cloud Provisioning</span>
                <span className="meta-chip">Kubernetes Clusters</span>
                <span className="meta-chip">CI/CD Webhooks</span>
              </div>
            </div>
          </article>

          
          <article className="stacked-card card-step-4" data-step="4">
            <div className="card-ambient-glow" aria-hidden="true"></div>
            
            <div className="card-top-row">
              <span className="card-step-badge">04</span>
              <div className="card-icon-bubble">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
            </div>

            <div className="card-body-content">
              <h3 className="step-card-title">1-on-1 Code Review &amp; Troubleshooting Drills</h3>
              <p className="step-card-desc">
                When a pipeline fails or a Kubernetes Pod is stuck in CrashLoopBackOff, senior mentors sit beside you to analyze logs, trace networking issues, and teach you professional SRE troubleshooting methodologies.
              </p>

              <div className="step-deliverable-box">
                <span className="deliverable-label">The outcome:</span>
                <p>Deep operational intuition, ability to diagnose production incidents, and total confidence during live technical interviews.</p>
              </div>

              <div className="step-meta-chips">
                <span className="meta-chip">1-on-1 Debugging</span>
                <span className="meta-chip">Incident Management</span>
                <span className="meta-chip">Interview Preparation</span>
              </div>
            </div>
          </article>

        </div>

      </div>
    </div>
  </section>
    </>
  );
}
