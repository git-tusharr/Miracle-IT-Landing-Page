'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';
import { trackEvent } from '@/utils/analytics';
import styles from './WhyMiracleSection.module.css';

const CHAPTERS = [
  { num: '01', name: 'Classroom Formula', short: '70/30 Formula', accent: '#FF8A1E', glow: 'rgba(255, 122, 0, 0.34)' },
  { num: '02', name: 'Production Capstones', short: 'Capstones', accent: '#38BDF8', glow: 'rgba(56, 189, 248, 0.32)' },
  { num: '03', name: 'Line-by-Line Mentorship', short: 'Code Audits', accent: '#C084FC', glow: 'rgba(168, 85, 247, 0.32)' },
  { num: '04', name: 'Honest Comparison', short: 'Comparison', accent: '#34D399', glow: 'rgba(16, 185, 129, 0.32)' },
  { num: '05', name: 'Transparency Pledge', short: 'Pledge', accent: '#FBBF24', glow: 'rgba(245, 158, 11, 0.34)' }
];

const IMPACT_STATS = [
  {
    target: 155,
    prefix: '',
    suffix: '%',
    fallback: '155%',
    label: 'Highest Hike',
    accent: 'orange',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 20V14" />
        <path d="M10 20V10" />
        <path d="M16 20V6" />
        <path d="M3 10l6-4 5 2 7-5" />
        <path d="M17 3h4v4" />
      </svg>
    )
  },
  {
    target: 16,
    prefix: '₹',
    suffix: ' Lakhs',
    fallback: '₹16 Lakhs',
    label: 'Highest Salary',
    accent: 'emerald',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2" y="6" width="20" height="12" rx="2" />
        <circle cx="12" cy="12" r="2.5" />
        <path d="M6 12h.01M18 12h.01" />
      </svg>
    )
  },
  {
    target: 40,
    prefix: '',
    suffix: '% Hike',
    fallback: '40% Hike',
    label: 'In Demand',
    accent: 'cyan',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="3.5" />
        <path d="M19 8v6" />
        <path d="M16 11l3-3 3 3" />
      </svg>
    )
  },
  {
    target: 738,
    prefix: '',
    suffix: '+',
    fallback: '738+',
    label: 'Hiring Partners',
    accent: 'indigo',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M11 17l-2 2a2.12 2.12 0 0 1-3-3l2-2" />
        <path d="M13 7l2-2a2.12 2.12 0 0 1 3 3l-2 2" />
        <path d="M8.5 11.5l3 3" />
        <path d="M3 10l4-4 4 4" />
        <path d="M21 14l-4 4-4-4" />
        <path d="M11 10l2 2" />
      </svg>
    )
  },
  {
    target: 315,
    prefix: '',
    suffix: '+',
    fallback: '315+',
    label: 'Best Industry Experts',
    accent: 'amber',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="11" r="3.5" />
        <path d="M6 21a6 6 0 0 1 12 0" />
        <path d="M12 2l.7 1.4 1.5.2-1.1 1.1.3 1.5L12 5.5l-1.4.7.3-1.5-1.1-1.1 1.5-.2L12 2z" />
        <path d="M5.5 5l.5 1 1.1.2-.8.8.2 1.1-1-.5-1 .5.2-1.1-.8-.8 1.1-.2.5-1z" />
        <path d="M18.5 5l.5 1 1.1.2-.8.8.2 1.1-1-.5-1 .5.2-1.1-.8-.8 1.1-.2.5-1z" />
      </svg>
    )
  },
  {
    target: 100,
    prefix: '',
    suffix: '%',
    fallback: '100%',
    label: 'Placement Assistance',
    accent: 'teal',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h7" />
        <path d="M14 2v6h6" />
        <path d="M9 12l2 2 4-4" />
        <circle cx="18" cy="17" r="3" />
        <path d="M16.5 19.6L16 23l2-1 2 1-.5-3.4" />
      </svg>
    )
  }
];

