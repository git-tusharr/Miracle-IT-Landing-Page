'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/utils/analytics';
import { loadGsap } from '@/utils/loadGsap';

const STEPS = [
  {
    num: '01',
    navText: 'Career Goal',
    stepText: 'Step 1 of 5',
    title: 'Share Your Career Goal',
    detail: 'Whether you want to enter software engineering, data analytics, crack campus placements, or pivot from a non-technical job, we start by understanding your desired destination.',
    tags: ['Target Role Evaluation', 'Placement Readiness', 'Career Pivot Goals']
  },
  {
    num: '02',
    navText: 'Background',
    stepText: 'Step 2 of 5',
    title: 'Discuss Your Background',
    detail: 'We review your academic degree stream (B.Tech, BCA, B.Sc, B.Com, MBA), programming comfort, mathematical foundation, and how many hours weekly you can dedicate to hands-on lab practice.',
    tags: ['Degree Audit', 'Logic Comfort', 'Weekly Availability']
  },
  {
    num: '03',
    navText: 'Course Tracks',
    stepText: 'Step 3 of 5',
    title: 'Explore Course Options',
    detail: 'We narrow down multiple domains to the 1 or 2 specific technical tracks that match your natural strengths, academic background, and hiring demand across Bhopal and national tech hubs.',
    tags: ['Full Stack Web', 'Data & Analytics', 'AI/ML & Cloud']
  },
  {
    num: '04',
    navText: 'Action Plan',
    stepText: 'Step 4 of 5',
    title: 'Plan Your Next Step',
    detail: 'You receive a milestone timeline: core concepts to master, practical capstone projects to build, and GitHub portfolio standards required to pass technical developer interviews.',
    tags: ['Milestone Roadmap', 'Capstone Timeline', 'Interview Prep']
  },
  {
    num: '05',
    navText: 'Campus Visit',
    stepText: 'Final Step • Campus Visit',
    title: 'Visit & Get In-Person Guidance',
    detail: 'Walk into our M.P. Nagar center at your chosen time. Meet senior faculty in person, test out workstations, inspect previous student code, and make a confident, pressure-free decision.',
    tags: [],
    hasCta: true
  }
];

