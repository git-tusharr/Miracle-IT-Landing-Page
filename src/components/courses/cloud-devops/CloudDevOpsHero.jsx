'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function CloudDevOpsHero() {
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
    
    <div className="hero-bg-network" aria-hidden="true">
      <div className="hero-grid-matrix"></div>
      <div className="hero-glow-orb hero-orb-aws"></div>
      <div className="hero-glow-orb hero-orb-k8s"></div>
      
      
      <svg className="hero-circuit-canvas" viewBox="0 0 1440 600" fill="none" preserveAspectRatio="none">
        <path className="circuit-line circuit-line-1" d="M-100,120 Q300,80 650,220 T1500,160" stroke="url(#circuitGrad1)" strokeWidth="1.5" strokeDasharray="6 8"/>
        <path className="circuit-line circuit-line-2" d="M-50,420 Q400,480 850,340 T1550,400" stroke="url(#circuitGrad2)" strokeWidth="1.5" strokeDasharray="8 10"/>
        
        <circle cx="280" cy="115" r="4" fill="#FF9900" opacity="0.6"/>
        <circle cx="650" cy="220" r="5" fill="#326CE5" opacity="0.7"/>
        <circle cx="1100" cy="180" r="4" fill="#2496ED" opacity="0.6"/>
        <circle cx="420" cy="460" r="4.5" fill="#10B981" opacity="0.6"/>
        <circle cx="850" cy="340" r="5" fill="#844FBA" opacity="0.7"/>
        <defs>
          <linearGradient id="circuitGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF9900" stopOpacity="0.1"/>
            <stop offset="50%" stopColor="#326CE5" stopOpacity="0.45"/>
            <stop offset="100%" stopColor="#2496ED" stopOpacity="0.15"/>
          </linearGradient>
          <linearGradient id="circuitGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10B981" stopOpacity="0.12"/>
            <stop offset="50%" stopColor="#844FBA" stopOpacity="0.4"/>
            <stop offset="100%" stopColor="#FF9900" stopOpacity="0.15"/>
          </linearGradient>
        </defs>
      </svg>
    </div>

    <div className="container hero-container">
      <div className="course-hero-layout">
        
        
        <div className="course-hero-left">
          
          
          <div className="hero-tag">
            <span className="pulsing-dot" aria-hidden="true"></span>
            <span className="hero-tag-text">CLOUD &amp; DEVOPS ENGINEERING</span>
          </div>

          
          <h1 className="course-hero-title">
            <span className="hero-title-lead">Cloud Computing &amp; DevOps</span>
            <span className="hero-title-highlight">Course in Bhopal</span>
          </h1>

          
          <p className="course-hero-desc">
            Hands-on training in AWS Cloud architecture, Docker containers, Kubernetes clusters, and automated CI/CD pipelines in our dedicated M.P. Nagar lab.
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
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </a>
          </div>

          
          <div className="hero-stats-row">
            <div className="hero-stat-item">
              <span className="hero-stat-val">4 - 5 <span className="accent">Mo</span></span>
              <span className="hero-stat-label">Verified Duration</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-val">100<span className="accent">%</span></span>
              <span className="hero-stat-label">Lab Practice</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-val">6<span className="accent">+</span></span>
              <span className="hero-stat-label">Production Deployments</span>
            </div>
            <div className="hero-stat-item">
              <span className="hero-stat-val">1 : 1</span>
              <span className="hero-stat-label">Daily Mentorship</span>
            </div>
          </div>

        </div>

        
        <div className="course-hero-right" aria-label="Interactive Cloud and DevOps Technology Stacks">
          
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
              <span className="badge-text">5 Industry Cloud &amp; DevOps Stacks</span>
              <span className="badge-sub-dot">●</span>
              <span className="badge-sub-label">Click any card to spotlight</span>
            </div>

            
            <div className="floating-cards-track" id="floatingCardsTrack">

              
              <div
                className={`floating-card card-theme-aws pos-${(0 - activeCardIndex + 5) % 5}`}
                data-index="0"
                data-tech="aws"
                role="button"
                tabIndex={0}
                aria-label="AWS Cloud Card"
                onClick={() => setActiveCardIndex(0)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveCardIndex(0); } }}
              >
                <div className="card-float-wrapper">
                  <div className="card-glow-edge" aria-hidden="true"></div>
                  <div className="card-top-pill">
                    <span className="pill-dot" aria-hidden="true"></span>
                    <span className="pill-label">AMAZON WEB SERVICES</span>
                  </div>
                  <div className="card-logo-box">
                    <div className="logo-ambient-aura" aria-hidden="true"></div>
                    <img src="/assets/icons/tech/aws.svg" alt="AWS Cloud Logo" width="66" height="66" loading="eager" />
                  </div>
                  <div className="card-body-meta">
                    <h3 className="card-tech-title">AWS Cloud</h3>
                    <span className="card-tech-role">Cloud Infrastructure</span>
                    <p className="card-tech-frameworks">EC2 • VPC • S3 • IAM • RDS</p>
                  </div>
                </div>
              </div>

              
              <div
                className={`floating-card card-theme-docker pos-${(1 - activeCardIndex + 5) % 5}`}
                data-index="1"
                data-tech="docker"
                role="button"
                tabIndex={0}
                aria-label="Docker Card"
                onClick={() => setActiveCardIndex(1)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveCardIndex(1); } }}
              >
                <div className="card-float-wrapper">
                  <div className="card-glow-edge" aria-hidden="true"></div>
                  <div className="card-top-pill">
                    <span className="pill-dot" aria-hidden="true"></span>
                    <span className="pill-label">CONTAINERS</span>
                  </div>
                  <div className="card-logo-box">
                    <div className="logo-ambient-aura" aria-hidden="true"></div>
                    <img src="/assets/icons/tech/docker.svg" alt="Docker Logo" width="66" height="66" loading="eager" />
                  </div>
                  <div className="card-body-meta">
                    <h3 className="card-tech-title">Docker</h3>
                    <span className="card-tech-role">Containerization</span>
                    <p className="card-tech-frameworks">Dockerfile • Compose • Multi-Stage</p>
                  </div>
                </div>
              </div>

              
              <div
                className={`floating-card card-theme-kubernetes pos-${(2 - activeCardIndex + 5) % 5}`}
                data-index="2"
                data-tech="kubernetes"
                role="button"
                tabIndex={0}
                aria-label="Kubernetes Card"
                onClick={() => setActiveCardIndex(2)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveCardIndex(2); } }}
              >
                <div className="card-float-wrapper">
                  <div className="card-glow-edge" aria-hidden="true"></div>
                  <div className="card-top-pill">
                    <span className="pill-dot" aria-hidden="true"></span>
                    <span className="pill-label">ORCHESTRATION</span>
                  </div>
                  <div className="card-logo-box">
                    <div className="logo-ambient-aura" aria-hidden="true"></div>
                    <img src="/assets/icons/tech/kubernetes.svg" alt="Kubernetes Logo" width="66" height="66" loading="eager" />
                  </div>
                  <div className="card-body-meta">
                    <h3 className="card-tech-title">Kubernetes</h3>
                    <span className="card-tech-role">Cluster Management</span>
                    <p className="card-tech-frameworks">Pods • Deployments • Helm • Ingress</p>
                  </div>
                </div>
              </div>

              
              <div
                className={`floating-card card-theme-terraform pos-${(3 - activeCardIndex + 5) % 5}`}
                data-index="3"
                data-tech="terraform"
                role="button"
                tabIndex={0}
                aria-label="Terraform Card"
                onClick={() => setActiveCardIndex(3)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveCardIndex(3); } }}
              >
                <div className="card-float-wrapper">
                  <div className="card-glow-edge" aria-hidden="true"></div>
                  <div className="card-top-pill">
                    <span className="pill-dot" aria-hidden="true"></span>
                    <span className="pill-label">INFRASTRUCTURE AS CODE</span>
                  </div>
                  <div className="card-logo-box">
                    <div className="logo-ambient-aura" aria-hidden="true"></div>
                    <img src="/assets/icons/tech/terraform.svg" alt="Terraform Logo" width="66" height="66" loading="eager" />
                  </div>
                  <div className="card-body-meta">
                    <h3 className="card-tech-title">Terraform</h3>
                    <span className="card-tech-role">Cloud Automation</span>
                    <p className="card-tech-frameworks">IaC • Modules • State Management</p>
                  </div>
                </div>
              </div>

              
              <div
                className={`floating-card card-theme-linux pos-${(4 - activeCardIndex + 5) % 5}`}
                data-index="4"
                data-tech="linux"
                role="button"
                tabIndex={0}
                aria-label="Linux and CI/CD Card"
                onClick={() => setActiveCardIndex(4)}
                onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveCardIndex(4); } }}
              >
                <div className="card-float-wrapper">
                  <div className="card-glow-edge" aria-hidden="true"></div>
                  <div className="card-top-pill">
                    <span className="pill-dot" aria-hidden="true"></span>
                    <span className="pill-label">AUTOMATION PIPELINES</span>
                  </div>
                  <div className="card-logo-box">
                    <div className="logo-ambient-aura" aria-hidden="true"></div>
                    <img src="/assets/icons/tech/linux.svg" alt="Linux and CI/CD Logo" width="66" height="66" loading="eager" />
                  </div>
                  <div className="card-body-meta">
                    <h3 className="card-tech-title">Linux &amp; CI/CD</h3>
                    <span className="card-tech-role">Pipelines &amp; GitOps</span>
                    <p className="card-tech-frameworks">Bash • GitHub Actions • Jenkins</p>
                  </div>
                </div>
              </div>

            </div>

            
            <div className="stage-swap-controls" aria-label="Technology Stack Switcher">
              <button type="button" className="swap-arrow-btn prev-btn" id="heroSwapPrev" aria-label="Previous Technology" onClick={prevCard}>
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6" /></svg>
              </button>
              <div className="swap-indicators" id="heroSwapIndicators">
                <button type="button" className={`swap-dot ${activeCardIndex === 0 ? 'active' : ''}`} data-target="0" aria-label="Spotlight AWS Cloud" aria-pressed={activeCardIndex === 0} onClick={() => setActiveCardIndex(0)}></button>
                <button type="button" className={`swap-dot ${activeCardIndex === 1 ? 'active' : ''}`} data-target="1" aria-label="Spotlight Docker" aria-pressed={activeCardIndex === 1} onClick={() => setActiveCardIndex(1)}></button>
                <button type="button" className={`swap-dot ${activeCardIndex === 2 ? 'active' : ''}`} data-target="2" aria-label="Spotlight Kubernetes" aria-pressed={activeCardIndex === 2} onClick={() => setActiveCardIndex(2)}></button>
                <button type="button" className={`swap-dot ${activeCardIndex === 3 ? 'active' : ''}`} data-target="3" aria-label="Spotlight Terraform" aria-pressed={activeCardIndex === 3} onClick={() => setActiveCardIndex(3)}></button>
                <button type="button" className={`swap-dot ${activeCardIndex === 4 ? 'active' : ''}`} data-target="4" aria-label="Spotlight Linux and CI/CD" aria-pressed={activeCardIndex === 4} onClick={() => setActiveCardIndex(4)}></button>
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
