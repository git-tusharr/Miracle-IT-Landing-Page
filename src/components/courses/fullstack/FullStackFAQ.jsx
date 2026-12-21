'use client';

import { useState } from 'react';

export default function FullStackFAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <>
      <div className="seam-horizon-divider seam-dark-to-bright" aria-hidden="true">
  <svg className="seam-horizon-svg" viewBox="0 0 1440 96" preserveAspectRatio="none" fill="none">
    
    <path className="seam-bright-fill" d="M 0,68 Q 720,14 1440,68 L 1440,96 L 0,96 Z" fill="#F8FAFC"/>
    
    <path className="seam-energy-rim" d="M 0,68 Q 720,14 1440,68" stroke="#FF7A00" strokeWidth="2.5" strokeLinecap="round"/>
  </svg>

  
  <div className="seam-conduit-hub seam-conduit-hub-faq">
    <div className="conduit-chip">
      <span className="conduit-dot pulse"></span>
      <span className="conduit-tag">COMMON CLARIFICATIONS</span>
      <span className="conduit-sep">•</span>
      <span className="conduit-title">Frequently Asked Questions</span>
      <svg className="conduit-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  </div>
</div>

<section className="section faq-section" id="faq" data-theme="midnight-slate">
  <div className="container faq-container">
    
    
    <div className="faq-editorial-col">
      <div className="faq-sticky-header">
        <span className="section-tag faq-kicker">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          <span>Common Enquiries</span>
        </span>

        <h2 className="faq-editorial-title">
          Frequently <br className="faq-desktop-br" />Asked Questions
        </h2>

        <p className="faq-editorial-sub">
          Straightforward answers about our Full Stack Web Development course, practical workstation lab, beginner eligibility, and free 1-on-1 career counselling in M.P. Nagar, Bhopal.
        </p>

        <div className="faq-editorial-help">
          <p className="faq-help-label">Have a different question?</p>
          <a href="#counselling-form" className="btn btn-outline btn-sm faq-counselling-btn" data-track-cta="faq_help_counsellor">
            <span>Talk to a Counsellor</span>
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>
      </div>
    </div>

    
    <div className="faq-accordion-col">
      <div className="faq-accordion" id="faqAccordion">

        
        <div className={`faq-item ${openIndex === 0 ? 'is-open' : ''}`} data-faq-index="1">
          <button
            type="button"
            className="faq-question-btn"
            id="faq-btn-1"
            aria-expanded={openIndex === 0}
            aria-controls="faq-panel-1"
            onClick={() => toggle(0)}
          >
            <span className="faq-question-text">Who can join the Full Stack Web Development course?</span>
            <span className="faq-toggle-box" aria-hidden="true">
              <span className="faq-toggle-line faq-line-h"></span>
              <span className="faq-toggle-line faq-line-v"></span>
            </span>
          </button>
          <div
            className="faq-answer-panel"
            id="faq-panel-1"
            role="region"
            aria-labelledby="faq-btn-1"
            style={{ maxHeight: openIndex === 0 ? '500px' : '0px', opacity: openIndex === 0 ? 1 : 0, overflow: 'hidden', transition: 'max-height 0.35s ease, opacity 0.3s ease' }}
          >
            <div className="faq-answer-inner">
              <p className="faq-answer-text">
                The course is open to CS, IT, and engineering undergraduates, recent graduates seeking practical full-stack competence, as well as beginners from non-technical backgrounds (B.Com, BBA, B.A). No prior programming experience is required because the course begins with core programming logic and web fundamentals before advancing to complex frameworks.
              </p>
            </div>
          </div>
        </div>

        
        <div className={`faq-item ${openIndex === 1 ? 'is-open' : ''}`} data-faq-index="2">
          <button
            type="button"
            className="faq-question-btn"
            id="faq-btn-2"
            aria-expanded={openIndex === 1}
            aria-controls="faq-panel-2"
            onClick={() => toggle(1)}
          >
            <span className="faq-question-text">What technologies and stack will I learn during the course?</span>
            <span className="faq-toggle-box" aria-hidden="true">
              <span className="faq-toggle-line faq-line-h"></span>
              <span className="faq-toggle-line faq-line-v"></span>
            </span>
          </button>
          <div
            className="faq-answer-panel"
            id="faq-panel-2"
            role="region"
            aria-labelledby="faq-btn-2"
            style={{ maxHeight: openIndex === 1 ? '500px' : '0px', opacity: openIndex === 1 ? 1 : 0, overflow: 'hidden', transition: 'max-height 0.35s ease, opacity 0.3s ease' }}
          >
            <div className="faq-answer-inner">
              <p className="faq-answer-text">
                You will follow a structured 5-stage progression: Frontend (HTML5, CSS3, modern JavaScript ES6+, and React.js 19), Backend (Node.js runtime, Express.js), Databases (PostgreSQL relational SQL and MongoDB NoSQL), APIs &amp; Tooling (REST architectural patterns, Postman, Git and GitHub), and end-to-end full-stack Capstone Project Deployments.
              </p>
            </div>
          </div>
        </div>

        
        <div className={`faq-item ${openIndex === 2 ? 'is-open' : ''}`} data-faq-index="3">
          <button
            type="button"
            className="faq-question-btn"
            id="faq-btn-3"
            aria-expanded={openIndex === 2}
            aria-controls="faq-panel-3"
            onClick={() => toggle(2)}
          >
            <span className="faq-question-text">Is practical / workstation lab learning included daily?</span>
            <span className="faq-toggle-box" aria-hidden="true">
              <span className="faq-toggle-line faq-line-h"></span>
              <span className="faq-toggle-line faq-line-v"></span>
            </span>
          </button>
          <div
            className="faq-answer-panel"
            id="faq-panel-3"
            role="region"
            aria-labelledby="faq-btn-3"
            style={{ maxHeight: openIndex === 2 ? '500px' : '0px', opacity: openIndex === 2 ? 1 : 0, overflow: 'hidden', transition: 'max-height 0.35s ease, opacity 0.3s ease' }}
          >
            <div className="faq-answer-inner">
              <p className="faq-answer-text">
                Yes. 100% of the training includes daily workstation lab sessions in our dedicated M.P. Nagar center where you code alongside trainers. You will build and deploy multiple production-grade web applications—including a developer community platform, an e-commerce platform, and a service scheduling engine—which you publish to your GitHub portfolio.
              </p>
            </div>
          </div>
        </div>

        
        <div className={`faq-item ${openIndex === 3 ? 'is-open' : ''}`} data-faq-index="4">
          <button
            type="button"
            className="faq-question-btn"
            id="faq-btn-4"
            aria-expanded={openIndex === 3}
            aria-controls="faq-panel-4"
            onClick={() => toggle(3)}
          >
            <span className="faq-question-text">What are the batch timings and duration of the course?</span>
            <span className="faq-toggle-box" aria-hidden="true">
              <span className="faq-toggle-line faq-line-h"></span>
              <span className="faq-toggle-line faq-line-v"></span>
            </span>
          </button>
          <div
            className="faq-answer-panel"
            id="faq-panel-4"
            role="region"
            aria-labelledby="faq-btn-4"
            style={{ maxHeight: openIndex === 3 ? '500px' : '0px', opacity: openIndex === 3 ? 1 : 0, overflow: 'hidden', transition: 'max-height 0.35s ease, opacity 0.3s ease' }}
          >
            <div className="faq-answer-inner">
              <p className="faq-answer-text">
                The course duration is 4 to 6 months depending on whether you opt for the fast-track intensive or comprehensive master track. We offer flexible morning, afternoon, evening, and weekend batches to accommodate college students, working professionals, and job seekers.
              </p>
            </div>
          </div>
        </div>

        
        <div className={`faq-item ${openIndex === 4 ? 'is-open' : ''}`} data-faq-index="5">
          <button
            type="button"
            className="faq-question-btn"
            id="faq-btn-5"
            aria-expanded={openIndex === 4}
            aria-controls="faq-panel-5"
            onClick={() => toggle(4)}
          >
            <span className="faq-question-text">Do you provide placement assistance and career support?</span>
            <span className="faq-toggle-box" aria-hidden="true">
              <span className="faq-toggle-line faq-line-h"></span>
              <span className="faq-toggle-line faq-line-v"></span>
            </span>
          </button>
          <div
            className="faq-answer-panel"
            id="faq-panel-5"
            role="region"
            aria-labelledby="faq-btn-5"
            style={{ maxHeight: openIndex === 4 ? '500px' : '0px', opacity: openIndex === 4 ? 1 : 0, overflow: 'hidden', transition: 'max-height 0.35s ease, opacity 0.3s ease' }}
          >
            <div className="faq-answer-inner">
              <p className="faq-answer-text">
                Yes. Our dedicated career desk provides tech resume preparation, GitHub portfolio audits, technical mock interviews (data structures, REST design, coding challenges), and direct recruitment drives with hiring partners in Bhopal, Indore, and across Central India.
              </p>
            </div>
          </div>
        </div>

        
        <div className={`faq-item ${openIndex === 5 ? 'is-open' : ''}`} data-faq-index="6">
          <button
            type="button"
            className="faq-question-btn"
            id="faq-btn-6"
            aria-expanded={openIndex === 5}
            aria-controls="faq-panel-6"
            onClick={() => toggle(5)}
          >
            <span className="faq-question-text">Can I visit the M.P. Nagar center before deciding?</span>
            <span className="faq-toggle-box" aria-hidden="true">
              <span className="faq-toggle-line faq-line-h"></span>
              <span className="faq-toggle-line faq-line-v"></span>
            </span>
          </button>
          <div
            className="faq-answer-panel"
            id="faq-panel-6"
            role="region"
            aria-labelledby="faq-btn-6"
            style={{ maxHeight: openIndex === 5 ? '500px' : '0px', opacity: openIndex === 5 ? 1 : 0, overflow: 'hidden', transition: 'max-height 0.35s ease, opacity 0.3s ease' }}
          >
            <div className="faq-answer-inner">
              <p className="faq-answer-text">
                Absolutely. We strongly recommend scheduling a free in-person career counselling visit. You can tour our smart classrooms, inspect our dedicated workstation labs, meet the senior engineering trainers, and review past student projects before making any commitment.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>

  </div>
</section>
    </>
  );
}