const COMPARISON_ROWS = [
  {
    factor: 'Batch Size',
    trad: '50 to 100+ students crowded',
    miracle: 'Strictly 15 to 20 students per batch'
  },
  {
    factor: 'Teaching Focus',
    trad: 'Heavy slide presentations & theory notes',
    miracle: '70% Hands-on coding on lab machines'
  },
  {
    factor: 'Code Debugging',
    trad: 'Zero personal review; figure it out alone',
    miracle: 'Daily 1-on-1 code audit with senior mentor'
  },
  {
    factor: 'Project Quality',
    trad: 'Copy-paste sample apps (todo list, calc)',
    miracle: 'Multi-tier production capstones with Git commits'
  },
  {
    factor: 'Admission Ethics',
    trad: 'Pushy sales calls & fake guarantees',
    miracle: 'Free 30-min visit first • Zero false promises'
  }
];

export default function WhyMiracleSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sweepKey, setSweepKey] = useState(0);
  const [clock, setClock] = useState({ desktop: '10:42 AM', mobile: '10:42' });
  const [statsVisible, setStatsVisible] = useState(false);
  const [counts, setCounts] = useState(() => IMPACT_STATS.map((s) => s.target));
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);

  const statsGridRef = useRef(null);
  const chassisRef = useRef(null);
  const pointerStartXRef = useRef(null);
  const hasAnimatedStatsRef = useRef(false);

  const totalSlides = CHAPTERS.length;
  const activeChapter = CHAPTERS[currentSlide];

  // Live clock for MiracleOS status bar
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const desktop = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
      const mobile = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false });
      setClock({ desktop, mobile });
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  // Scroll-triggered stagger entrance + count-up animation for stat cards
  useEffect(() => {
    const el = statsGridRef.current;
    if (!el) return;

    const reducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      setStatsVisible(true);
      return;
    }

    let rafId = null;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimatedStatsRef.current) {
            hasAnimatedStatsRef.current = true;
            setStatsVisible(true);

            const duration = 1150;
            const start = performance.now();

            const tick = (now) => {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              setCounts(IMPACT_STATS.map((s) => Math.round(s.target * eased)));
              if (progress < 1) {
                rafId = requestAnimationFrame(tick);
              }
            };

            rafId = requestAnimationFrame(tick);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const goToSlide = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(index, totalSlides - 1));
      setCurrentSlide((prev) => {
        if (prev !== clamped) {
          setSweepKey((k) => k + 1);
        }
        return clamped;
      });
    },
    [totalSlides]
  );

  const nextSlide = useCallback(() => goToSlide(currentSlide + 1), [currentSlide, goToSlide]);
  const prevSlide = useCallback(() => goToSlide(currentSlide - 1), [currentSlide, goToSlide]);

  // Cursor spotlight tracking on each stat card
  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  // Gentle 3D tilt on tablet frame (desktop hover only)
  const handleStageMouseMove = (e) => {
    if (!chassisRef.current) return;
    if (window.innerWidth < 992) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const rect = chassisRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    chassisRef.current.style.setProperty('--tilt-y', `${(px * 4.5).toFixed(2)}deg`);
    chassisRef.current.style.setProperty('--tilt-x', `${(-py * 3.5).toFixed(2)}deg`);
  };

  const handleStageMouseLeave = () => {
    if (!chassisRef.current) return;
    chassisRef.current.style.setProperty('--tilt-x', '0deg');
    chassisRef.current.style.setProperty('--tilt-y', '0deg');
  };

  // Swipe / drag support for tablet story viewport
  const handleDragStart = (clientX) => {
    pointerStartXRef.current = clientX;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleDragMove = (clientX) => {
    if (pointerStartXRef.current === null) return;
    const delta = clientX - pointerStartXRef.current;
    // Clamp edge resistance slightly
    if ((currentSlide === 0 && delta > 0) || (currentSlide === totalSlides - 1 && delta < 0)) {
      setDragOffset(delta * 0.25);
    } else {
      setDragOffset(delta);
    }
  };

  const handleDragEnd = () => {
    if (pointerStartXRef.current === null) return;
    const threshold = 55;
    if (dragOffset < -threshold && currentSlide < totalSlides - 1) {
      goToSlide(currentSlide + 1);
    } else if (dragOffset > threshold && currentSlide > 0) {
      goToSlide(currentSlide - 1);
    }
    pointerStartXRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextSlide();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prevSlide();
    }
  };

  const handleCtaClick = (ctaType, text) => {
    trackEvent('cta_click', {
      cta_type: ctaType,
      cta_text: text,
      section: 'why_miracle_it'
    });
  };

  // CRITICAL FIX: .tablet-story-track has width: 500%, so each slide step is 100 / 5 = 20%
  const slideStepPercent = 100 / totalSlides;
  const trackTransform = isDragging
    ? `translateX(calc(-${currentSlide * slideStepPercent}% + ${dragOffset}px))`
    : `translateX(-${currentSlide * slideStepPercent}%)`;

  const progressWidth = `${((currentSlide + 1) / totalSlides) * 100}%`;

  return (
    <section
      className={`section why-section ${styles.sectionWrap}`}
      id="why-miracle-it"
      data-theme="midnight-slate"
      style={{
        '--chapter-accent': activeChapter.accent,
        '--chapter-glow': activeChapter.glow
      }}
    >
      {/* Atmospheric Aurora Glow Backdrop */}
      <div className={styles.auroraBackdrop} aria-hidden="true">
        <span className={`${styles.auroraOrb} ${styles.auroraOrange}`} />
        <span className={`${styles.auroraOrb} ${styles.auroraCyan}`} />
        <span className={`${styles.auroraOrb} ${styles.auroraBottom}`} />
      </div>

      <div className="container why-container">
        {/* Section Header */}
        <div className={`section-header why-header ${styles.headerEnhanced}`}>
          <span className="section-tag">
            <span className={styles.tagPulse} aria-hidden="true" />
            The Miracle IT Difference
          </span>
          <h2 className="why-main-heading">
            A Practical, Honest Approach to{' '}
            <span className={styles.headingGradient}>Tech Education</span>
          </h2>
          <p className="text-lead why-subheading">
            We replaced traditional slide lecturing with hands-on system building, small cohorts, and daily 1-on-1 code reviews in M.P. Nagar, Bhopal.
          </p>
        </div>

        {/* Career Impact Metrics Showcase */}
        <div
          ref={statsGridRef}
          className={`why-impact-grid ${statsVisible ? styles.isVisible : ''}`}
          aria-label="Career Outcomes and Industry Reach"
        >
          {IMPACT_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`why-impact-card why-impact-${stat.accent} ${styles.impactCardEnhanced}`}
              style={{ '--stagger': `${idx * 75}ms` }}
              onMouseMove={handleCardMouseMove}
            >
              <span className={styles.cardSpotlight} aria-hidden="true" />
              <div className="why-impact-icon">{stat.icon}</div>
              <div className="why-impact-copy">
                <strong className="why-impact-value">
                  {stat.prefix}
                  {counts[idx]}
                  {stat.suffix}
                </strong>
                <span className="why-impact-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Realistic Physical Tablet Frame Stage */}
        <div
          className={`tablet-perspective-stage ${styles.stageEnhanced}`}
          onMouseMove={handleStageMouseMove}
          onMouseLeave={handleStageMouseLeave}
          style={{
            '--chapter-accent': activeChapter.accent,
            '--chapter-glow': activeChapter.glow
          }}
        >
          <div
            ref={chassisRef}
            className={`tablet-device-chassis ${styles.chassisTilt}`}
            id="whyTabletDevice"
            onKeyDown={handleKeyDown}
            tabIndex={0}
            aria-label="Interactive 5-chapter Miracle IT overview. Use arrow keys or buttons to navigate."
          >
            {/* Physical Hardware Edge Details */}
            <span className="tablet-power-btn" aria-hidden="true" title="Sleep / Wake"></span>
            <span className="tablet-volume-rocker" aria-hidden="true" title="Volume Controls">
              <i className="vol-btn vol-up"></i>
              <i className="vol-btn vol-down"></i>
            </span>
            <span className="tablet-speaker-slots" aria-hidden="true">
              <i></i><i></i><i></i><i></i><i></i><i></i>
            </span>
            <span className="tablet-antenna-band band-tl" aria-hidden="true"></span>
            <span className="tablet-antenna-band band-tr" aria-hidden="true"></span>

            <span className="iphone-btn-action" aria-hidden="true" title="Action Button"></span>
            <span className="iphone-btn-volup" aria-hidden="true" title="Volume Up"></span>
            <span className="iphone-btn-voldown" aria-hidden="true" title="Volume Down"></span>
            <span className="iphone-btn-power" aria-hidden="true" title="Side Button"></span>

            {/* Top Bezel: Camera & Sensors */}
            <div className="tablet-camera-notch" aria-hidden="true">
              <span className="tablet-camera-housing">
                <span className="tablet-camera-lens">
                  <span className="lens-core"></span>
                  <span className="lens-glint"></span>
                </span>
              </span>
              <span className="tablet-sensor-dot" title="Ambient Sensor"></span>
              <span className="tablet-mic-hole" title="Studio Mic"></span>
              <span className="tablet-privacy-led" title="Active"></span>
            </div>

            <div className="tablet-glass-glare" aria-hidden="true"></div>

            {/* Display Screen Bezel */}
            <div className="tablet-screen-bezel">
              <span className={styles.screenTopBarGlow} aria-hidden="true" />
              {sweepKey > 0 && <div key={sweepKey} className={styles.glareSweep} aria-hidden="true" />}

              <div className="iphone-dynamic-island" aria-hidden="true">
                <span className="island-camera">
                  <span className="island-lens"></span>
                  <span className="island-glint"></span>
                </span>
                <span className="island-sensor"></span>
              </div>

              <div className="tablet-screen-ambience" aria-hidden="true">
                <span className="amb-grid"></span>
                <span className="amb-orb amb-orb-a"></span>
                <span className="amb-orb amb-orb-b"></span>
              </div>

              {/* OS Status Bar */}
              <div className="tablet-os-bar">
                <div className="os-left">
                  <span className="os-brand">MiracleOS <span className="os-version">v3.0</span></span>
                  <span className="os-dot-separator">•</span>
                  <span className="os-location">M.P. Nagar Lab</span>
                  <span className="os-time os-time-mobile" id="tabletClockMobile">{clock.mobile}</span>
                </div>

                <div className="os-center">
                  <div
                    className="tablet-chapter-pill"
                    id="tabletChapterPill"
                    style={{
                      color: activeChapter.accent,
                      borderColor: `color-mix(in srgb, ${activeChapter.accent} 40%, transparent)`,
                      background: `color-mix(in srgb, ${activeChapter.accent} 14%, transparent)`
                    }}
                  >
                    <span
                      className="chapter-live-dot"
                      style={{
                        background: activeChapter.accent,
                        boxShadow: `0 0 8px ${activeChapter.accent}`
                      }}
                      aria-hidden="true"
                    ></span>
                    <span className="chapter-text" id="tabletChapterText">
                      <span className="chapter-step">Ch. {currentSlide + 1} of {totalSlides}</span>
                      <span className="chapter-name"> • {activeChapter.name}</span>
                    </span>
                  </div>
                </div>

                <div className="os-right">
                  <span className="os-badge-pill">70/30 Standard</span>
                  <span className="os-sys-signal" title="5G Full Signal" aria-hidden="true">
                    <i className="sig-bar s1"></i>
                    <i className="sig-bar s2"></i>
                    <i className="sig-bar s3"></i>
                    <i className="sig-bar s4"></i>
                  </span>
                  <span className="os-sys-wifi" title="Lab Fiber 1Gbps">
                    <svg viewBox="0 0 20 20" fill="currentColor" width="13" height="13" aria-hidden="true">
                      <path fillRule="evenodd" d="M17.778 8.222c-4.296-4.296-11.26-4.296-15.556 0A1 1 0 01.808 6.808c5.076-5.077 13.308-5.077 18.384 0a1 1 0 01-1.414 1.414zM14.95 11.05a7 7 0 00-9.9 0 1 1 0 01-1.414-1.414 9 9 0 0112.728 0 1 1 0 01-1.414 1.414zm-2.829 2.828a3 3 0 00-4.242 0 1 1 0 01-1.415-1.414 5 5 0 017.072 0 1 1 0 01-1.415 1.414zM10 16a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                    </svg>
                  </span>
                  <span className="os-time os-time-desktop" id="tabletClock">{clock.desktop}</span>
                  <div className="os-battery" title="System Ready: 100%">
                    <span className="battery-level"></span>
                  </div>
                </div>
              </div>

              {/* Mobile iPhone Sub-Header Chapter Pill */}
              <div className="iphone-sub-header">
                <div className="iphone-chapter-badge">
                  <span
                    className="chapter-live-dot"
                    style={{
                      background: activeChapter.accent,
                      boxShadow: `0 0 8px ${activeChapter.accent}`
                    }}
                    aria-hidden="true"
                  ></span>
                  <span>
                    Ch. {currentSlide + 1}/{totalSlides} • {activeChapter.short}
                  </span>
                </div>
              </div>

              {/* Horizontal Storytelling Viewport & Track */}
              <div
                className={`tablet-story-viewport ${isDragging ? 'is-dragging' : ''}`}
                id="tabletStoryViewport"
                onMouseDown={(e) => {
                  if (e.target.closest('a, button')) return;
                  handleDragStart(e.clientX);
                }}
                onMouseMove={(e) => {
                  if (!isDragging) return;
                  handleDragMove(e.clientX);
                }}
                onMouseUp={handleDragEnd}
                onMouseLeave={() => {
                  if (isDragging) handleDragEnd();
                }}
                onTouchStart={(e) => {
                  if (e.target.closest('a, button')) return;
                  handleDragStart(e.touches[0].clientX);
                }}
                onTouchMove={(e) => {
                  if (!isDragging) return;
                  handleDragMove(e.touches[0].clientX);
                }}
                onTouchEnd={handleDragEnd}
              >
                <div
                  className="tablet-story-track"
                  id="tabletStoryTrack"
                  style={{
                    transform: trackTransform,
                    transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                >
                  {/* SLIDE 01: The Classroom Formula */}
                  <article
                    className={`tablet-slide slide-formula ${styles.slideAnimated} ${currentSlide === 0 ? styles.slideActive : ''}`}
                    data-slide-index="0"
                    aria-label="Chapter 1: The Classroom Formula"
                    aria-hidden={currentSlide !== 0}
                  >
                    <div className={`slide-content-wrap ${styles.slideInner}`}>
                      <div className="slide-kicker-row">
                        <span className="slide-tag">Chapter 01 • The Classroom Formula</span>
                        <span className="slide-badge-meta">Every Single Class in Bhopal</span>
                      </div>
                      <h3 className="slide-title">70% Hands-on Lab Coding vs 30% Architecture Theory</h3>
                      <p className="slide-sub">
                        Every session balances deep conceptual system architecture with intensive lab execution and line-by-line debugging on your workstation.
                      </p>

                      <div className="ratio-bar-track">
                        <div className={`ratio-segment ratio-coding ${styles.ratioAnimated}`} style={{ width: '70%' }}>
                          <span className="ratio-text-desktop">70% Hands-on Live Coding &amp; Debugging</span>
                          <span className="ratio-text-mobile">70% Lab Coding</span>
                        </div>
                        <div className="ratio-segment ratio-theory" style={{ width: '30%' }}>
                          <span className="ratio-text-desktop">30% System Architecture</span>
                          <span className="ratio-text-mobile">30% Theory</span>
                        </div>
                      </div>

                      <div className="daily-routine-grid">
                        <div className="routine-phase">
                          <span className="phase-time">First 30 Mins</span>
                          <strong>System Concept Breakdown</strong>
                          <p>Whiteboard architecture, algorithm design, relational schemas, and data flow modeling.</p>
                        </div>
                        <div className="routine-phase phase-active">
                          <span className="phase-time">Next 90 Mins</span>
                          <strong>Live Coding in Lab</strong>
                          <p>Writing and executing real code on dedicated lab machines with instant instructor unblocking.</p>
                        </div>
                        <div className="routine-phase">
                          <span className="phase-time">Final 30 Mins</span>
                          <strong>1-on-1 Code Review &amp; Git Push</strong>
                          <p>Line-by-line review of clean code practices, committing changes directly to GitHub.</p>
                        </div>
                      </div>
                    </div>
                  </article>

                  {/* SLIDE 02: Real Capstones & Practitioner Mentors */}
                  <article
                    className={`tablet-slide slide-pillars-1 ${styles.slideAnimated} ${currentSlide === 1 ? styles.slideActive : ''}`}
                    data-slide-index="1"
                    aria-label="Chapter 2: Production Capstones & Practitioner Mentors"
                    aria-hidden={currentSlide !== 1}
                  >
                    <div className={`slide-content-wrap ${styles.slideInner}`}>
                      <div className="slide-kicker-row">
                        <span className="slide-tag">Chapter 02 • Production Standards</span>
                        <span className="slide-badge-meta">Pillars 01 &amp; 02</span>
                      </div>
                      <h3 className="slide-title">Production Capstones &amp; Real Industry Mentors</h3>
                      <p className="slide-sub">
                        Learn software engineering from professionals who build scalable systems, not slide lecturers reading manuals.
                      </p>

                      <div className="pillars-slide-grid">
                        <div className={`pillar-story-card ${styles.pillarAccent}`} style={{ '--p-accent': '#38BDF8' }}>
                          <div className="pillar-icon-box blue-box">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
                          </div>
                          <h4 className="pillar-heading">Production Capstones vs Toy Projects</h4>
                          <p className="pillar-sub">
                            Recruiters reject to-do lists and basic calculators. We teach you to engineer multi-tier web applications with database indexes, JWT token authentication, and live cloud deployment links.
                          </p>
                          <div className="pillar-footer-tag">
                            <span>✔ Real Git Repositories</span>
                            <span>✔ Live Cloud URLs</span>
                          </div>
                        </div>

                        <div className={`pillar-story-card ${styles.pillarAccent}`} style={{ '--p-accent': '#10B981' }}>
                          <div className="pillar-icon-box emerald-box">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
                          </div>
                          <h4 className="pillar-heading">Practitioner Mentors, Not Lecturers</h4>
                          <p className="pillar-sub">
                            Learn from trainers who have designed production backend APIs and datasets in real industry environments, bringing pragmatic debugging habits directly into the classroom.
                          </p>
                          <div className="pillar-footer-tag">
                            <span>✔ Direct Faculty Access</span>
                            <span>✔ No Theory Rote</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>

                  {/* SLIDE 03: 1-on-1 Code Review & Verified Credentials */}
                  <article
                    className={`tablet-slide slide-pillars-2 ${styles.slideAnimated} ${currentSlide === 2 ? styles.slideActive : ''}`}
                    data-slide-index="2"
                    aria-label="Chapter 3: Code Review & Certification"
                    aria-hidden={currentSlide !== 2}
                  >
                    <div className={`slide-content-wrap ${styles.slideInner}`}>
                      <div className="slide-kicker-row">
                        <span className="slide-tag">Chapter 03 • Accountability</span>
                        <span className="slide-badge-meta">Pillars 03 &amp; 04</span>
                      </div>
                      <h3 className="slide-title">Line-by-Line Mentorship &amp; Verified Credentials</h3>
                      <p className="slide-sub">
                        Debugging is where real engineering happens. We inspect your logic line-by-line and validate your practical competency.
                      </p>

                      <div className="pillars-slide-grid">
                        <div className={`pillar-story-card ${styles.pillarAccent}`} style={{ '--p-accent': '#F59E0B' }}>
                          <div className="pillar-icon-box amber-box">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"></polygon></svg>
                          </div>
                          <h4 className="pillar-heading">1-on-1 Daily Code Review in Bhopal</h4>
                          <p className="pillar-sub">
                            Getting stuck on an error is a normal part of learning to code. Our faculty reviews your specific code line-by-line so you understand root causes rather than copy-pasting code.
                          </p>
                          <div className="pillar-footer-tag">
                            <span>✔ Personal Debugging</span>
                            <span>✔ Small Cohorts (15–20)</span>
                          </div>
                        </div>

                        <div className={`pillar-story-card ${styles.pillarAccent}`} style={{ '--p-accent': '#A855F7' }}>
                          <div className="pillar-icon-box purple-box">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
                          </div>
                          <h4 className="pillar-heading">Verified Skill Certification</h4>
                          <p className="pillar-sub">
                            Earn a recognized credential from Miracle IT documenting evaluated competencies, practical project hours, and verified GitHub links to validate your capabilities.
                          </p>
                          <div className="pillar-footer-tag">
                            <span>✔ Evaluated Project Hours</span>
                            <span>✔ Verified Credentials</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>

                  {/* SLIDE 04: The Transparency Comparison Matrix */}
                  <article
                    className={`tablet-slide slide-matrix ${styles.slideAnimated} ${currentSlide === 3 ? styles.slideActive : ''}`}
                    data-slide-index="3"
                    aria-label="Chapter 4: The Transparency Matrix"
                    aria-hidden={currentSlide !== 3}
                  >
                    <div className={`slide-content-wrap ${styles.slideInner}`}>
                      <div className="slide-kicker-row">
                        <span className="slide-tag">Chapter 04 • Honest Comparison</span>
                        <span className="slide-badge-meta">M.P. Nagar Feedback</span>
                      </div>
                      <h3 className="slide-title">How Miracle IT Compares to Traditional Institutes</h3>
                      <p className="slide-sub">
                        A side-by-side transparent assessment against standard commercial coaching centers in Bhopal.
                      </p>

                      <div className="comp-matrix-dashboard">
                        <div className="comp-row comp-header-row">
                          <span className="comp-factor">Evaluation Factor</span>
                          <span className="comp-trad">Traditional Coaching Institutes</span>
                          <span className="comp-miracle">Miracle IT Career Academy</span>
                        </div>
                        {COMPARISON_ROWS.map((row, idx) => (
                          <div key={row.factor} className={`comp-row ${idx % 2 === 1 ? styles.compRowAlt : ''}`}>
                            <span className="comp-factor">{row.factor}</span>
                            <span className={`comp-trad ${styles.tradCell}`}>
                              <span className={styles.tradIcon} aria-hidden="true">✕</span>
                              <span>{row.trad}</span>
                            </span>
                            <span className={`comp-miracle ${styles.miracleCell}`}>
                              <span className={styles.miracleIcon} aria-hidden="true">✔</span>
                              <span>{row.miracle}</span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </article>

                  {/* SLIDE 05: The Ethical Transparency Pledge */}
                  <article
                    className={`tablet-slide slide-pledge ${styles.slideAnimated} ${currentSlide === 4 ? styles.slideActive : ''}`}
                    data-slide-index="4"
                    aria-label="Chapter 5: Transparency Pledge"
                    aria-hidden={currentSlide !== 4}
                  >
                    <div className={`slide-content-wrap ${styles.slideInner}`}>
                      <div className="slide-kicker-row">
                        <span className="slide-tag">Chapter 05 • Ethical Promise</span>
                        <span className="slide-badge-meta">Our Institutional Guarantee</span>
                      </div>
                      <h3 className="slide-title">Our Transparency Pledge to Every Bhopal Student</h3>

                      <div className="pledge-card-wrap">
                        <svg className="pledge-seal" viewBox="0 0 64 64" aria-hidden="true">
                          <circle cx="32" cy="32" r="29" className="seal-ring-outer" />
                          <circle cx="32" cy="32" r="24" className={`seal-ring-dash ${styles.sealRingSpin}`} />
                          <polyline points="21 33 28.5 40.5 43.5 24.5" className="seal-tick" />
                        </svg>

                        <p className="pledge-quote-text">
                          &ldquo;We will never sell you a course that does not fit your academic background. We will never make fake 100% job guarantee promises. We invite you to visit our M.P. Nagar center, inspect our classrooms, and talk directly to current students before making any payment.&rdquo;
                        </p>

                        <div className="pledge-trust-row">
                          <span className="pledge-pill">✔ No Day-1 Payment Pressure</span>
                          <span className="pledge-pill">✔ Inspect Student Code &amp; Lab</span>
                          <span className="pledge-pill">✔ Talk to Current Batches</span>
                          <span className="pledge-pill">✔ Free Faculty Consultation</span>
                        </div>

                        <div className="pledge-actions-row">
                          <Link
                            href="#counselling-form"
                            className="btn btn-primary btn-md btn-magnetic"
                            onClick={() => handleCtaClick('why_pledge_cta_visit', 'Schedule Free Campus Visit')}
                          >
                            <span>Schedule Free Campus Visit →</span>
                          </Link>
                          <a
                            href={`tel:${SITE_CONFIG.phone}`}
                            className="btn btn-secondary-light btn-md btn-magnetic"
                          >
                            <span>Call Course Advisor</span>
                          </a>
                        </div>
                      </div>
                    </div>
                  </article>
                </div>
              </div>

              <div className={styles.swipeHint} aria-hidden="true">
                ← Swipe or tap chapters to explore →
              </div>

              {/* Tablet Bottom Navigation & Interactive Story HUD */}
              <div className="tablet-bottom-hud">
                <div className="story-progress-bar-wrap" aria-hidden="true">
                  <div
                    className={styles.hudProgressFill}
                    style={{ width: progressWidth }}
                  />
                </div>

                <button
                  type="button"
                  className="hud-nav-arrow hud-nav-prev"
                  id="btnHudPrev"
                  aria-label="Previous Chapter"
                  title="Previous Chapter"
                  onClick={prevSlide}
                  disabled={currentSlide === 0}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                  <span>Prev</span>
                </button>

                <div className="story-nav-dots" id="tabletStoryNavDots" role="tablist" aria-label="Chapter Navigation">
                  {CHAPTERS.map((ch, idx) => {
                    const isActive = currentSlide === idx;
                    return (
                      <button
                        key={ch.num}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        className={`story-dot ${isActive ? `is-active ${styles.dotActive}` : ''}`}
                        onClick={() => goToSlide(idx)}
                        aria-label={`Go to Chapter ${idx + 1}: ${ch.name}`}
                      >
                        <span className={`dot-num ${isActive ? styles.dotNumActive : ''}`}>{ch.num}</span>
                        <span className="dot-text">{ch.short}</span>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="hud-nav-arrow hud-nav-next"
                  id="btnHudNext"
                  aria-label="Next Chapter"
                  title="Next Chapter"
                  onClick={nextSlide}
                  disabled={currentSlide === totalSlides - 1}
                >
                  <span>Next</span>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>

              <div className="tablet-home-indicator" aria-hidden="true"></div>
            </div>
          </div>
          <div className="tablet-desk-shadow" aria-hidden="true"></div>
        </div>
      </div>
    </section>
  );
}
