import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function AimlLearningMethod() {
  return (
    <>
      <section className="learning-method-section" id="learning-method">
    <div className="container">
      
      
      <div className="section-head">
        <span className="section-tag-pill emerald">Applied AI Pedagogy</span>
        <h2>How You'll Learn</h2>
        <p>A transparent, practical learning journey designed to replace passive tutorials with hands-on model training, GPU lab experiments, and production deployment.</p>
      </div>

      
      <div className="stacked-method-layout">
        
        
        <aside className="method-sticky-hero" aria-label="Learning Journey Overview">
          <div className="method-hero-card">
            
            
            <div className="hero-card-visual">
              <img
                src="/assets/images/computer-lab.webp"
                alt="Miracle IT AI and Machine Learning Workstation Lab in Bhopal"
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
                <span>Lab-First AI Pedagogy</span>
              </div>
            </div>

            
            <div className="hero-card-content">
              <div className="hero-card-eyebrow">
                <span className="eyebrow-dot"></span>
                <span>The 4-Stage Learning Cycle</span>
              </div>

              <h3 className="hero-card-title">
                From Mathematical Intuition to Live Trained Model Endpoints
              </h3>

              <p className="hero-card-desc">
                Machine learning cannot be mastered by watching recorded videos. Our 4-stage pedagogical loop ensures you grasp foundational calculus &amp; probability in smart classrooms, train models on high-performance workstation lab GPUs, build production GitHub capstones, and debug loss curves 1-on-1 with senior AI mentors.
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
                  <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                  <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                </svg>
              </div>
            </div>

            <div className="card-body">
              <span className="card-stage-tag">STEP 01 — INTUITION</span>
              <h3 className="card-title">Mathematical &amp; Algorithmic Intuition</h3>
              <p className="card-desc">
                Concept-first sessions in smart classrooms where instructors demystify cost functions, gradient descent, decision boundary geometry, and neural activation dynamics.
              </p>

              <ul className="card-features-checklist">
                <li>
                  <span className="check-bullet">✓</span>
                  <span>Visual Gradient Descent Derivations</span>
                </li>
                <li>
                  <span className="check-bullet">✓</span>
                  <span>Matrix Transformation Geometry</span>
                </li>
                <li>
                  <span className="check-bullet">✓</span>
                  <span>Loss Function &amp; Probability Mechanics</span>
                </li>
              </ul>
            </div>
          </article>

          
          <article className="stacked-card card-step-2" data-step="2">
            <div className="card-ambient-glow" aria-hidden="true"></div>
            
            <div className="card-top-row">
              <span className="card-step-badge">02</span>
              <div className="card-icon-bubble">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
            </div>

            <div className="card-body">
              <span className="card-stage-tag">STEP 02 — WORKSTATION LAB</span>
              <h3 className="card-title">Practical Lab Experiments</h3>
              <p className="card-desc">
                Step directly into our dedicated workstation lab in M.P. Nagar. Clean datasets with Pandas, train models in Scikit-Learn, and run PyTorch deep learning training on your assigned PC.
              </p>

              <ul className="card-features-checklist">
                <li>
                  <span className="check-bullet">✓</span>
                  <span>Dedicated Workstation per Student</span>
                </li>
                <li>
                  <span className="check-bullet">✓</span>
                  <span>JupyterLab &amp; VS Code Pre-Configured</span>
                </li>
                <li>
                  <span className="check-bullet">✓</span>
                  <span>GPU-Accelerated Model Training</span>
                </li>
              </ul>
            </div>
          </article>

          
          <article className="stacked-card card-step-3" data-step="3">
            <div className="card-ambient-glow" aria-hidden="true"></div>
            
            <div className="card-top-row">
              <span className="card-step-badge">03</span>
              <div className="card-icon-bubble">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v1" />
                  <path d="M18 8l4 4-4 4" />
                  <path d="M10 12h12" />
                </svg>
              </div>
            </div>

            <div className="card-body">
              <span className="card-stage-tag">STEP 03 — CAPSTONE REPOSITORY</span>
              <h3 className="card-title">Production Capstone Projects</h3>
              <p className="card-desc">
                Architect end-to-end machine learning systems. Train classification models, build computer vision inspection pipelines, and deploy FastAPI prediction endpoints on Docker.
              </p>

              <ul className="card-features-checklist">
                <li>
                  <span className="check-bullet">✓</span>
                  <span>Production Datasets &amp; Real Workflows</span>
                </li>
                <li>
                  <span className="check-bullet">✓</span>
                  <span>FastAPI &amp; Docker Deployment</span>
                </li>
                <li>
                  <span className="check-bullet">✓</span>
                  <span>Public GitHub Code Portfolio</span>
                </li>
              </ul>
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

            <div className="card-body">
              <span className="card-stage-tag">STEP 04 — 1-ON-1 GUIDANCE</span>
              <h3 className="card-title">1-on-1 Mentor Support Desk</h3>
              <p className="card-desc">
                Never stay stuck on vanishing gradients, tensor shape mismatches, or Docker container errors. On-floor senior AI practitioners sit with you 1-on-1 to review code and debug models.
              </p>

              <ul className="card-features-checklist">
                <li>
                  <span className="check-bullet">✓</span>
                  <span>Daily 1-on-1 Mentor Desk in Lab</span>
                </li>
                <li>
                  <span className="check-bullet">✓</span>
                  <span>Hyperparameter &amp; Loss Curve Tuning</span>
                </li>
                <li>
                  <span className="check-bullet">✓</span>
                  <span>GitHub &amp; Technical Interview Reviews</span>
                </li>
              </ul>
            </div>
          </article>

        </div>

      </div>

    </div>
  </section>
    </>
  );
}
