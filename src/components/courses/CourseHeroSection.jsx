'use client';

import { useEffect, useRef, useState } from 'react';

export default function CourseHeroSection({
  tag,
  titleLead,
  titleHighlight,
  subtitle,
  description,
  stats,
  stageAriaLabel,
  stageBadge,
  cards,
  primaryCtaLabel = 'Book Free Career Counselling Visit',
  secondaryCtaLabel = 'Explore Curriculum',
}) {
  const sectionRef = useRef(null);
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isPageVisible, setIsPageVisible] = useState(true);

  const count = cards.length;

  // Pause rotation when off-screen to avoid unnecessary re-renders
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Pause rotation when browser tab is hidden
  useEffect(() => {
    const onVisChange = () => setIsPageVisible(document.visibilityState !== 'hidden');
    document.addEventListener('visibilitychange', onVisChange);
    return () => document.removeEventListener('visibilitychange', onVisChange);
  }, []);

  // Auto-cycle cards only when hovered=false, visible, and reduced-motion is off
  useEffect(() => {
    if (isHovered || !isInView || !isPageVisible || count < 2) return undefined;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const interval = window.setInterval(() => {
      setActiveCardIndex((prev) => (prev + 1) % count);
    }, 3400);

    return () => window.clearInterval(interval);
  }, [isHovered, isInView, isPageVisible, count]);

  const prevCard = () => setActiveCardIndex((prev) => (prev - 1 + count) % count);
  const nextCard = () => setActiveCardIndex((prev) => (prev + 1) % count);

  return (
    <section ref={sectionRef} className="course-hero-section" id="overview">
      <div className="hero-ambient-orb hero-orb-indigo" aria-hidden="true" />
      <div className="hero-ambient-orb hero-orb-cyan" aria-hidden="true" />
      <div className="hero-tech-backdrop" aria-hidden="true">
        <div className="hero-grid-matrix" />
        <div className="hero-atmospheric-glow" />
      </div>

      <div className="container hero-container">
        <div className="course-hero-layout">
          {/* Left Column: Course Headline, CTAs & Compact Stats Strip */}
          <div className="course-hero-left">
            <div className="hero-tag">
              <span className="pulsing-dot" aria-hidden="true" />
              <span className="hero-tag-text">{tag}</span>
            </div>

            <h1 className="course-hero-title">
              <span className="hero-title-lead">{titleLead}</span>
              <span className="hero-title-highlight">
                {titleHighlight}
                <span className="title-laser-glow" aria-hidden="true" />
              </span>
            </h1>

            {subtitle ? <h2 className="course-hero-subtitle">{subtitle}</h2> : null}

            <p className="course-hero-desc">{description}</p>

            <div className="course-hero-cta-group">
              <a
                href="#counselling-form"
                className="btn btn-primary btn-lg hero-main-btn btn-magnetic"
                data-track-cta="hero_book_visit"
              >
                <svg
                  className="btn-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>{primaryCtaLabel}</span>
                <span className="btn-shimmer" aria-hidden="true" />
              </a>

              <a
                href="#curriculum"
                className="btn btn-secondary btn-lg hero-secondary-btn"
                data-track-cta="hero_explore_curriculum"
              >
                <span>{secondaryCtaLabel}</span>
                <svg
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </a>
            </div>

            <div className="hero-stats-row">
              {stats.map((stat) => (
                <div className="hero-stat-item" key={stat.label}>
                  <span className="hero-stat-val">
                    {stat.value}
                    {stat.accent ? (
                      <>
                        {stat.spaceBeforeAccent ? ' ' : ''}
                        <span className="accent">{stat.accent}</span>
                      </>
                    ) : null}
                  </span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive 5-Card Floating Technology Stage */}
          <div className="course-hero-right" aria-label={stageAriaLabel}>
            <div
              className="hero-floating-stage"
              id="heroFloatingStage"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="stage-header-badge">
                <span className="badge-sparkle" aria-hidden="true">⚡</span>
                <span className="badge-text">{stageBadge}</span>
                <span className="badge-sub-dot" aria-hidden="true">●</span>
                <span className="badge-sub-label">Click any card to spotlight</span>
              </div>

              <div className="floating-cards-track" id="floatingCardsTrack">
                {cards.map((card, idx) => (
                  <div
                    key={card.tech}
                    className={`floating-card ${card.themeClass} pos-${(idx - activeCardIndex + count) % count}`}
                    data-index={idx}
                    data-tech={card.tech}
                    role="button"
                    tabIndex={0}
                    aria-label={card.ariaLabel}
                    onClick={() => setActiveCardIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveCardIndex(idx);
                      }
                    }}
                  >
                    <div className="card-float-wrapper">
                      <div className="card-glow-edge" aria-hidden="true" />
                      <div className="card-top-pill">
                        <span className="pill-dot" aria-hidden="true" />
                        <span className="pill-label">{card.pill}</span>
                      </div>
                      <div className="card-logo-box">
                        <img
                          src={card.icon}
                          alt={card.iconAlt}
                          width="44"
                          height="44"
                          loading="eager"
                          decoding="async"
                        />
                      </div>
                      <div className="card-body-meta">
                        <h3 className="card-tech-title">{card.title}</h3>
                        <span className="card-tech-role">{card.role}</span>
                        <p className="card-tech-frameworks">{card.frameworks}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="stage-swap-controls" aria-label="Technology Stack Switcher">
                <button
                  type="button"
                  className="swap-arrow-btn prev-btn"
                  id="heroSwapPrev"
                  aria-label="Previous Technology"
                  onClick={prevCard}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <div className="swap-indicators" id="heroSwapIndicators">
                  {cards.map((card, idx) => (
                    <button
                      key={card.tech}
                      type="button"
                      className={`swap-dot ${activeCardIndex === idx ? 'active' : ''}`}
                      data-target={idx}
                      aria-label={card.dotAriaLabel}
                      aria-pressed={activeCardIndex === idx}
                      onClick={() => setActiveCardIndex(idx)}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  className="swap-arrow-btn next-btn"
                  id="heroSwapNext"
                  aria-label="Next Technology"
                  onClick={nextCard}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
