'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/utils/analytics';
import { loadGsap } from '@/utils/loadGsap';

const PROFILES = [
  {
    num: '01',
    label: 'Tech & CS',
    badge: 'Engineering & Tech Degrees',
    title: 'B.Tech / BE / BCA / MCA / B.Sc (CS/IT)',
    desc: 'You already have basic exposure to computer fundamentals or coding syntax, but need hands-on production experience, Git workflows, backend architectures, and project readiness to crack entry-level developer interviews.',
    tracks: ['Full Stack Development', 'Cybersecurity', 'DevOps'],
    fit: 'Direct match: Fast-track to architecture & project capstones',
    btnText: 'Explore Tech Roadmap',
    ctaType: 'who_card_1_counsel',
    cardClass: 'who-card-tech',
    accentColor: '#FF7A00',
    accentGlow: 'rgba(255, 122, 0, 0.4)'
  },
  {
    num: '02',
    label: 'Data & Math',
    badge: 'Analytical Mindsets',
    title: 'Math / Stats / Economics / AI Students',
    desc: 'You enjoy data, pattern recognition, and statistics. You want to learn how to manipulate large datasets, build analytical dashboards, and explore data science or machine learning fundamentals.',
    tracks: ['Data Analytics', 'Python & SQL', 'AI / ML Fundamentals'],
    fit: 'Direct match: Analytical Modeling & Predictive Pipelines',
    btnText: 'Explore Data Roadmap',
    ctaType: 'who_card_2_counsel',
    cardClass: 'who-card-data',
    accentColor: '#06B6D4',
    accentGlow: 'rgba(6, 182, 212, 0.4)'
  },
  {
    num: '03',
    label: 'Non-Tech',
    badge: 'Commerce & Management',
    title: 'B.Com / M.Com / BBA / MBA Graduates',
    desc: 'You do not have a prior programming background, but want to enter high-growth tech or tech-adjacent operations, business intelligence, or digital workflows without being overwhelmed by intense theory.',
    tracks: ['Business Data Analytics', 'Foundational IT Bridge'],
    fit: 'Zero-Code Bridge: Business Intelligence & Logic Systems',
    btnText: 'Explore Bridge Roadmap',
    ctaType: 'who_card_3_counsel',
    cardClass: 'who-card-commerce',
    accentColor: '#F59E0B',
    accentGlow: 'rgba(245, 158, 11, 0.4)'
  },
  {
    num: '04',
    label: 'Switchers',
    badge: 'Working Professionals',
    title: 'Working Professionals Looking to Switch',
    desc: 'Currently in customer support, sales, BPO, or non-technical roles and aiming to pivot into software engineering or specialized IT roles through focused weekend or evening training.',
    tracks: ['Full Stack Web', 'Cloud Infrastructure'],
    fit: 'Flexible Shift: Weekend Cohorts & 1-on-1 Mentorship',
    btnText: 'Explore Switch Roadmap',
    ctaType: 'who_card_4_counsel',
    cardClass: 'who-card-switcher',
    accentColor: '#2563EB',
    accentGlow: 'rgba(37, 99, 235, 0.4)'
  }
];

