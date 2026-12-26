'use client';

import { useState } from 'react';
import styles from './CourseAudienceSection.module.css';

const ACCENTS = ['orange', 'blue', 'emerald', 'violet', 'cyan'];

function ProfileIcon({ name }) {
  switch (name) {
    case 'graduation':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 'briefcase':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
        </svg>
      );
    case 'clock':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 14 14" />
        </svg>
      );
    case 'code':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case 'trending':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      );
    case 'finance':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      );
    case 'layers':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="12 2 2 7 12 12 22 7 12 2" />
          <polyline points="2 17 12 22 22 17" />
          <polyline points="2 12 12 17 22 12" />
        </svg>
      );
    case 'chart':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      );
    case 'server':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="8" rx="2" ry="2" />
          <rect x="2" y="14" width="20" height="8" rx="2" ry="2" />
          <line x1="6" y1="6" x2="6.01" y2="6" />
          <line x1="6" y1="18" x2="6.01" y2="18" />
        </svg>
      );
    case 'shield':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="8" x2="12" y2="12" />
          <line x1="12" y1="16" x2="12.01" y2="16" />
        </svg>
      );
  }
}

export default function CourseAudienceSection({
  subtitle,
  profiles,
  footerNote = 'Not sure which path fits you? Talk 1-on-1 with our mentors in M.P. Nagar.',
  ctaLabel = 'Check Eligibility',
  ctaTrack = 'audience_check_eligibility'
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProfile = profiles[activeIndex] || profiles[0];
  const activeAccent = ACCENTS[activeIndex % ACCENTS.length];
  const stepText = String(activeIndex + 1).padStart(2, '0');
  const totalText = String(profiles.length).padStart(2, '0');

  const handleKeyDown = (e, idx) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveIndex((idx + 1) % profiles.length);
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveIndex((idx - 1 + profiles.length) % profiles.length);
    }
  };

  return (
    <section
      className={styles.section}
      id="audience"
      data-theme="bright"
      aria-label="Who Is This Course For?"
    >
      <div className={styles.backdrop} aria-hidden="true" />

      <div className="container">
        <div className={styles.header}>
          <div className={styles.headingGroup}>
            <span className={styles.kicker}>
              <span className={styles.kickerDot} aria-hidden="true" />
              Find Your Fit
            </span>
            <h2 className={styles.title}>Who Is This Course For?</h2>
            <p className={styles.subtitle}>{subtitle}</p>
          </div>
          <span className={styles.hint}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 8 16 12 12 16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
            Pick a profile to preview
          </span>
        </div>

        <div className={styles.layout}>
          {/* Left: Interactive Profile Selector */}
          <div
            className={styles.selectorList}
            role="tablist"
            aria-label="Learner backgrounds"
          >
            {profiles.map((profile, idx) => {
              const isActive = idx === activeIndex;
              const accent = ACCENTS[idx % ACCENTS.length];
              return (
                <button
                  key={profile.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  data-accent={accent}
                  className={`${styles.selectorItem} ${isActive ? styles.selectorItemActive : ''}`}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                >
                  <span className={styles.selectorIcon}>
                    <ProfileIcon name={profile.icon} />
                  </span>
                  <span className={styles.selectorText}>
                    <span className={styles.selectorTitle}>{profile.title}</span>
                    <span className={styles.selectorBadge}>{profile.badge}</span>
                  </span>
                  <span className={styles.selectorIndex} aria-hidden="true">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Eye-Pleasing Active Profile Showcase Card */}
          <div
            className={styles.detailPanel}
            data-accent={activeAccent}
            role="tabpanel"
          >
            <span className={styles.watermark} aria-hidden="true">
              {stepText}
            </span>
            <span className={styles.panelGlow} aria-hidden="true" />

            <div key={activeProfile.title} className={styles.detailInner}>
              <div className={styles.detailTopRow}>
                <span className={styles.detailBadge}>
                  <span className={styles.badgeDot} aria-hidden="true" />
                  {activeProfile.badge}
                </span>
                <span className={styles.detailCounter}>
                  {stepText} / {totalText}
                </span>
              </div>

              <div className={styles.detailHeader}>
                <span className={styles.detailIcon}>
                  <ProfileIcon name={activeProfile.icon} />
                </span>
                <h3 className={styles.detailTitle}>{activeProfile.title}</h3>
              </div>

              <p className={styles.detailDesc}>{activeProfile.description}</p>

              <div className={styles.perksWrap}>
                <span className={styles.perksHeading}>Included on this path</span>
                <ul className={styles.perksList}>
                  {activeProfile.perks.map((perk, pi) => (
                    <li
                      key={perk}
                      className={styles.perkItem}
                      style={{ '--stagger': `${pi * 65}ms` }}
                    >
                      <span className={styles.perkCheck} aria-hidden="true">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span className={styles.perkText}>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className={styles.detailFooter}>
              <p className={styles.footerNote}>{footerNote}</p>
              <a
                href="#counselling-form"
                className={styles.ctaBtn}
                data-track-cta={ctaTrack}
              >
                <span>{ctaLabel}</span>
                <svg
                  className={styles.ctaArrow}
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
