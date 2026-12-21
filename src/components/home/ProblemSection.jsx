'use client';

import Link from 'next/link';
import { trackEvent } from '@/utils/analytics';

export default function ProblemSection() {
  const handleCtaClick = (ctaType, text) => {
    trackEvent('cta_click', {
      cta_type: ctaType,
      cta_text: text,
      section: 'problem'
    });
  };

  const dilemmas = [
    {
      num: '01',
      tag: 'Post-College Gap',
      title: 'Degree Done, Zero Practical Skills',
      img: '/assets/images/dilemma-post-degree.jpg',
      alt: 'Student after college degree realizing practical skills gap',
      summary: 'Cleared all semester exams, but job portals demand live frameworks and deployment skills never taught in college.',
      trap: 'Wasting 6–12 months on theory without building a single deployable app.',
      fix: 'Build 3 production capstone apps with 1-on-1 code reviews in M.P. Nagar.',
      cta: 'Bridge The Practical Gap',
      ctaType: 'dilemma_solve_1'
    },
    {
      num: '02',
      tag: 'Roadmap Confusion',
      title: 'Overwhelmed by 10+ Tech Courses',
      img: '/assets/images/dilemma-course-confusion.jpg',
      alt: 'Student overwhelmed by dozens of tech roadmaps',
      summary: 'Full Stack, AI/ML, Cloud, or DevOps? Picking based on hype without assessing personal logic aptitude leads to burnout.',
      trap: "Paying high fees for a trendy course that doesn't match your strengths.",
      fix: 'Free 1-on-1 logic & aptitude assessment before enrolling in any track.',
      cta: 'Assess Your Aptitude Free',
      ctaType: 'dilemma_solve_2'
    },
    {
      num: '03',
      tag: 'The Tutorial Trap',
      title: 'Trapped in the YouTube Tutorial Loop',
      img: '/assets/images/dilemma-tutorial-hell.jpg',
      alt: 'Developer trapped in passive video playlists with blank IDE',
      summary: 'Watching video playlists feels productive until you open a blank IDE with zero mentor feedback on your code.',
      trap: 'Collecting superficial certificates with zero GitHub portfolio proof.',
      fix: 'Daily workstation coding sprints with senior developers in Bhopal.',
      cta: 'Break The Tutorial Loop',
      ctaType: 'dilemma_solve_3'
    }
  ];

  return (
    <section className="section problem-section" id="problem">
      <div className="container">
        {/* Section Header */}
        <div className="section-header problem-header">
          <span className="section-tag">Career Dilemmas We Solve</span>
          <h2 className="problem-main-heading">Sound Familiar? You Are Not Alone in This Dilemma.</h2>
          <p className="text-lead problem-lead">
            College gives you the degree, but tech companies hire for production code. Here is how we bridge the gap.
          </p>
        </div>

        {/* The 3 Core Student Dilemma Cards Grid */}
        <div className="problem-cards-grid">
          {dilemmas.map((d, i) => (
            <div key={d.num} className="card problem-card bento-spotlight" data-dilemma-index={i}>
              <div className="problem-card-media">
                <img
                  src={d.img}
                  alt={d.alt}
                  className="problem-card-img"
                  width={600}
                  height={338}
                  loading="lazy"
                />
                <div className="problem-media-scrim"></div>
                <div className="problem-badge-row">
                  <span className="dilemma-num-pill">{d.num}</span>
                  <span className="dilemma-tag-pill">{d.tag}</span>
                </div>
              </div>

              <div className="problem-card-body">
                <h3 className="problem-title">{d.title}</h3>
                <p className="problem-summary">{d.summary}</p>

                <div className="problem-contrast-flow">
                  <div className="contrast-row trap-row">
                    <span className="contrast-badge trap-badge">
                      <span className="dot-indicator trap-dot"></span> The Dilemma
                    </span>
                    <p className="contrast-text">{d.trap}</p>
                  </div>

                  <div className="contrast-row fix-row">
                    <span className="contrast-badge fix-badge">
                      <span className="dot-indicator fix-dot"></span> Miracle IT Fix
                    </span>
                    <p className="contrast-text">{d.fix}</p>
                  </div>
                </div>

                <div className="problem-card-action">
                  <Link
                    href="#counselling-form"
                    className="problem-action-btn"
                    onClick={() => handleCtaClick(d.ctaType, d.cta)}
                  >
                    <span>{d.cta}</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Reassuring Empathetic Consultation Banner */}
        <div className="problem-transition-banner">
          <div className="transition-content">
            <div className="transition-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <div className="transition-text-wrap">
              <div className="transition-kicker">
                <span className="transition-kicker-dot"></span>
                Free Career Guidance &amp; Consultation
              </div>
              <h4 className="transition-heading">
                <span className="transition-heading-accent">Don&apos;t guess with your career.</span> Get clarity before choosing your next step.
              </h4>
              <p className="transition-sub">
                Visit our M.P. Nagar center for a <strong className="transition-sub-bold">free 30-minute consultation</strong> with a senior mentor.
                <span className="transition-trust-pill">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  Zero sales pressure, complete honesty.
                </span>
              </p>
            </div>
          </div>
          <Link
            href="#counselling-form"
            className="btn btn-primary btn-lg transition-cta-btn"
            onClick={() => handleCtaClick('problem_cta_discuss', 'Discuss Your Dilemma With A Counsellor')}
          >
            <span>Discuss Your Dilemma With A Counsellor</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
