'use client';

import { useState } from 'react';

export default function AimlFAQ() {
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
          Straightforward answers about our AI &amp; Machine Learning course, GPU workstation lab, math foundations, and free 1-on-1 career counselling in M.P. Nagar, Bhopal.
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
            <span className="faq-question-text">Do I need an advanced mathematics or coding background to learn AI &amp; Machine Learning?</span>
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
                No! The course starts with clean Python fundamentals, progressive NumPy vectorized array manipulation, and intuitive linear algebra. You do not need to memorize abstract formulas before joining — we teach mathematical intuition visually alongside code implementations.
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
            <span className="faq-question-text">What libraries, frameworks, and AI tools will I master?</span>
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
                You will master: Python 3, NumPy, Pandas, Matplotlib/Seaborn, Scikit-Learn, XGBoost, PyTorch (Tensors, Autograd, CNNs), TensorFlow / Keras, OpenCV for computer vision, FastAPI for prediction REST endpoints, Docker for model containerization, and OpenAI LLM APIs with vector databases (ChromaDB / FAISS).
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
            <span className="faq-question-text">Will I get access to high-performance workstations for deep learning model training?</span>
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
                Yes! Every enrolled student is assigned a dedicated workstation in our air-conditioned M.P. Nagar lab. Systems are equipped with pre-configured CUDA environments, JupyterLab, and VS Code, ensuring you can train neural networks and run OpenCV video processing smoothly.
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
            <span className="faq-question-text">What real-world projects will I build for my GitHub portfolio?</span>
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
                You will construct 3 verified production capstones: (1) PredicTx — Clinical Healthcare Diagnostic ML System using Scikit-Learn &amp; SHAP values, (2) VisionGuard — Real-Time Industrial Defect Detection using PyTorch CNNs &amp; OpenCV, and (3) DocuMind — Enterprise RAG Knowledge Assistant serving LLM endpoints via FastAPI and Docker.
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
            <span className="faq-question-text">What job roles can I apply for after completing this AI/ML course?</span>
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
                Graduates are qualified for roles including Junior Machine Learning Engineer, Applied AI Developer, Data Scientist (Associate), Computer Vision Engineer, GenAI Integration Specialist, and Python Data Engineer across tech startups, IT firms, and enterprise innovation centers.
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
            <span className="faq-question-text">Can I visit the M.P. Nagar center to inspect the lab and meet mentors?</span>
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
                Yes! We encourage every prospective student to book a free 1-on-1 counselling visit. You can walk through our workstation lab, test sample models on our machines, review past student capstone GitHub repos, and receive a customized career roadmap from our senior faculty.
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
