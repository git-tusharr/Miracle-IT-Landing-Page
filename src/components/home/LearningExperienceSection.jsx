'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/utils/analytics';
import { loadGsap } from '@/utils/loadGsap';

const FACILITIES = [
  {
    id: 'lab',
    step: 'FACILITY 01 // 04',
    badge: 'Workstation Setup',
    badgeClass: 'badge-lab',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: 'Dedicated Computer Lab & Coding Bays',
    desc: 'Modern developer workstations pre-configured with Linux, Docker, PostgreSQL, and full-stack runtime stacks for distraction-free coding.',
    img: '/assets/images/computer-lab.jpg',
    fallbackImg: '/assets/images/computer-lab.svg',
    alt: 'Miracle IT Dedicated Computer Lab at M.P. Nagar, Bhopal Main Office',
    pillClass: 'pill-cyan',
    dotClass: 'dot-cyan',
    pillText: 'Daily Open Lab: 9:00 AM – 7:00 PM',
    indicatorLabel: '1. Computer Lab',
    chips: [
      { icon: '⚡', text: 'Pre-Configured Stacks' },
      { icon: '🕒', text: '10 Hrs Daily Access' },
      { icon: '🧑‍💻', text: 'Live On-Floor Mentors' }
    ]
  },
  {
    id: 'classroom',
    step: 'FACILITY 02 // 04',
    badge: 'Concept First',
    badgeClass: 'badge-classroom',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    title: 'System Architecture Classrooms',
    desc: 'Interactive whiteboard system design, database modeling, and live instructor code walkthroughs before typing a line in the lab.',
    img: '/assets/images/classroom.jpg',
    fallbackImg: '/assets/images/classroom.svg',
    alt: 'Interactive System Architecture Whiteboard Sessions',
    pillClass: 'pill-emerald',
    dotClass: 'dot-emerald',
    pillText: 'Concept Whiteboards & Live Demos',
    indicatorLabel: '2. Classrooms',
    chips: [
      { icon: '📐', text: 'Whiteboard System Design' },
      { icon: '👥', text: 'Small 15–20 Cohorts' },
      { icon: '💻', text: 'Live Debugging Sessions' }
    ]
  },
  {
    id: 'capstone',
    step: 'FACILITY 03 // 04',
    badge: 'Portfolio Focus',
    badgeClass: 'badge-capstone',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
    title: 'Production Capstone Project Bays',
    desc: 'Engineer multi-tier applications with JWT authentication, relational databases, and verifiable public GitHub deployment URLs.',
    img: '/assets/images/project-development.jpg',
    fallbackImg: '/assets/images/project-development.svg',
    alt: 'Production Project Development at Miracle IT',
    pillClass: 'pill-amber',
    dotClass: 'dot-amber',
    pillText: 'GitHub Production Capstones',
    indicatorLabel: '3. Project Bays',
    chips: [
      { icon: '🐙', text: 'Real Git Repositories' },
      { icon: '🚀', text: 'Live Cloud Deployments' },
      { icon: '📁', text: 'Multi-Tier Architecture' }
    ]
  },
  {
    id: 'mentorship',
    step: 'FACILITY 04 // 04',
    badge: 'Individual Attention',
    badgeClass: 'badge-mentorship',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: '1-on-1 Code Audits & Mentorship',
    desc: 'Dedicated doubt-clearing desks where mentors review your code line-by-line to build authentic debugging and engineering habits.',
    img: '/assets/images/mentorship.jpg',
    fallbackImg: '/assets/images/mentorship.svg',
    alt: '1-on-1 Mentorship & Code Review Desk at Miracle IT Central India',
    pillClass: 'pill-violet',
    dotClass: 'dot-violet',
    pillText: 'Personal 1-on-1 Code Audits',
    indicatorLabel: '4. Mentorship',
    chips: [
      { icon: '🔍', text: 'Line-by-Line Code Reviews' },
      { icon: '🎯', text: 'Personal Roadmap Pace' },
      { icon: '🎙️', text: 'Technical Mock Interviews' }
    ]
  }
];