export default function WhoCanJoinSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const stackContainer = section.querySelector('#whoStackContainer');
    const deck = section.querySelector('#whoStackDeck');
    const cards = Array.from(section.querySelectorAll('.who-stack-card'));
    const pills = Array.from(section.querySelectorAll('.who-nav-pill'));
    if (!stackContainer || cards.length < 2) return;

    const prefersReducedMotion = () =>
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion()) {
      cards.forEach((card) => {
        card.style.opacity = '1';
        card.style.transform = 'none';
      });
      return;
    }

    let cancelled = false;
    let ctx = null;
    let resizeHandler = null;
    let loadHandler = null;

    const syncDeckHeight = () => {
      if (window.innerWidth >= 769 && deck) {
        const heights = cards.map((c) => c.scrollHeight || c.offsetHeight || 380);
        const maxHeight = Math.max(...heights, 400);
        deck.style.minHeight = `${maxHeight + 20}px`;
      } else if (deck) {
        deck.style.minHeight = 'auto';
      }
    };

    loadGsap().then((loaded) => {
      if (cancelled || !loaded) return;
      const { gsap, ScrollTrigger } = loaded;

      syncDeckHeight();

      resizeHandler = () => syncDeckHeight();
      loadHandler = () => { syncDeckHeight(); ScrollTrigger.refresh(); };
      window.addEventListener('resize', resizeHandler);
      window.addEventListener('load', loadHandler, { passive: true, once: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          if (!cancelled) {
            syncDeckHeight();
            ScrollTrigger.refresh();
          }
        });
      }

      // Exact port of original d:\Tushar\miracle-it-career-academy\components\who-can-join\who-can-join.js
      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();

        // DESKTOP & TABLET (>= 769px)
        mm.add('(min-width: 769px)', () => {
          syncDeckHeight();

          cards.forEach((card, index) => {
            gsap.set(card, {
              zIndex: index + 1,
              scale: 1,
              yPercent: index === 0 ? 0 : 112,
              y: 0,
              opacity: index === 0 ? 1 : 0,
              transformOrigin: 'top center',
              immediateRender: true
            });
          });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stackContainer,
              start: 'top 95px',
              end: '+=2600',
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              scrub: 1.0,
              snap: {
                snapTo: [0, 0.3333, 0.6666, 1.0],
                duration: { min: 0.25, max: 0.5 },
                delay: 0.18,
                ease: 'power1.out'
              },
              onUpdate: (self) => {
                const p = self.progress;
                const activeIndex = Math.min(Math.floor(p * 3 + 0.5), 3);
                pills.forEach((pill, idx) => {
                  const isActive = idx === activeIndex;
                  pill.classList.toggle('is-active', isActive);
                  pill.setAttribute('aria-selected', isActive ? 'true' : 'false');
                });
              }
            }
          });

          // Segment 1
          tl.to(cards[1], { yPercent: 0, opacity: 1, ease: 'power1.out', duration: 1 }, 0);
          tl.to(cards[0], { scale: 0.94, y: -22, opacity: 0.65, ease: 'power1.out', duration: 1 }, 0);

          // Segment 2
          tl.to(cards[2], { yPercent: 0, opacity: 1, ease: 'power1.out', duration: 1 }, 1);
          tl.to(cards[1], { scale: 0.94, y: -22, opacity: 0.65, ease: 'power1.out', duration: 1 }, 1);
          tl.to(cards[0], { scale: 0.88, y: -42, opacity: 0.35, ease: 'power1.out', duration: 1 }, 1);

          // Segment 3
          tl.to(cards[3], { yPercent: 0, opacity: 1, ease: 'power1.out', duration: 1 }, 2);
          tl.to(cards[2], { scale: 0.94, y: -22, opacity: 0.65, ease: 'power1.out', duration: 1 }, 2);
          tl.to(cards[1], { scale: 0.88, y: -42, opacity: 0.35, ease: 'power1.out', duration: 1 }, 2);
          tl.to(cards[0], { scale: 0.82, y: -60, opacity: 0.18, ease: 'power1.out', duration: 1 }, 2);

          const pillCleanups = pills.map((pill) => {
            const clickHandler = (e) => {
              e.preventDefault();
              const targetIndex = parseInt(pill.getAttribute('data-card-target'), 10);
              if (isNaN(targetIndex)) return;
              const st = tl.scrollTrigger;
              if (st) {
                const targetProgress = targetIndex / (cards.length - 1);
                const targetScroll = st.start + (st.end - st.start) * targetProgress;
                window.scrollTo({ top: targetScroll + 2, behavior: 'smooth' });
              }
            };
            pill.addEventListener('click', clickHandler);
            return () => pill.removeEventListener('click', clickHandler);
          });

          const settleTimer = setTimeout(() => {
            syncDeckHeight();
            ScrollTrigger.refresh();
          }, 200);

          return () => {
            clearTimeout(settleTimer);
            pillCleanups.forEach((fn) => fn());
          };
        });

        // MOBILE (< 769px)
        mm.add('(max-width: 768px)', () => {
          cards.forEach((card) => gsap.set(card, { clearProps: 'all' }));
          if (deck) deck.style.minHeight = 'auto';

          const mobilePillCleanups = pills.map((pill) => {
            const clickHandler = (e) => {
              e.preventDefault();
              const targetIndex = parseInt(pill.getAttribute('data-card-target'), 10);
              if (isNaN(targetIndex) || !cards[targetIndex]) return;
              cards[targetIndex].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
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
                  const idx = parseInt(entry.target.getAttribute('data-card-index'), 10);
                  if (!isNaN(idx)) {
                    pills.forEach((p, i) => {
                      p.classList.toggle('is-active', i === idx);
                      p.setAttribute('aria-selected', i === idx ? 'true' : 'false');
                    });
                  }
                }
              });
            }, { threshold: 0.6 });
            cards.forEach((card) => activeObserver.observe(card));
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
      if (resizeHandler) window.removeEventListener('resize', resizeHandler);
      if (loadHandler) window.removeEventListener('load', loadHandler);
      if (ctx) ctx.revert();
    };
  }, []);

  const handleCtaClick = (ctaType, text) => {
    trackEvent('cta_click', {
      cta_type: ctaType,
      cta_text: text,
      section: 'who_can_join'
    });
  };

  return (
    <section ref={sectionRef} className="section who-join-section" id="who-can-join" data-theme="deep-navy">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Target Audiences</span>
          <h2>Which Background Are You Coming From?</h2>
          <p className="text-lead">
            Not every course is suitable for every candidate. Different tracks demand different foundations, and we respect your unique starting point.
          </p>
        </div>

        {/* GSAP Scroll-Stacking Cards Container */}
        <div className="who-stack-container" id="whoStackContainer">
          {/* Navigation Pill Bar */}
          <div className="who-stack-nav" id="whoStackNav" aria-label="Audience Profile Navigation" role="tablist">
            {PROFILES.map((p, idx) => (
              <button
                key={p.num}
                type="button"
                className={`who-nav-pill ${idx === 0 ? 'is-active' : ''}`}
                data-card-target={idx}
                role="tab"
                aria-selected={idx === 0}
                aria-controls={`who-card-${idx}`}
              >
                <span className="pill-num">{p.num}</span>
                <span className="pill-label">{p.label}</span>
              </button>
            ))}
          </div>

          {/* Stacking Card Deck */}
          <div className="who-stack-deck" id="whoStackDeck">
            {PROFILES.map((p, idx) => (
              <article
                key={p.num}
                className={`card who-stack-card ${p.cardClass}`}
                id={`who-card-${idx}`}
                data-card-index={idx}
                style={{
                  '--accent-color': p.accentColor,
                  '--accent-glow': p.accentGlow
                }}
              >
                <div className="who-card-watermark">{p.num}</div>
                <div className="who-card-glow"></div>
                <div className="who-card-inner">
                  <div className="who-header">
                    <div className="who-meta-row">
                      <div className="who-badge">{p.badge}</div>
                      <div className="who-counter">{p.num} / 04</div>
                    </div>
                    <h3 className="who-title">{p.title}</h3>
                  </div>
                  <p className="who-desc">{p.desc}</p>
                  <div className="who-recommended">
                    <span className="rec-label">Common Tracks:</span>
                    {p.tracks.map((t) => (
                      <span key={t} className="rec-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className="who-card-footer">
                    <div className="who-fit-tag">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12"></polyline>
                      </svg>
                      <span>{p.fit}</span>
                    </div>
                    <Link
                      href="#counselling-form"
                      className="who-match-btn"
                      onClick={() => handleCtaClick(p.ctaType, p.btnText)}
                    >
                      <span>{p.btnText}</span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Mandatory Message & Call to Action */}
        <div className="who-cta-box bento-spotlight">
          <div className="who-cta-inner">
            <div className="who-cta-text">
              <h3 style={{ color: '#FFFFFF' }}>Not sure which course fits your background?</h3>
              <p style={{ color: '#E2E8F0' }}>
                That is exactly what the free counselling session is for. We evaluate your academic background, past experience, and aptitude before recommending any course path.
              </p>
            </div>
            <Link
              href="#counselling-form"
              className="btn btn-primary btn-lg who-cta-btn btn-magnetic"
              onClick={() => handleCtaClick('who_discuss_counsellor', 'Discuss Your Career With A Counsellor')}
            >
              <span>Discuss Your Career With A Counsellor</span>
              <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
