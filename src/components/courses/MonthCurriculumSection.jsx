'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function MonthCurriculumSection({
  sectionIdPrefix = 'course',
  subtitle,
  tracks,
  defaultTrackId,
  endRoleLabel = 'INDUSTRY ROLES',
  milestoneTitle,
  milestoneDesc,
}) {
  const initialTrack =
    defaultTrackId ?? tracks[tracks.length - 1]?.id ?? tracks[0]?.id;

  const [selectedTrackId, setSelectedTrackId] = useState(initialTrack);
  const [activeMonth, setActiveMonth] = useState(1);

  const timelineRef = useRef(null);
  const spineRef = useRef(null);
  const progressBarRef = useRef(null);
  const endNodeRef = useRef(null);
  const isProgrammaticRef = useRef(false);
  const resetTimerRef = useRef(null);

  const activeTrack = useMemo(
    () => tracks.find((t) => t.id === selectedTrackId) || tracks[0],
    [tracks, selectedTrackId]
  );

  const maxMonths = useMemo(
    () => Math.max(...tracks.map((t) => t.months.length)),
    [tracks]
  );

  const months = activeTrack.months;
  const totalMonths = months.length;

  useEffect(() => {
    setActiveMonth(1);
    const timelineEl = timelineRef.current;
    const spineEl = spineRef.current;
    const progressEl = progressBarRef.current;
    const endEl = endNodeRef.current;
    if (!timelineEl || !spineEl) return undefined;

    const getZones = () =>
      Array.from(timelineEl.querySelectorAll('.timeline-stage-zone'));

    const calibrate = () => {
      const zones = getZones();
      const firstNode = zones[0]?.querySelector('.timeline-node-checkpoint');
      if (!firstNode || !endEl) return;
      const cRect = timelineEl.getBoundingClientRect();
      const fRect = firstNode.getBoundingClientRect();
      const eRect = endEl.getBoundingClientRect();
      const startY = fRect.top + fRect.height / 2 - cRect.top;
      const endY = eRect.top + eRect.height / 2 - cRect.top;
      spineEl.style.top = `${startY}px`;
      spineEl.style.height = `${Math.max(0, endY - startY)}px`;
      spineEl.style.bottom = 'auto';
    };

    const updateOnScroll = () => {
      const zones = getZones();
      if (!zones.length) return;
      const vh = window.innerHeight || 800;
      const center = vh * 0.5;
      const sRect = spineEl.getBoundingClientRect();

      if (sRect.height > 0 && progressEl) {
        const ratio = Math.min(1, Math.max(0, (center - sRect.top) / sRect.height));
        progressEl.style.height = `${(ratio * 100).toFixed(1)}%`;
      }

      if (isProgrammaticRef.current) return;

      let bestMonth = 1;
      let minDist = Infinity;
      zones.forEach((zone) => {
        const r = zone.getBoundingClientRect();
        const zCenter = r.top + r.height / 2;
        const d = Math.abs(zCenter - center);
        if (d < minDist) {
          minDist = d;
          bestMonth = Number(zone.dataset.stage) || 1;
        }
      });
      setActiveMonth(bestMonth);
    };

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        updateOnScroll();
        ticking = false;
      });
    };

    const onResize = () => {
      calibrate();
      updateOnScroll();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    calibrate();
    updateOnScroll();
    const t1 = window.setTimeout(onResize, 120);
    const t2 = window.setTimeout(onResize, 450);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(resetTimerRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [selectedTrackId, totalMonths]);

  const jumpToMonth = (monthNum) => {
    setActiveMonth(monthNum);
    const el = document.getElementById(
      `${sectionIdPrefix}-month-zone-${selectedTrackId}-${monthNum}`
    );
    if (!el) return;
    isProgrammaticRef.current = true;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    window.clearTimeout(resetTimerRef.current);
    resetTimerRef.current = window.setTimeout(() => {
      isProgrammaticRef.current = false;
    }, 800);
  };

  return (
    <>
      <section className="curriculum-section" id="curriculum" data-theme="bright">
        <div className="container curriculum-container">
          <div className="section-head curriculum-section-head">
            <div className="section-tag-pill">
              <span className="pill-dot" />
              <span>MONTH-BY-MONTH CURRICULUM</span>
            </div>
            <h2 className="curriculum-main-title">Month-by-Month Curriculum Breakdown</h2>
            <p className="curriculum-main-subtitle">{subtitle}</p>
            <div className="curriculum-interaction-hint">
              <span className="hint-mouse-icon" aria-hidden="true">
                <span className="hint-mouse-wheel" />
              </span>
              <span>Scroll to illuminate all {totalMonths} months</span>
            </div>
          </div>

          {/* Interactive Track Duration Switcher + Month Meter */}
          <div className="cm-switcher-wrap">
            {tracks.length > 1 && (
              <div
                className="cm-track-tabs"
                role="tablist"
                aria-label="Select course duration track"
              >
                {tracks.map((track) => {
                  const isSelected = track.id === selectedTrackId;
                  return (
                    <button
                      key={track.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      className={`cm-track-tab${isSelected ? ' is-active' : ''}`}
                      onClick={() => setSelectedTrackId(track.id)}
                    >
                      {track.badge && <span className="cm-track-badge">{track.badge}</span>}
                      <span className="cm-track-tab-title">{track.label}</span>
                      <span className="cm-track-tab-sub">{track.sub}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="cm-summary-bar">
              <div className="cm-summary-left">
                <span className="cm-track-pill">{totalMonths} Months Total</span>
                <p className="cm-summary-text">{activeTrack.summary}</p>
              </div>
              <div className="cm-meter" aria-label="Month selector">
                {Array.from({ length: maxMonths }, (_, i) => {
                  const m = i + 1;
                  const included = m <= totalMonths;
                  const monthObj = included ? months[m - 1] : null;
                  const isCurrent = included && activeMonth === m;
                  const isFinale = included && m === totalMonths;
                  const isAdvanced =
                    included && !isFinale && monthObj?.scopeTone === 'cloud';

                  return (
                    <button
                      key={m}
                      type="button"
                      disabled={!included}
                      className={`cm-meter-pill${isAdvanced ? ' is-advanced' : ''}${isFinale ? ' is-finale' : ''}${isCurrent ? ' is-current' : ''}`}
                      onClick={() => included && jumpToMonth(m)}
                      aria-label={
                        included
                          ? `Jump to Month ${m}: ${monthObj.title}`
                          : `Month ${m} not in ${activeTrack.label}`
                      }
                    >
                      M{m}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Scroll-tracked Alternating Timeline */}
          <div
            className="curriculum-timeline"
            id="curriculumTimeline"
            ref={timelineRef}
            key={`track-${selectedTrackId}`}
            aria-label={`${totalMonths}-Month Curriculum Progression Timeline`}
          >
            <div className="timeline-spine" id="timelineSpine" ref={spineRef} aria-hidden="true">
              <div className="timeline-track-inactive" />
              <div className="timeline-track-progress" id="timelineProgressBar" ref={progressBarRef}>
                <div className="timeline-head-beacon" />
              </div>
            </div>

            {months.map((item, idx) => {
              const isOdd = (idx + 1) % 2 !== 0;
              const isActive = activeMonth === item.month;
              const isCompleted = activeMonth > item.month;
              const numStr = String(item.month).padStart(2, '0');

              const textCol = (
                <div className="stage-col stage-text-col">
                  <div className="stage-text-card cm-month-text-card">
                    <div className="cm-month-header-row">
                      <span className="stage-big-number">{numStr}</span>
                      <span className={`cm-scope-badge tone-${item.scopeTone}`}>
                        {item.scope}
                      </span>
                    </div>
                    <h3 className="panel-stage-title">
                      Month {item.month} — {item.title}
                    </h3>
                    <div className="panel-milestone-kicker">• {item.kicker}</div>
                    <p className="panel-stage-description">{item.description}</p>

                    <div className="stage-skills-list">
                      {item.skills.map((skill) => (
                        <span key={skill} className="skill-chip">
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="panel-tech-strip">
                      <span className="tech-strip-label">Core Technologies:</span>
                      <div className="tech-badges-list">
                        {item.tech.map((t) => (
                          <div key={t.label} className="tech-badge">
                            <img
                              src={t.icon}
                              alt={t.label}
                              width="18"
                              height="18"
                              loading="lazy"
                              decoding="async"
                            />
                            <span>{t.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );

              const visualCol = (
                <div className="stage-col stage-visual-col">
                  <div className="stage-picture-card stage-visual-card">
                    <div className="card-chrome-header">
                      <div className="window-controls">
                        <span className="ctrl-dot dot-close" />
                        <span className="ctrl-dot dot-min" />
                        <span className="ctrl-dot dot-max" />
                      </div>
                      <div className="card-chrome-title">{item.chromeTitle}</div>
                      <div className={`card-status-pill ${item.statusColor}`}>
                        {item.statusPill}
                      </div>
                    </div>

                    {item.image ? (
                      <div className="card-media-wrap">
                        <img
                          src={item.image}
                          alt={item.imageAlt || item.chromeTitle}
                          className="stage-img"
                          loading="lazy"
                          decoding="async"
                        />
                      </div>
                    ) : (
                      <div className="card-visual-content">
                        <div className="terminal-preview">
                          {item.terminalLines.map((line, li) => (
                            <div
                              key={li}
                              className={`terminal-line${line.success ? ' success' : ''}`}
                            >
                              {line.success ? (
                                <>
                                  <span className="term-tag">{line.tag}</span> {line.text}
                                </>
                              ) : (
                                <>
                                  <span className="cmd-prompt">{line.prompt}</span>{' '}
                                  <span className="cmd-text">{line.text}</span>
                                </>
                              )}
                            </div>
                          ))}
                        </div>
                        <div className="metric-row">
                          {item.metrics.map((m) => (
                            <div key={m.label} className="metric-box">
                              <span className="metric-num">{m.value}</span>
                              <span className="metric-sub">{m.label}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );

              return (
                <div
                  key={`${selectedTrackId}-${item.month}`}
                  className={`timeline-stage-zone cm-month-zone${isActive ? ' is-active' : ''}`}
                  id={`${sectionIdPrefix}-month-zone-${selectedTrackId}-${item.month}`}
                  data-stage={item.month}
                  onMouseEnter={() => setActiveMonth(item.month)}
                >
                  <div className="timeline-node-wrapper">
                    <button
                      type="button"
                      className={`timeline-node-checkpoint${isActive ? ' is-active' : ''}${isCompleted ? ' is-completed' : ''}`}
                      onClick={() => jumpToMonth(item.month)}
                      aria-label={`Jump to Month ${item.month}: ${item.title}`}
                    >
                      <span className="checkpoint-halo" />
                      <span className="checkpoint-core" />
                    </button>
                  </div>

                  <div className={`stage-row ${isOdd ? 'stage-row-odd' : 'stage-row-even'}`}>
                    {isOdd ? (
                      <>
                        {textCol}
                        {visualCol}
                      </>
                    ) : (
                      <>
                        {visualCol}
                        {textCol}
                      </>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="timeline-end-node-wrapper" aria-hidden="true">
              <div className="timeline-end-node" ref={endNodeRef}>
                <svg
                  viewBox="0 0 24 24"
                  width="22"
                  height="22"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <span className="end-node-label">
                {totalMonths} MONTHS COMPLETED — READY FOR {endRoleLabel}
              </span>
            </div>
          </div>

          <div className="curriculum-bottom-milestone-card">
            <div className="milestone-content">
              <span className="milestone-kicker">Free 1-on-1 Roadmap Consultation</span>
              <h3 className="milestone-title">{milestoneTitle}</h3>
              <p className="milestone-desc">{milestoneDesc}</p>
            </div>
            <div className="milestone-actions">
              <a
                href="#counselling-form"
                className="btn btn-primary"
                data-track-cta="curriculum_milestone_book"
              >
                <span>Book Free Counselling Visit</span>
                <svg
                  width="15"
                  height="15"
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
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="btn btn-outline"
                data-track-cta="curriculum_milestone_call"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Call: {SITE_CONFIG.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="seam-horizon-divider seam-bright-to-dark" aria-hidden="true">
        <svg className="seam-horizon-svg" viewBox="0 0 1440 96" preserveAspectRatio="none" fill="none">
          <path className="seam-dark-fill" d="M 0,28 Q 720,86 1440,28 L 1440,96 L 0,96 Z" fill="#07090E" />
          <path className="seam-energy-rim" d="M 0,28 Q 720,86 1440,28" stroke="#FF7A00" strokeWidth="2.5" strokeLinecap="round" />
        </svg>

        <div className="seam-conduit-hub">
          <div className="conduit-spine-stem" />
          <div className="conduit-chip">
            <span className="conduit-dot pulse" />
            <span className="conduit-tag">TRANSITION TO PRACTICE</span>
            <span className="conduit-sep">•</span>
            <span className="conduit-title">How You Learn In The Lab</span>
            <svg className="conduit-chevron" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </div>
        </div>
      </div>
    </>
  );
}