export default function LearningExperienceSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const wrapper = section.querySelector('.learning-carousel-wrapper');
    const stage = section.querySelector('.learning-carousel-stage');
    const cards = Array.from(section.querySelectorAll('.carousel-card'));
    const prevBtn = section.querySelector('.carousel-prev');
    const nextBtn = section.querySelector('.carousel-next');
    const indicatorBtns = Array.from(section.querySelectorAll('.carousel-indicator'));
    if (!cards.length) return;

    let cancelled = false;
    let gsapInstance = null;
    const totalCards = cards.length;
    let activeIndex = 0;
    let autoplayTimer = null;
    let isHovered = false;
    const AUTOPLAY_INTERVAL = 3500;

    const prefersReducedMotion = () =>
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const getDimensions = () => {
      const width = window.innerWidth;
      if (width <= 360) {
        return { sideOffset: 65, depthCenter: 12, depthSide: -25, depthBack: -75, rotateAngle: 5, scaleCenter: 1, scaleSide: 0.70, scaleBack: 0.50, opacitySide: 0.25 };
      } else if (width <= 420) {
        return { sideOffset: 95, depthCenter: 18, depthSide: -30, depthBack: -85, rotateAngle: 8, scaleCenter: 1, scaleSide: 0.75, scaleBack: 0.56, opacitySide: 0.30 };
      } else if (width <= 768) {
        return { sideOffset: 145, depthCenter: 30, depthSide: -40, depthBack: -110, rotateAngle: 10, scaleCenter: 1, scaleSide: 0.80, scaleBack: 0.62, opacitySide: 0.35 };
      } else if (width <= 1024) {
        return { sideOffset: 240, depthCenter: 55, depthSide: -50, depthBack: -140, rotateAngle: 15, scaleCenter: 1, scaleSide: 0.86, scaleBack: 0.66, opacitySide: 0.65 };
      }
      return { sideOffset: 340, depthCenter: 80, depthSide: -55, depthBack: -170, rotateAngle: 18, scaleCenter: 1, scaleSide: 0.88, scaleBack: 0.70, opacitySide: 0.68 };
    };

    const getRelativePosition = (cardIndex, currentActive) => {
      let diff = (cardIndex - currentActive) % totalCards;
      if (diff < 0) diff += totalCards;
      if (diff === 0) return 0;
      if (diff === 1) return 1;
      if (diff === 2) return 2;
      if (diff === 3) return -1;
      return 0;
    };

    const updatePositions = (immediate = false) => {
      const dim = getDimensions();
      const reducedMotion = prefersReducedMotion();

      cards.forEach((card, index) => {
        const pos = getRelativePosition(index, activeIndex);
        let targetX = 0;
        let targetZ = 0;
        let targetRotateY = 0;
        let targetScale = 1;
        let targetOpacity = 1;
        let targetZIndex = 1;

        card.classList.remove('is-center', 'is-side', 'is-back');

        if (pos === 0) {
          targetX = 0;
          targetZ = dim.depthCenter;
          targetRotateY = 0;
          targetScale = dim.scaleCenter;
          targetOpacity = 1;
          targetZIndex = 10;
          card.classList.add('is-center');
          card.setAttribute('aria-hidden', 'false');
        } else if (pos === 1) {
          targetX = dim.sideOffset;
          targetZ = dim.depthSide;
          targetRotateY = -dim.rotateAngle;
          targetScale = dim.scaleSide;
          targetOpacity = dim.opacitySide;
          targetZIndex = 5;
          card.classList.add('is-side');
          card.setAttribute('aria-hidden', 'true');
        } else if (pos === -1) {
          targetX = -dim.sideOffset;
          targetZ = dim.depthSide;
          targetRotateY = dim.rotateAngle;
          targetScale = dim.scaleSide;
          targetOpacity = dim.opacitySide;
          targetZIndex = 5;
          card.classList.add('is-side');
          card.setAttribute('aria-hidden', 'true');
        } else {
          targetX = 0;
          targetZ = dim.depthBack;
          targetRotateY = 0;
          targetScale = dim.scaleBack;
          targetOpacity = 0.10;
          targetZIndex = 1;
          card.classList.add('is-back');
          card.setAttribute('aria-hidden', 'true');
        }

        if (gsapInstance && !reducedMotion) {
          gsapInstance.to(card, {
            xPercent: -50,
            yPercent: -50,
            x: targetX,
            z: targetZ,
            rotationY: targetRotateY,
            scale: targetScale,
            opacity: targetOpacity,
            zIndex: targetZIndex,
            duration: immediate ? 0 : 0.42,
            ease: 'power3.out',
            overwrite: 'auto'
          });
        } else {
          card.style.transform = `translate3d(calc(-50% + ${targetX}px), -50%, ${targetZ}px) rotateY(${targetRotateY}deg) scale(${targetScale})`;
          card.style.opacity = String(targetOpacity);
          card.style.zIndex = String(targetZIndex);
        }
      });

      indicatorBtns.forEach((btn, idx) => {
        const isActive = idx === activeIndex;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-selected', String(isActive));
      });
    };

    const goTo = (newIndex) => {
      const normalized = ((newIndex % totalCards) + totalCards) % totalCards;
      if (normalized === activeIndex) return;
      activeIndex = normalized;
      updatePositions(false);
    };

    const next = () => goTo(activeIndex + 1);
    const prev = () => goTo(activeIndex - 1);

    const stopAutoplay = () => {
      if (autoplayTimer) {
        clearInterval(autoplayTimer);
        autoplayTimer = null;
      }
    };

    const startAutoplay = () => {
      if (prefersReducedMotion() || isHovered) return;
      stopAutoplay();
      autoplayTimer = setInterval(() => {
        if (!isHovered && !document.hidden) {
          next();
        }
      }, AUTOPLAY_INTERVAL);
    };

    // Immediate initial layout before GSAP loads
    updatePositions(true);

    loadGsap().then((loaded) => {
      if (cancelled || !loaded) return;
      gsapInstance = loaded.gsap;
      updatePositions(true);
      startAutoplay();
    });

    // Event bindings
    const onMouseEnter = () => { isHovered = true; stopAutoplay(); };
    const onMouseLeave = () => { isHovered = false; startAutoplay(); };
    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev(); if (!isHovered) startAutoplay(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); next(); if (!isHovered) startAutoplay(); }
    };
    const onPrev = () => { prev(); if (!isHovered) startAutoplay(); };
    const onNext = () => { next(); if (!isHovered) startAutoplay(); };
    const onVisibility = () => {
      if (document.hidden) stopAutoplay();
      else if (!isHovered) startAutoplay();
    };

    let resizeTimeout;
    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => updatePositions(true), 80);
    };

    const indicatorHandlers = indicatorBtns.map((btn) => {
      const handler = () => {
        const slideIndex = parseInt(btn.getAttribute('data-slide-to'), 10);
        if (!isNaN(slideIndex)) { goTo(slideIndex); if (!isHovered) startAutoplay(); }
      };
      btn.addEventListener('click', handler);
      return [btn, handler];
    });

    const cardHandlers = cards.map((card, index) => {
      const handler = (e) => {
        if (e.target.closest('.card-action-chip')) return;
        if (index !== activeIndex) { goTo(index); if (!isHovered) startAutoplay(); }
      };
      card.addEventListener('click', handler);
      return [card, handler];
    });

    let touchStartX = 0;
    let touchStartY = 0;
    const onTouchStart = (e) => {
      stopAutoplay();
      if (e.touches && e.touches[0]) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    };
    const onTouchEnd = (e) => {
      if (!isHovered) startAutoplay();
      if (e.changedTouches && e.changedTouches[0]) {
        const deltaX = e.changedTouches[0].clientX - touchStartX;
        const deltaY = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(deltaX) > 35 && Math.abs(deltaX) > Math.abs(deltaY)) {
          if (deltaX < 0) next();
          else prev();
        }
      }
    };

    if (wrapper) {
      wrapper.addEventListener('mouseenter', onMouseEnter);
      wrapper.addEventListener('mouseleave', onMouseLeave);
      wrapper.addEventListener('keydown', onKeyDown);
    }
    if (prevBtn) prevBtn.addEventListener('click', onPrev);
    if (nextBtn) nextBtn.addEventListener('click', onNext);
    if (stage) {
      stage.addEventListener('touchstart', onTouchStart, { passive: true });
      stage.addEventListener('touchend', onTouchEnd, { passive: true });
    }
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('resize', onResize, { passive: true });

    // Animated Campus Stats Counter (exact original behavior)
    const statsBar = section.querySelector('.campus-stats-bar');
    const statElements = statsBar ? Array.from(statsBar.querySelectorAll('.campus-stat .stat-number')) : [];
    const statsConfig = [
      { target: 15, render: (v) => `1:${v}`, finalText: '1:15' },
      { target: 10, render: (v) => `${v} hrs/day`, finalText: '10 hrs/day' },
      { target: 100, render: (v) => `${v}%`, finalText: '100%' }
    ];
    let counterRaf = null;
    let isAnimating = false;
    let hasAnimated = false;
    let counterObserver = null;

    const setZeroState = () => {
      statElements.forEach((el, idx) => {
        const cfg = statsConfig[idx];
        if (cfg) {
          el.textContent = cfg.render(0);
          el.classList.remove('is-complete', 'is-counting');
        }
      });
    };

    const setFinalState = () => {
      statElements.forEach((el, idx) => {
        const cfg = statsConfig[idx];
        if (cfg) {
          el.textContent = cfg.finalText;
          el.classList.remove('is-counting');
          el.classList.add('is-complete');
        }
      });
    };

    const startCountAnimation = () => {
      if (isAnimating) return;
      isAnimating = true;
      if (counterRaf) cancelAnimationFrame(counterRaf);
      setZeroState();
      statElements.forEach((el) => el.classList.add('is-counting'));
      const duration = 1200;
      let startTime = null;
      const frame = (ts) => {
        if (!startTime) startTime = ts;
        const raw = Math.min((ts - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - raw, 3);
        statElements.forEach((el, idx) => {
          const cfg = statsConfig[idx];
          if (cfg) el.textContent = raw >= 1 ? cfg.finalText : cfg.render(Math.round(cfg.target * eased));
        });
        if (raw < 1) {
          counterRaf = requestAnimationFrame(frame);
        } else {
          isAnimating = false;
          hasAnimated = true;
          setFinalState();
        }
      };
      counterRaf = requestAnimationFrame(frame);
    };

    if (statElements.length && !prefersReducedMotion() && typeof IntersectionObserver !== 'undefined') {
      setZeroState();
      counterObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (!hasAnimated && !isAnimating) startCountAnimation();
          } else if (!isAnimating && hasAnimated) {
            setZeroState();
            hasAnimated = false;
          }
        });
      }, { threshold: 0.2, rootMargin: '0px 0px -30px 0px' });
      counterObserver.observe(statsBar);
    }

    return () => {
      cancelled = true;
      stopAutoplay();
      clearTimeout(resizeTimeout);
      if (counterRaf) cancelAnimationFrame(counterRaf);
      if (counterObserver) counterObserver.disconnect();
      if (wrapper) {
        wrapper.removeEventListener('mouseenter', onMouseEnter);
        wrapper.removeEventListener('mouseleave', onMouseLeave);
        wrapper.removeEventListener('keydown', onKeyDown);
      }
      if (prevBtn) prevBtn.removeEventListener('click', onPrev);
      if (nextBtn) nextBtn.removeEventListener('click', onNext);
      if (stage) {
        stage.removeEventListener('touchstart', onTouchStart);
        stage.removeEventListener('touchend', onTouchEnd);
      }
      indicatorHandlers.forEach(([el, h]) => el.removeEventListener('click', h));
      cardHandlers.forEach(([el, h]) => el.removeEventListener('click', h));
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('resize', onResize);
      if (gsapInstance) cards.forEach((c) => gsapInstance.killTweensOf(c));
    };
  }, []);

  const handleCtaClick = (ctaType, text) => {
    trackEvent('cta_click', {
      cta_type: ctaType,
      cta_text: text,
      section: 'learning_experience'
    });
  };

  return (
    <section ref={sectionRef} className="section learning-experience-section" id="learning-experience" data-theme="sapphire">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Campus Infrastructure &amp; Culture</span>
          <h2>The Miracle IT Classroom &amp; Lab Experience</h2>
          <p className="text-lead">
            We built our M.P. Nagar academy for serious, distraction-free technical skill building. Explore our physical facilities, learning workstations, and daily mentorship environment.
          </p>
        </div>

        {/* 3D Circular Coverflow Carousel Stage */}
        <div className="learning-carousel-wrapper" aria-roledescription="carousel" aria-label="Campus Facilities 3D Showcase">
          <div className="learning-carousel-stage">
            <div className="learning-carousel-track">
              {FACILITIES.map((fac, idx) => (
                <article
                  key={fac.id}
                  className={`carousel-card ${idx === 0 ? 'is-center' : ''}`}
                  data-index={idx}
                  data-facility={fac.id}
                  aria-label={fac.title}
                  aria-hidden={idx !== 0}
                >
                  <div className="card-inner">
                    <div className="card-visual">
                      <img
                        src={fac.img}
                        alt={fac.alt}
                        width={600}
                        height={338}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        onError={(e) => {
                          e.currentTarget.onerror = null;
                          e.currentTarget.src = fac.fallbackImg;
                        }}
                      />
                      <div className="card-visual-scrim"></div>
                      <div className={`card-visual-pill ${fac.pillClass}`}>
                        <span className={`pulsing-dot ${fac.dotClass}`} aria-hidden="true"></span>
                        <span>{fac.pillText}</span>
                      </div>
                    </div>
                    <div className="card-body">
                      <div className="card-header-row">
                        <span className={`facility-badge ${fac.badgeClass}`}>
                          {fac.icon}
                          {fac.badge}
                        </span>
                        <span className="card-step-badge">{fac.step}</span>
                      </div>
                      <h3 className="card-title">{fac.title}</h3>
                      <p className="card-desc">{fac.desc}</p>
                      <div className="card-feature-chips">
                        {fac.chips.map((c, ci) => (
                          <span key={ci} className="feature-chip">
                            <span className="chip-icon">{c.icon}</span> {c.text}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Carousel Navigation & Controls */}
          <div className="carousel-controls-bar">
            <button type="button" className="carousel-nav-btn carousel-prev" aria-label="Previous Facility Card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <div className="carousel-indicators" role="tablist" aria-label="Facility Carousel Slides">
              {FACILITIES.map((fac, idx) => (
                <button
                  key={fac.id}
                  type="button"
                  className={`carousel-indicator ${idx === 0 ? 'is-active' : ''}`}
                  data-slide-to={idx}
                  role="tab"
                  aria-selected={idx === 0}
                  aria-label={`Slide ${idx + 1}: ${fac.title}`}
                >
                  <span className="indicator-bar"></span>
                  <span className="indicator-label">{fac.indicatorLabel}</span>
                </button>
              ))}
            </div>

            <button type="button" className="carousel-nav-btn carousel-next" aria-label="Next Facility Card">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>

        {/* Campus Highlights Bar */}
        <div className="campus-stats-bar">
          <div className="campus-stat">
            <span className="stat-number" data-stat-target="15" data-stat-prefix="1:">1:15</span>
            <span className="stat-label">Trainer-to-Student Ratio</span>
          </div>
          <div className="campus-stat-divider"></div>
          <div className="campus-stat">
            <span className="stat-number" data-stat-target="10" data-stat-suffix=" hrs/day">10 hrs/day</span>
            <span className="stat-label">Open Lab Workstation Access</span>
          </div>
          <div className="campus-stat-divider"></div>
          <div className="campus-stat">
            <span className="stat-number" data-stat-target="100" data-stat-suffix="%">100%</span>
            <span className="stat-label">Practical Code-First Sessions</span>
          </div>
        </div>

        {/* Center Tour Invitation */}
        <div className="experience-cta-wrap text-center">
          <h3 className="experience-invitation">Experience Our Classrooms &amp; Lab In Person</h3>
          <p className="experience-cta-sub">
            Walk into our M.P. Nagar Zone-2 campus, inspect the developer workstations, sit in on an ongoing lecture, and discuss your roadmap with technical mentors.
          </p>
          <div className="experience-cta-actions flex-center gap-md">
            <Link
              href="#counselling-form"
              className="btn btn-primary btn-lg btn-glow btn-magnetic"
              onClick={() => handleCtaClick('experience_visit', 'Book Free Campus Tour & Visit')}
            >
              <span>Book Free Campus Tour &amp; Visit</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="btn-icon" aria-hidden="true">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </Link>
            <a
              href="https://maps.google.com/?q=Plot+No.80,+Aakriti+Complex,+Zone-2,+M.P.+Nagar,+Bhopal"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-lg btn-magnetic"
              onClick={() => handleCtaClick('experience_directions', 'Get Directions')}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon" aria-hidden="true">
                <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
              </svg>
              <span>Get Directions (M.P. Nagar)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