export default function CounsellingProcessSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const panels = Array.from(section.querySelectorAll('.counselling-step-panel'));
    const pills = Array.from(section.querySelectorAll('.counselling-nav-pill'));
    if (panels.length < 2) return;

    const prefersReducedMotion = () =>
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion()) {
      panels.forEach((p) => {
        p.classList.add('is-active');
        p.style.opacity = '1';
        p.style.visibility = 'visible';
        p.style.transform = 'none';
        p.style.pointerEvents = 'auto';
      });
      return;
    }

    let cancelled = false;
    let ctx = null;
    let loadHandler = null;

    loadGsap().then((loaded) => {
      if (cancelled || !loaded) return;
      const { gsap, ScrollTrigger } = loaded;

      loadHandler = () => ScrollTrigger.refresh();
      window.addEventListener('load', loadHandler, { passive: true, once: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) ScrollTrigger.refresh();
        });
      }

      // Exact port of original d:\Tushar\miracle-it-career-academy\components\counselling-process\counselling-process.js
      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        // DESKTOP & LARGE TABLETS (>= 992px)
        mm.add('(min-width: 992px)', () => {
          panels.forEach((p, idx) => {
            const outer = p.querySelector('.step-outer');
            if (idx === 0) {
              gsap.set(p, { autoAlpha: 1, zIndex: 10, immediateRender: true });
              p.classList.add('is-active');
              if (outer) gsap.set(outer, { y: 0, opacity: 1, scale: 1, immediateRender: true });
            } else {
              gsap.set(p, { autoAlpha: 0, zIndex: 1, immediateRender: true });
              p.classList.remove('is-active');
              if (outer) gsap.set(outer, { y: 30, opacity: 0, scale: 0.96, immediateRender: true });
            }
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: section,
              start: 'top 76px',
              end: '+=2800',
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 1.0,
              snap: {
                snapTo: [0, 0.25, 0.5, 0.75, 1.0],
                duration: { min: 0.25, max: 0.5 },
                delay: 0.18,
                ease: 'power1.out'
              },
              onUpdate: (self) => {
                const p = self.progress;
                const activeIndex = Math.min(Math.floor(p * 4 + 0.5), 4);

                pills.forEach((pill, idx) => {
                  const isActive = idx === activeIndex;
                  pill.classList.toggle('is-active', isActive);
                  pill.setAttribute('aria-selected', isActive ? 'true' : 'false');
                });

                panels.forEach((panel, idx) => {
                  panel.classList.toggle('is-active', idx === activeIndex);
                });
              }
            }
          });

          // Sequence the 4 transitions with deliberate dwell windows (0.35 dwell + 0.65 transition)
          for (let i = 0; i < panels.length - 1; i++) {
            const current = panels[i];
            const next = panels[i + 1];
            const curOuter = current.querySelector('.step-outer');
            const nextOuter = next.querySelector('.step-outer');

            const transitionStart = i + 0.35;
            const transitionEnd = i + 1.0;

            if (curOuter) {
              tl.to(curOuter, {
                y: -26,
                opacity: 0,
                scale: 0.96,
                ease: 'power1.inOut',
                duration: 0.65
              }, transitionStart);
            }
            tl.set(current, { autoAlpha: 0, zIndex: 1 }, transitionEnd);

            tl.set(next, { autoAlpha: 1, zIndex: 10 + i }, transitionStart);
            if (nextOuter) {
              tl.fromTo(
                nextOuter,
                { y: 30, opacity: 0, scale: 0.96 },
                { y: 0, opacity: 1, scale: 1, ease: 'power1.inOut', duration: 0.65 },
                transitionStart
              );
            }
          }

          const pillCleanups = pills.map((pill) => {
            const clickHandler = (e) => {
              e.preventDefault();
              const targetIndex = parseInt(pill.getAttribute('data-step-target'), 10);
              if (isNaN(targetIndex)) return;
              const st = tl.scrollTrigger;
              if (st) {
                const targetProgress = targetIndex / (panels.length - 1);
                const targetScroll = st.start + (st.end - st.start) * targetProgress;
                window.scrollTo({ top: targetScroll + 2, behavior: 'smooth' });
              }
            };
            pill.addEventListener('click', clickHandler);
            return () => pill.removeEventListener('click', clickHandler);
          });

          const settleTimer = setTimeout(() => {
            ScrollTrigger.refresh();
          }, 250);

          return () => {
            clearTimeout(settleTimer);
            pillCleanups.forEach((fn) => fn());
          };
        });

        // MOBILE & TABLET (< 992px)
        mm.add('(max-width: 991px)', () => {
          panels.forEach((p) => {
            gsap.set(p, { clearProps: 'all' });
            const outer = p.querySelector('.step-outer');
            if (outer) gsap.set(outer, { clearProps: 'all' });
            p.classList.add('is-active');
          });

          const mobilePillCleanups = pills.map((pill) => {
            const clickHandler = (e) => {
              e.preventDefault();
              const targetIndex = parseInt(pill.getAttribute('data-step-target'), 10);
              if (isNaN(targetIndex) || !panels[targetIndex]) return;
              panels[targetIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
              pills.forEach((p, i) => {
                p.classList.toggle('is-active', i === targetIndex);
                p.setAttribute('aria-selected', i === targetIndex ? 'true' : 'false');
              });
            };
            pill.addEventListener('click', clickHandler);
            return () => pill.removeEventListener('click', clickHandler);
          });

          let activeObserver = null;
          if ('IntersectionObserver' in window) {
            activeObserver = new IntersectionObserver((entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  const idx = parseInt(entry.target.getAttribute('data-step-index'), 10);
                  if (!isNaN(idx)) {
                    pills.forEach((p, i) => {
                      p.classList.toggle('is-active', i === idx);
                      p.setAttribute('aria-selected', i === idx ? 'true' : 'false');
                    });
                  }
                }
              });
            }, { threshold: 0.5 });
            panels.forEach((panel) => activeObserver.observe(panel));
          }

          return () => {
            mobilePillCleanups.forEach((fn) => fn());
            if (activeObserver) activeObserver.disconnect();
          };
        });
      }, section);
    });

    return () => {
      cancelled = true;
      if (loadHandler) window.removeEventListener('load', loadHandler);
      if (ctx) ctx.revert();
    };
  }, []);

  const handleCtaClick = (ctaType, text) => {
    trackEvent('cta_click', {
      cta_type: ctaType,
      cta_text: text,
      section: 'counselling_process'
    });
  };

  return (
    <section ref={sectionRef} className="section counselling-process-section" id="counselling-process" data-theme="cyan">
      {/* Space Stars Background */}
      <div className="stars-bg-container" aria-hidden="true">
        <div id="stars"></div>
        <div id="stars2"></div>
        <div id="stars3"></div>
      </div>

      <div className="counselling-pin-wrapper" id="counsellingPinWrapper">
        <div className="counselling-sticky-viewport" id="counsellingStickyViewport">
          <div className="container counselling-container">
            {/* Header */}
            <div className="section-header counselling-header">
              <span className="section-tag">Step-by-Step Experience</span>
              <h2>How the Free Counselling Visit Works</h2>
              <p className="text-lead">A transparent 5-step journey to complete clarity on your career direction.</p>
            </div>

            {/* Interactive 5-Step Progress Pill Navigation */}
            <nav className="counselling-step-nav" id="counsellingStepNav" aria-label="5-Step Counselling Process">
              {STEPS.map((st, idx) => (
                <button
                  key={st.num}
                  className={`counselling-nav-pill ${idx === 0 ? 'is-active' : ''}`}
                  data-step-target={idx}
                  type="button"
                  aria-selected={idx === 0}
                >
                  <span className="pill-dot"></span>
                  <span className="pill-num">{st.num}</span>
                  <span className="pill-text">{st.navText}</span>
                </button>
              ))}
            </nav>

            {/* 5-Step Centered Cards Stage Window */}
            <div className="process-scroll-window" id="processScrollWindow">
              <div className="process-steps-container" id="processStepsTrack">
                {STEPS.map((st, idx) => (
                  <div
                    key={st.num}
                    className={`counselling-step-panel ${idx === 0 ? 'is-active' : ''} ${st.hasCta ? 'highlight-step' : ''}`}
                    id={`stepPanel${idx}`}
                    data-step-index={idx}
                  >
                    <div className="step-outer">
                      <div className="step-card bento-spotlight tilt-card">
                        <div className="step-card-header">
                          <div className="step-badge-number">{st.num}</div>
                          <span className={`step-indicator-pill ${st.hasCta ? 'pill-active' : ''}`}>
                            {st.stepText}
                          </span>
                        </div>
                        <h3 className="step-title">{st.title}</h3>
                        <p className="step-detail">{st.detail}</p>
                        {st.tags.length > 0 && (
                          <div className="step-tags-row">
                            {st.tags.map((tag) => (
                              <span key={tag} className="step-chip">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        {st.hasCta && (
                          <div className="step-actions-row">
                            <Link
                              href="#counselling-form"
                              className="btn btn-primary btn-md btn-magnetic"
                              onClick={() => handleCtaClick('process_book_slot', 'Book Your Free Counselling Slot Now')}
                            >
                              Book Your Free Counselling Slot Now →
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
