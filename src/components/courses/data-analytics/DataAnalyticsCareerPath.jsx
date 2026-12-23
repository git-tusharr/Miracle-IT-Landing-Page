'use client';

import { useState, useEffect, useRef } from 'react';

const CAREER_STAGES = [
  {
    step: 1,
    tag: 'Starting Role',
    role: 'Entry-Level Data Analyst',
    salary: '₹3 – 5 LPA',
    barWidth: 22,
    skills: 'Excel, MySQL & core reporting'
  },
  {
    step: 2,
    tag: 'Core Analyst',
    role: 'Data Analyst',
    salary: '₹5 – 8 LPA',
    barWidth: 38,
    skills: 'Python, Pandas, Power BI & Tableau'
  },
  {
    step: 3,
    tag: 'Senior Specialist',
    role: 'Senior Data Analyst',
    salary: '₹8 – 12 LPA',
    barWidth: 56,
    skills: 'ETL pipelines, KPI strategy & Gen AI'
  },
  {
    step: 4,
    tag: 'Leadership',
    role: 'Analytics Manager',
    salary: '₹12 – 18 LPA',
    barWidth: 76,
    skills: 'Team leadership & BI architecture'
  },
  {
    step: 5,
    tag: 'Peak Track',
    role: 'Data Scientist',
    salary: '₹25+ LPA',
    barWidth: 100,
    skills: 'ML, Gen AI & Agentic AI systems',
    isPeak: true
  }
];

const THRESHOLDS = [0.02, 0.24, 0.46, 0.68, 0.88];

export default function DataAnalyticsCareerPath() {
  const sectionRef = useRef(null);
  const progressBarRef = useRef(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeStage, setActiveStage] = useState(1);
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const rootPage = document.querySelector('.course-theme-data-analytics');
    if (!prefersReduced && rootPage) {
      rootPage.classList.add('da-motion-ready');
    }

    // Reveal animation for cards across the Data Analytics course page
    const revealEls = Array.from(
      document.querySelectorAll(
        '.course-theme-data-analytics .audience-card, .course-theme-data-analytics .project-card, .course-theme-data-analytics .support-card, .course-theme-data-analytics .spec-card, .course-theme-data-analytics .faq-item'
      )
    );

    revealEls.forEach((el) => {
      el.setAttribute('data-da-reveal', '');
      const idx = el.parentElement ? Array.from(el.parentElement.children).indexOf(el) : 0;
      el.style.setProperty('--da-delay', `${Math.min(idx * 65, 320)}ms`);
    });

    let observer = null;
    if (!prefersReduced && 'IntersectionObserver' in window && revealEls.length) {
      observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-da-revealed');
            obs.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-da-revealed'));
    }

    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
    let rafId = null;

    const update = () => {
      rafId = null;
      const vh = window.innerHeight || 800;
      setIsDesktop(window.innerWidth >= 1024);

      if (progressBarRef.current) {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
        const pct = clamp((window.scrollY / maxScroll) * 100, 0, 100);
        progressBarRef.current.style.width = `${pct.toFixed(2)}%`;
      }

      if (prefersReduced) {
        setScrollProgress(1);
        setActiveStage(5);
        return;
      }

      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const start = vh * 0.86;
      const end = vh * 0.24;
      const raw = clamp((start - rect.top) / Math.max(1, start - end + rect.height * 0.18), 0, 1);
      setScrollProgress(raw);

      let stage = 1;
      THRESHOLDS.forEach((t, idx) => {
        if (raw >= t) stage = idx + 1;
      });
      setActiveStage(stage);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (observer) observer.disconnect();
    };
  }, []);

  const pctStr = `${(scrollProgress * 100).toFixed(1)}%`;
  const currentStageObj = CAREER_STAGES[activeStage - 1] || CAREER_STAGES[0];

  return (
    <>
      <div className="da-page-progress" aria-hidden="true">
        <span className="da-page-progress-bar" ref={progressBarRef}></span>
      </div>

      <section
        className="da-career-path-section"
        id="career-path"
        ref={sectionRef}
        aria-label="Advertised Career Path and Salary Ranges"
      >
        <div className="container">
          <div className="da-career-shell">
            <div className="da-career-head">
              <div>
                <span className="da-career-live-pill">
                  <span className="da-live-dot" aria-hidden="true"></span>
                  <span>SCROLL-TRACKED GROWTH LADDER</span>
                </span>
                <h2 className="da-career-title">Advertised Career Path &amp; Salary Ranges</h2>
                <p className="da-career-sub">
                  Scroll to watch your career progression animate from your first Data Analyst role up to Data Scientist.
                </p>
              </div>
              <div className="da-career-readout" aria-live="polite">
                <span>
                  Stage <strong>{activeStage}</strong> / 5
                </span>
                <span className="da-readout-sep" aria-hidden="true">•</span>
                <strong className="da-readout-sal">{currentStageObj.salary}</strong>
              </div>
            </div>

            <div className="da-career-ladder">
              <div className="da-career-rail" aria-hidden="true">
                <span
                  className="da-career-rail-fill"
                  style={isDesktop ? { width: pctStr, height: '100%' } : { height: pctStr, width: '100%' }}
                ></span>
                <span
                  className="da-career-rail-beacon"
                  style={isDesktop ? { left: pctStr, top: '50%' } : { top: pctStr, left: '50%' }}
                ></span>
              </div>

              {CAREER_STAGES.map((stage, idx) => {
                const isLit = scrollProgress >= THRESHOLDS[idx] || activeStage >= stage.step;
                const isCurrent = activeStage === stage.step;
                return (
                  <article
                    key={stage.role}
                    className={`da-career-step${isLit ? ' is-lit' : ''}${isCurrent ? ' is-current' : ''}${stage.isPeak ? ' is-peak' : ''}`}
                    style={{ '--da-bar-w': `${stage.barWidth}%` }}
                    onMouseEnter={() => setActiveStage(stage.step)}
                    onClick={() => setActiveStage(stage.step)}
                  >
                    <div className="da-career-node" aria-hidden="true">
                      0{stage.step}
                    </div>
                    <div className="da-career-card">
                      <span className={`da-career-tag${stage.isPeak ? ' is-peak' : ''}`}>
                        {stage.tag}
                      </span>
                      <h3 className="da-career-role">{stage.role}</h3>
                      <div className={`da-career-salary${stage.isPeak ? ' is-peak' : ''}`}>
                        {stage.salary}
                      </div>
                      <div className={`da-salary-track${stage.isPeak ? ' is-peak' : ''}`} aria-hidden="true">
                        <span className="da-salary-fill"></span>
                      </div>
                      <p className="da-career-skills">{stage.skills}</p>
                    </div>
                  </article>
                );
              })}
            </div>

            <p className="da-career-disclaimer">
              *Advertised indicative salary ranges across India; actual compensation depends on skills, portfolio, experience, and employer.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
