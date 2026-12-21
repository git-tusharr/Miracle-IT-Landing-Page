'use client';

import { useState } from 'react';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0); // 0 is open by default

  const faqs = [
    {
      q: 'Which course is right for me if I am a beginner?',
      a: 'Our counselling team first understands your current education, interests, career goal, and technical background before suggesting a suitable learning path.'
    },
    {
      q: 'Do I need prior coding or technical experience?',
      a: 'No. Several of our programs are designed to help beginners build their fundamentals step by step. The exact starting point depends on your background and chosen course.'
    },
    {
      q: 'What happens during the free career counselling visit?',
      a: 'You can discuss your career goals, understand the available courses, ask questions about the learning process, and get guidance on which path may suit your current situation.'
    },
    {
      q: 'Are practical projects included in the courses?',
      a: 'The programs are designed around practical learning, including hands-on exercises, projects, lab work, and technology-focused practice relevant to the selected course.'
    },
    {
      q: 'Where is Miracle IT Career Academy located?',
      a: 'Miracle IT Career Academy is located in M.P. Nagar, Bhopal.'
    },
    {
      q: 'How can I book a free counselling visit?',
      a: 'Use the "Book Free Career Counselling Visit" CTA and submit your details or contact the academy to arrange a suitable visit time.'
    }
  ];

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section className="section faq-section" id="faq" data-theme="midnight-slate">
      <div className="container faq-container">
        {/* LEFT COLUMN: Large Editorial Heading & Context (35–40% width) */}
        <div className="faq-editorial-col">
          <div className="faq-sticky-header">
            <span className="section-tag faq-kicker">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                <line x1="12" y1="17" x2="12.01" y2="17"></line>
              </svg>
              <span>Common Enquiries</span>
            </span>

            <h2 className="faq-editorial-title">
              Frequently <br className="faq-desktop-br" />Asked Questions
            </h2>

            <p className="faq-editorial-sub">
              Straightforward answers about our practical courses, beginner eligibility, and free 1-on-1 career counselling in M.P. Nagar, Bhopal.
            </p>

            <div className="faq-editorial-help">
              <p className="faq-help-label">Have a different question?</p>
              <a href="#counselling-form" className="btn btn-outline btn-sm faq-counselling-btn">
                <span>Talk to a Counsellor</span>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Vertical Accordion List (60–65% width) */}
        <div className="faq-accordion-col">
          <div className="faq-accordion" id="faqAccordion">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className={`faq-item ${isOpen ? 'is-open' : ''}`} data-faq-index={idx + 1}>
                  <button
                    type="button"
                    className="faq-question-btn"
                    id={`faq-btn-${idx + 1}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx + 1}`}
                    onClick={() => toggle(idx)}
                  >
                    <span className="faq-question-text">{faq.q}</span>
                    <span className="faq-toggle-box" aria-hidden="true">
                      <span className="faq-toggle-line faq-line-h"></span>
                      <span className="faq-toggle-line faq-line-v"></span>
                    </span>
                  </button>
                  <div
                    className="faq-answer-panel"
                    id={`faq-panel-${idx + 1}`}
                    role="region"
                    aria-labelledby={`faq-btn-${idx + 1}`}
                    style={{
                      maxHeight: isOpen ? '300px' : '0px',
                      opacity: isOpen ? 1 : 0,
                      overflow: 'hidden',
                      transition: 'max-height 0.35s ease, opacity 0.3s ease'
                    }}
                  >
                    <div className="faq-answer-inner">
                      <p className="faq-answer-text">{faq.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
