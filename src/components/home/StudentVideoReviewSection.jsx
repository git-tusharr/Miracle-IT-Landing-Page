'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/utils/analytics';
import styles from './StudentVideoReviewSection.module.css';

const VIDEO_FILENAME =
  'Real Students. Real Experiences. 💻🎓Hear what our student has to say about their learning journey.mp4';
const VIDEO_SRC = `/Video%20review/${encodeURIComponent(VIDEO_FILENAME)}`;

const CHAPTERS = [
  { id: 'intro', time: 0, label: '0:00', title: 'Coding Skills Growth' },
  { id: 'faculty', time: 11, label: '0:11', title: 'Supportive Faculty' },
  { id: 'labs', time: 19, label: '0:19', title: 'Smart Labs & Placement' }
];

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export default function StudentVideoReviewSection() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRef = useRef(null);
  const stageRef = useRef(null);

  // Interactive playback state
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPreviewMode, setIsPreviewMode] = useState(true); // silent loop until user interacts
  const [isEnded, setIsEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(32);
  const [ripples, setRipples] = useState([]);

  // Refs shared with the canvas animation loop (avoids re-init on every tick)
  const isPlayingRef = useRef(false);
  const isPreviewRef = useRef(true);
  const pointerRef = useRef({ x: -1000, y: -1000, active: false });
  const isVisibleRef = useRef(false);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
    isPreviewRef.current = isPreviewMode;
  }, [isPlaying, isPreviewMode]);

  // Determine active chapter from current playback time
  const activeChapter =
    currentTime >= 19 ? 'labs' : currentTime >= 11 ? 'faculty' : 'intro';

  // Auto-start silent muted preview when section scrolls into view (if reduced-motion is off)
  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    if (!section || !video) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisibleRef.current = entry.isIntersecting;

        if (entry.isIntersecting && isPreviewRef.current && !prefersReduced) {
          video.muted = true;
          video.loop = true;
          const p = video.play();
          if (p && typeof p.catch === 'function') p.catch(() => {});
        } else if (!entry.isIntersecting && isPreviewRef.current && !video.paused) {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Interactive Live Constellation Particle Canvas (brand orange + blue + cyan)
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const COLORS = [
      '255, 122, 0',   // Miracle Brand Orange
      '255, 171, 92',  // Warm Amber Glow
      '56, 189, 248',  // Cyber Cyan
      '37, 99, 235',   // Miracle Logo Blue
      '248, 250, 252'  // Crisp Starlight White
    ];

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let particles = [];
    let rafId = null;

    const createParticles = () => {
      const area = width * height;
      const count = Math.max(26, Math.min(64, Math.floor(area / 17000)));
      particles = Array.from({ length: count }, (_, idx) => {
        const color = COLORS[idx % COLORS.length];
        const radius = 1.4 + Math.random() * 2.2;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42,
          vy: (Math.random() - 0.5) * 0.42,
          r: radius,
          color,
          alpha: 0.28 + Math.random() * 0.48,
          phase: Math.random() * Math.PI * 2
        };
      });
    };

    const resize = () => {
      const rect = section.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createParticles();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      }
    };

    let t = 0;
    const tick = () => {
      t += 0.016;
      if (isVisibleRef.current) {
        ctx.clearRect(0, 0, width, height);
        const speedBoost = isPlayingRef.current && !isPreviewRef.current ? 1.55 : 1;
        const maxLinkDist = width < 640 ? 95 : 138;
        const pointer = pointerRef.current;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          p.x += p.vx * speedBoost;
          p.y += p.vy * speedBoost;

          // Subtle pointer magnetic attraction
          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 190 && dist > 1) {
              const pull = (1 - dist / 190) * 0.025;
              p.x += dx * pull;
              p.y += dy * pull;

              // Luminous link line to cursor
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = `rgba(255, 148, 51, ${(1 - dist / 190) * 0.34})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          // Wrap smoothly across edges
          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          else if (p.y > height + 12) p.y = -12;

          // Pairwise constellation links
          for (let j = i + 1; j < particles.length; j++) {
            const q = particles[j];
            const dx = p.x - q.x;
            const dy = p.y - q.y;
            const dist = Math.hypot(dx, dy);
            if (dist < maxLinkDist) {
              const alpha = (1 - dist / maxLinkDist) * 0.19;
              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(q.x, q.y);
              ctx.strokeStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
              ctx.lineWidth = 0.85;
              ctx.stroke();
            }
          }

          // Soft pulsing particle node
          const twinkle = 0.78 + Math.sin(t * 2.1 + p.phase) * 0.22;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * twinkle).toFixed(3)})`;
          ctx.fill();

          if (p.r > 2.3) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 2.4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, ${(p.alpha * twinkle * 0.16).toFixed(3)})`;
            ctx.fill();
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    if (prefersReduced) {
      drawStatic();
      return undefined;
    }

    const ro = new ResizeObserver(resize);
    ro.observe(section);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      ro.disconnect();
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Mouse spotlight + subtle 3D tilt on video frame
  const handlePointerMove = useCallback((e) => {
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    section.style.setProperty('--mx', `${x.toFixed(1)}px`);
    section.style.setProperty('--my', `${y.toFixed(1)}px`);
    pointerRef.current = { x, y, active: true };

    if (stageRef.current && window.innerWidth >= 860) {
      const sRect = stageRef.current.getBoundingClientRect();
      const relX = (e.clientX - sRect.left) / sRect.width - 0.5;
      const relY = (e.clientY - sRect.top) / sRect.height - 0.5;
      const clampX = Math.max(-0.8, Math.min(0.8, relX));
      const clampY = Math.max(-0.8, Math.min(0.8, relY));
      section.style.setProperty('--tilt-y', `${(clampX * 9).toFixed(2)}deg`);
      section.style.setProperty('--tilt-x', `${(-clampY * 7).toFixed(2)}deg`);
    }
  }, []);

  const handlePointerLeave = useCallback(() => {
    pointerRef.current.active = false;
    const section = sectionRef.current;
    if (section) {
      section.style.setProperty('--tilt-x', '0deg');
      section.style.setProperty('--tilt-y', '0deg');
    }
  }, []);

  // Click background ripple effect
  const handleSectionClick = useCallback((e) => {
    const target = e.target;
    if (
      target instanceof Element &&
      target.closest('button, a, video, input, [data-interactive-ui="true"]')
    ) {
      return;
    }
    const section = sectionRef.current;
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples((prev) => [...prev.slice(-4), { id, x, y }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1050);
  }, []);

  // Start video with sound from a given timestamp
  const playWithSound = useCallback((startAt = 0, sourceLabel = 'overlay') => {
    const video = videoRef.current;
    if (!video) return;

    video.loop = false;
    video.muted = false;
    video.volume = 1;
    video.currentTime = startAt;
    setIsPreviewMode(false);
    setIsMuted(false);
    setIsEnded(false);

    const p = video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        // Fallback if browser blocks unmuted play
        video.muted = true;
        setIsMuted(true);
        video.play().catch(() => {});
      });
    }

    trackEvent('video_review_play', {
      student: 'Anjali Rajput',
      start_time: startAt,
      source: sourceLabel
    });
  }, []);

  const togglePlayPause = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isPreviewMode || isEnded) {
      playWithSound(0, isEnded ? 'replay' : 'video_click');
      return;
    }

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isEnded, isPreviewMode, playWithSound]);

  const toggleMute = useCallback((e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (isPreviewMode) {
      playWithSound(0, 'mute_btn');
      return;
    }

    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
  }, [isPreviewMode, playWithSound]);

  const handleSeek = useCallback((e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (isPreviewMode) {
      playWithSound(ratio * duration, 'progress_seek');
      return;
    }
    video.currentTime = ratio * duration;
    setCurrentTime(ratio * duration);
  }, [duration, isPreviewMode, playWithSound]);

  const handleFullscreen = useCallback((e) => {
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (isPreviewMode) {
      playWithSound(0, 'fullscreen');
    }
    if (video.requestFullscreen) {
      video.requestFullscreen().catch(() => {});
    } else if (video.webkitEnterFullscreen) {
      video.webkitEnterFullscreen();
    }
  }, [isPreviewMode, playWithSound]);

  const handleCtaClick = () => {
    trackEvent('cta_click', {
      cta_type: 'video_review_book_counselling',
      cta_text: 'Book Free Career Counselling Visit',
      section: 'student_video_review'
    });
  };

  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const activeSoundPlaying = isPlaying && !isMuted && !isPreviewMode;

  return (
    <section
      ref={sectionRef}
      id="student-review"
      className={styles.section}
      data-theme="obsidian"
      aria-label="Student Video Review — Anjali Rajput"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onClick={handleSectionClick}
    >
      {/* Live Interactive Background Layers */}
      <div className={styles.bgLayers} aria-hidden="true">
        <div className={styles.gridPlane} />
        <div className={`${styles.orb} ${styles.orbOrange}`} />
        <div className={`${styles.orb} ${styles.orbBlue}`} />
        <div className={`${styles.orb} ${styles.orbCyan}`} />
        <div className={styles.pointerSpotlight} />
        <div className={`${styles.beam} ${styles.beamTop}`} />
        <div className={`${styles.beam} ${styles.beamBottom}`} />
        <canvas ref={canvasRef} className={styles.canvas} />
        {ripples.map((r) => (
          <span
            key={r.id}
            className={styles.ripple}
            style={{ left: `${r.x}px`, top: `${r.y}px` }}
          />
        ))}
      </div>

      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* Left Column: Story, Verified Quote & Interactive Chapter Jump */}
          <div className={styles.content}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              Real Student &bull; Real Experience
            </span>

            <h2 className={styles.title}>
              Hear What Our Student{' '}
              <span className={styles.titleAccent}>Says About Her Journey</span>
            </h2>

            <p className={styles.subtitle}>
              Unfiltered feedback straight from our classroom in M.P. Nagar, Bhopal — how practical lab sessions, supportive mentors, and smart-board training are shaping real coding confidence.
            </p>

            {/* Quote Card directly transcribed from the video */}
            <blockquote className={styles.quoteCard} data-interactive-ui="true">
              <p className={styles.quoteText}>
                &ldquo;The faculties are very supporting — they always support the students and clear their doubts. Studies here are in a great environment with smart boards and hands-on experience.&rdquo;
              </p>
              <footer className={styles.quoteMeta}>
                <div className={styles.authorGroup}>
                  <span className={styles.authorAvatar} aria-hidden="true">AR</span>
                  <div>
                    <strong className={styles.authorName}>Anjali Rajput</strong>
                    <span className={styles.authorRole}>Python Full Stack Development Trainee</span>
                  </div>
                </div>
                <span className={styles.verifiedBadge}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  In-Center Review
                </span>
              </footer>
            </blockquote>

            {/* Interactive Chapter Timestamp Selector */}
            <div className={styles.chapters} data-interactive-ui="true">
              <span className={styles.chaptersLabel}>Jump to highlight in video</span>
              <div className={styles.chapterList} role="group" aria-label="Video review highlights">
                {CHAPTERS.map((ch) => {
                  const isActive = !isPreviewMode && activeChapter === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      className={`${styles.chapterBtn} ${isActive ? styles.chapterBtnActive : ''}`}
                      onClick={() => playWithSound(ch.time, `chapter_${ch.id}`)}
                    >
                      <span className={styles.chapterTime}>
                        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <polygon points="5 3 19 12 5 21 5 3" />
                        </svg>
                        {ch.label}
                      </span>
                      <span className={styles.chapterTitle}>{ch.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Action CTAs */}
            <div className={styles.ctaRow}>
              <Link
                href="#counselling-form"
                className="btn btn-primary btn-lg"
                onClick={handleCtaClick}
              >
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                <span>Book Free Career Counselling Visit</span>
              </Link>

              <button
                type="button"
                className={styles.soundCta}
                onClick={() =>
                  activeSoundPlaying ? togglePlayPause() : playWithSound(0, 'cta_watch_sound')
                }
              >
                {activeSoundPlaying ? (
                  <>
                    <span className={styles.eqBars} aria-hidden="true">
                      <span />
                      <span />
                      <span />
                      <span />
                    </span>
                    <span>Pause Review</span>
                  </>
                ) : (
                  <>
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                    </svg>
                    <span>{isEnded ? 'Replay Video' : 'Watch With Sound'}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: 9:16 Interactive Video Frame with Border Beam */}
          <div ref={stageRef} className={styles.stageWrap} data-interactive-ui="true">
            <div
              className={`${styles.stageAura} ${activeSoundPlaying ? styles.stageAuraActive : ''}`}
              aria-hidden="true"
            />

            {/* Floating Glass Micro-Badges */}
            <div className={`${styles.floatBadge} ${styles.floatBadgeTop}`} aria-hidden="true">
              <span className={styles.floatIcon}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </span>
              <span>Smart Board Labs</span>
            </div>

            <div className={`${styles.floatBadge} ${styles.floatBadgeMid}`} aria-hidden="true">
              <span className={styles.floatIcon}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </span>
              <span>1-on-1 Doubt Support</span>
            </div>

            <div className={`${styles.floatBadge} ${styles.floatBadgeBot}`} aria-hidden="true">
              <span className={styles.floatIcon}>
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </span>
              <span>Placement Support</span>
            </div>

            {/* Animated Border-Beam Video Container */}
            <div className={`${styles.phoneFrame} ${activeSoundPlaying ? styles.phoneFramePlaying : ''}`}>
              <div className={styles.videoShell} onClick={togglePlayPause}>
                <video
                  ref={videoRef}
                  className={styles.video}
                  src={VIDEO_SRC}
                  muted={isMuted}
                  playsInline
                  preload="metadata"
                  aria-label="Video review by Anjali Rajput, Python Full Stack Development student at Miracle IT Career Academy"
                  onLoadedMetadata={(e) => {
                    if (Number.isFinite(e.currentTarget.duration)) {
                      setDuration(e.currentTarget.duration);
                    }
                  }}
                  onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
                  onPlay={() => {
                    setIsPlaying(true);
                    setIsEnded(false);
                  }}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => {
                    setIsPlaying(false);
                    setIsEnded(true);
                  }}
                />

                {/* Preview / Paused / Ended Center Overlay */}
                {(isPreviewMode || !isPlaying || isEnded) && (
                  <button
                    type="button"
                    className={`${styles.centerOverlay} ${isPreviewMode ? styles.centerOverlayPreview : ''}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isPreviewMode || isEnded) {
                        playWithSound(0, isEnded ? 'replay_overlay' : 'unmute_overlay');
                      } else {
                        togglePlayPause();
                      }
                    }}
                    aria-label={
                      isPreviewMode
                        ? 'Play student review video with sound'
                        : isEnded
                          ? 'Replay student review video'
                          : 'Resume student review video'
                    }
                  >
                    {isPreviewMode ? (
                      <span className={styles.unmutePill}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                          <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                          <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                        </svg>
                        Tap to Watch With Sound &bull; {formatTime(duration)}
                      </span>
                    ) : (
                      <>
                        <span className={styles.playCircle}>
                          {isEnded ? (
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polyline points="1 4 1 10 7 10" />
                              <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                            </svg>
                          ) : (
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ marginLeft: '3px' }}>
                              <polygon points="5 3 19 12 5 21 5 3" />
                            </svg>
                          )}
                        </span>
                        <span className={styles.overlayCaption}>
                          {isEnded ? 'Watch Again' : 'Resume Review'}
                        </span>
                      </>
                    )}
                  </button>
                )}

                {/* Custom Sleek Control Bar (shown once user engages playback) */}
                {!isPreviewMode && (
                  <div
                    className={styles.controls}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div
                      className={styles.progressWrap}
                      onClick={handleSeek}
                      role="slider"
                      tabIndex={0}
                      aria-label="Video progress"
                      aria-valuemin={0}
                      aria-valuemax={Math.round(duration)}
                      aria-valuenow={Math.round(currentTime)}
                      onKeyDown={(e) => {
                        const video = videoRef.current;
                        if (!video) return;
                        if (e.key === 'ArrowRight') {
                          video.currentTime = Math.min(duration, video.currentTime + 5);
                        } else if (e.key === 'ArrowLeft') {
                          video.currentTime = Math.max(0, video.currentTime - 5);
                        }
                      }}
                    >
                      <div className={styles.progressTrack}>
                        <div
                          className={styles.progressFill}
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                    </div>

                    <div className={styles.controlsRow}>
                      <div className={styles.controlsLeft}>
                        <button
                          type="button"
                          className={styles.ctrlBtn}
                          onClick={(e) => {
                            e.stopPropagation();
                            togglePlayPause();
                          }}
                          aria-label={isPlaying ? 'Pause video' : 'Play video'}
                        >
                          {isPlaying ? (
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                              <rect x="6" y="4" width="4" height="16" rx="1" />
                              <rect x="14" y="4" width="4" height="16" rx="1" />
                            </svg>
                          ) : (
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ marginLeft: '2px' }}>
                              <polygon points="5 3 19 12 5 21 5 3" />
                            </svg>
                          )}
                        </button>
                        <span className={styles.timeText}>
                          {formatTime(currentTime)} / {formatTime(duration)}
                        </span>
                      </div>

                      <div className={styles.controlsRight}>
                        <button
                          type="button"
                          className={styles.ctrlBtn}
                          onClick={toggleMute}
                          aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                        >
                          {isMuted ? (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                              <line x1="23" y1="9" x2="17" y2="15" />
                              <line x1="17" y1="9" x2="23" y2="15" />
                            </svg>
                          ) : (
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                              <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                            </svg>
                          )}
                        </button>
                        <button
                          type="button"
                          className={styles.ctrlBtn}
                          onClick={handleFullscreen}
                          aria-label="Enter fullscreen"
                        >
                          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <polyline points="15 3 21 3 21 9" />
                            <polyline points="9 21 3 21 3 15" />
                            <line x1="21" y1="3" x2="14" y2="10" />
                            <line x1="3" y1="21" x2="10" y2="14" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
