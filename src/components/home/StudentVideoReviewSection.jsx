'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/utils/analytics';
import styles from './StudentVideoReviewSection.module.css';

const REVIEWS = [
  {
    id: 'anjali-rajput',
    name: 'Anjali Rajput',
    initials: 'AR',
    role: 'Python Full Stack Development Trainee',
    src: `/Video%20review/${encodeURIComponent(
      'Real Students. Real Experiences. 💻🎓Hear what our student has to say about their learning journey.mp4'
    )}`,
    defaultDuration: 32,
    quote:
      'The faculties are very supporting — they always support the students and clear their doubts. Studies here are in a great environment with smart boards and hands-on experience.',
    ariaLabel:
      'Video review by Anjali Rajput, Python Full Stack Development student at Miracle IT Career Academy',
    chapters: [
      { id: 'intro', time: 0, label: '0:00', title: 'Coding Skills Growth' },
      { id: 'faculty', time: 11, label: '0:11', title: 'Supportive Faculty' },
      { id: 'labs', time: 19, label: '0:19', title: 'Smart Labs & Placement' }
    ],
    badges: {
      top: 'Smart Board Labs',
      bot: 'Placement Support'
    }
  },
  {
    id: 'mohammad-aqdas',
    name: 'Mohammad Aqdas',
    initials: 'MA',
    role: 'Data Science Trainee',
    src: '/Video%20review/Video-26129.mp4',
    defaultDuration: 28,
    quote:
      'Every facility here is really good. The faculty is very cooperative, clears every doubt thoroughly, and the placement support is strong — I recommend Miracle IT Career Academy in M.P. Nagar Zone 2.',
    ariaLabel:
      'Video review by Mohammad Aqdas, Data Science student at Miracle IT Career Academy',
    chapters: [
      { id: 'intro', time: 0, label: '0:00', title: 'Data Science Journey' },
      { id: 'faculty', time: 9, label: '0:09', title: 'Cooperative Faculty' },
      { id: 'placement', time: 16, label: '0:16', title: 'Placement Support' }
    ],
    badges: {
      top: 'Data Science Track',
      bot: 'Placement Support'
    }
  },
  {
    id: 'arhan-khan',
    name: 'Arhan Khan',
    initials: 'AK',
    role: '12th-Pass IT Sector Trainee',
    src: '/Video%20review/Video-87866.mp4',
    defaultDuration: 36,
    quote:
      'Since joining a month ago, I have learned so much. They teach really well and work closely on real-life projects — which matter most for your portfolio and jobs.',
    ariaLabel:
      'Video review by Arhan Khan, IT sector student at Miracle IT Career Academy',
    chapters: [
      { id: 'intro', time: 0, label: '0:00', title: 'After 12th Choice' },
      { id: 'teaching', time: 10, label: '0:10', title: 'Quality Teaching' },
      { id: 'projects', time: 17, label: '0:17', title: 'Real-Life Projects' }
    ],
    badges: {
      top: 'Real-Life Projects',
      bot: 'Portfolio Building'
    }
  }
];

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const total = Math.floor(sec);
  const mins = Math.floor(total / 60);
  const rem = total % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

function getRelativePosition(index, activeIndex, total) {
  const diff = (index - activeIndex + total) % total;
  if (diff === 0) return 'center';
  if (diff === 1) return 'right';
  if (diff === total - 1) return 'left';
  return 'back';
}

export default function StudentVideoReviewSection() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const videoRefs = useRef([]);
  const stageRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [isPreviewMode, setIsPreviewMode] = useState(true);
  const [isEnded, setIsEnded] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [durations, setDurations] = useState(() =>
    REVIEWS.map((r) => r.defaultDuration)
  );
  const [ripples, setRipples] = useState([]);

  // Shared refs for animation loop and async playback transitions
  const isPlayingRef = useRef(false);
  const isPreviewRef = useRef(true);
  const isMutedRef = useRef(true);
  const activeIndexRef = useRef(0);
  const pointerRef = useRef({ x: -1000, y: -1000, active: false });
  const isVisibleRef = useRef(false);
  const pendingStartTimeRef = useRef(null);
  const pendingAutoPlayRef = useRef(false);
  const hasMountedRef = useRef(false);

  const activeReview = REVIEWS[activeIndex];
  const activeDuration = durations[activeIndex] || activeReview.defaultDuration;

  useEffect(() => {
    isPlayingRef.current = isPlaying;
    isPreviewRef.current = isPreviewMode;
    isMutedRef.current = isMuted;
    activeIndexRef.current = activeIndex;
  }, [isPlaying, isPreviewMode, isMuted, activeIndex]);

  // Determine active chapter from current playback time
  const activeChapter = (() => {
    let current = activeReview.chapters[0].id;
    for (const ch of activeReview.chapters) {
      if (currentTime >= ch.time) current = ch.id;
    }
    return current;
  })();

  // Safe play helper that handles autoplay restrictions gracefully
  const playVideoElement = useCallback((video, { muted, startTime = null }) => {
    if (!video) return;
    video.loop = false;
    video.muted = muted;
    if (!muted) video.volume = 1;
    if (startTime !== null && Number.isFinite(startTime)) {
      try {
        video.currentTime = startTime;
      } catch {
        // Ignore seek errors before metadata is ready
      }
    }
    const p = video.play();
    if (p && typeof p.catch === 'function') {
      p.catch(() => {
        if (!muted) {
          video.muted = true;
          setIsMuted(true);
          video.play().catch(() => {});
        }
      });
    }
  }, []);

  // Switch active carousel card and play/reset sibling videos
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const startTime = pendingStartTimeRef.current;
    pendingStartTimeRef.current = null;

    const shouldAutoPlay = pendingAutoPlayRef.current;
    pendingAutoPlayRef.current = false;

    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx !== activeIndex) {
        if (!vid.paused) vid.pause();
        if (vid.currentTime > 0) {
          try {
            vid.currentTime = 0;
          } catch {
            // Ignore reset errors before load
          }
        }
      }
    });

    const activeVideo = videoRefs.current[activeIndex];
    if (!activeVideo) return;

    setCurrentTime(startTime ?? 0);
    setIsEnded(false);

    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (shouldAutoPlay || (isVisibleRef.current && (!prefersReduced || !isPreviewRef.current))) {
      playVideoElement(activeVideo, {
        muted: isPreviewRef.current ? true : isMutedRef.current,
        startTime: startTime ?? 0
      });
    }
  }, [activeIndex, playVideoElement]);

  // Auto-start silent muted preview when section scrolls into view
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisibleRef.current = entry.isIntersecting;

        const video = videoRefs.current[activeIndexRef.current];
        if (!video) return;

        if (entry.isIntersecting && isPreviewRef.current && !prefersReduced) {
          playVideoElement(video, { muted: true });
        } else if (!entry.isIntersecting && isPreviewRef.current && !video.paused) {
          video.pause();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [playVideoElement]);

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
      '255, 122, 0',
      '255, 171, 92',
      '56, 189, 248',
      '37, 99, 235',
      '248, 250, 252'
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

          if (pointer.active) {
            const dx = pointer.x - p.x;
            const dy = pointer.y - p.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 190 && dist > 1) {
              const pull = (1 - dist / 190) * 0.025;
              p.x += dx * pull;
              p.y += dy * pull;

              ctx.beginPath();
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(pointer.x, pointer.y);
              ctx.strokeStyle = `rgba(255, 148, 51, ${(1 - dist / 190) * 0.34})`;
              ctx.lineWidth = 1;
              ctx.stroke();
            }
          }

          if (p.x < -12) p.x = width + 12;
          else if (p.x > width + 12) p.x = -12;
          if (p.y < -12) p.y = height + 12;
          else if (p.y > height + 12) p.y = -12;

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

  // Mouse spotlight + subtle 3D tilt on active video frame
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
      const clampX = Math.max(-0.7, Math.min(0.7, relX));
      const clampY = Math.max(-0.7, Math.min(0.7, relY));
      section.style.setProperty('--tilt-y', `${(clampX * 6.5).toFixed(2)}deg`);
      section.style.setProperty('--tilt-x', `${(-clampY * 5).toFixed(2)}deg`);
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

  // Switch carousel slide manually
  const selectSlide = useCallback((nextIdx, source = 'carousel_nav') => {
    const normalized = (nextIdx + REVIEWS.length) % REVIEWS.length;
    if (normalized === activeIndexRef.current) return;
    pendingStartTimeRef.current = 0;
    pendingAutoPlayRef.current = true;
    setActiveIndex(normalized);
    trackEvent('video_review_switch', {
      student: REVIEWS[normalized].name,
      source
    });
  }, []);

  // Start active video with sound from a given timestamp
  const playWithSound = useCallback(
    (startAt = 0, sourceLabel = 'overlay') => {
      const video = videoRefs.current[activeIndexRef.current];
      if (!video) return;

      setIsPreviewMode(false);
      setIsMuted(false);
      setIsEnded(false);
      isPreviewRef.current = false;
      isMutedRef.current = false;

      playVideoElement(video, { muted: false, startTime: startAt });

      trackEvent('video_review_play', {
        student: REVIEWS[activeIndexRef.current].name,
        start_time: startAt,
        source: sourceLabel
      });
    },
    [playVideoElement]
  );

  const togglePlayPause = useCallback(() => {
    const video = videoRefs.current[activeIndexRef.current];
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

  const toggleMute = useCallback(
    (e) => {
      e.stopPropagation();
      const video = videoRefs.current[activeIndexRef.current];
      if (!video) return;

      if (isPreviewMode) {
        playWithSound(0, 'mute_btn');
        return;
      }

      const nextMuted = !video.muted;
      video.muted = nextMuted;
      setIsMuted(nextMuted);
    },
    [isPreviewMode, playWithSound]
  );

  const handleSeek = useCallback(
    (e) => {
      e.stopPropagation();
      const video = videoRefs.current[activeIndexRef.current];
      if (!video || !activeDuration) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      if (isPreviewMode) {
        playWithSound(ratio * activeDuration, 'progress_seek');
        return;
      }
      video.currentTime = ratio * activeDuration;
      setCurrentTime(ratio * activeDuration);
    },
    [activeDuration, isPreviewMode, playWithSound]
  );

  const handleFullscreen = useCallback(
    (e) => {
      e.stopPropagation();
      const video = videoRefs.current[activeIndexRef.current];
      if (!video) return;
      if (isPreviewMode) {
        playWithSound(0, 'fullscreen');
      }
      if (video.requestFullscreen) {
        video.requestFullscreen().catch(() => {});
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    },
    [isPreviewMode, playWithSound]
  );

  // Auto-rotate 3D carousel smoothly when active video finishes
  const handleVideoEnded = useCallback((idx) => {
    if (idx !== activeIndexRef.current) return;
    setIsPlaying(false);
    setIsEnded(true);

    const nextIdx = (idx + 1) % REVIEWS.length;
    pendingStartTimeRef.current = 0;
    pendingAutoPlayRef.current = true;
    setActiveIndex(nextIdx);
  }, []);

  const handleCtaClick = () => {
    trackEvent('cta_click', {
      cta_type: 'video_review_book_counselling',
      cta_text: 'Book Free Career Counselling Visit',
      section: 'student_video_review'
    });
  };

  const progressPct =
    activeDuration > 0 ? Math.min(100, (currentTime / activeDuration) * 100) : 0;
  const activeSoundPlaying = isPlaying && !isMuted && !isPreviewMode;

  return (
    <section
      ref={sectionRef}
      id="student-review"
      className={styles.section}
      data-theme="obsidian"
      aria-label="Student Video Reviews — Miracle IT Career Academy"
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
          {/* Left Column: Active Student Story, Verified Quote & Chapters */}
          <div className={styles.content}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              Real Students &bull; Real Experiences
            </span>

            <h2 className={styles.title}>
              Hear What Our Students{' '}
              <span className={styles.titleAccent}>Say About Their Journey</span>
            </h2>

            <p className={styles.subtitle}>
              Unfiltered feedback straight from our classroom in M.P. Nagar, Bhopal — how practical lab sessions, supportive mentors, and real-life projects are shaping real coding confidence.
            </p>

            {/* Quote Card synced with active carousel student */}
            <blockquote
              key={activeReview.id}
              className={`${styles.quoteCard} ${styles.storySwap}`}
              data-interactive-ui="true"
            >
              <p className={styles.quoteText}>&ldquo;{activeReview.quote}&rdquo;</p>
              <footer className={styles.quoteMeta}>
                <div className={styles.authorGroup}>
                  <span className={styles.authorAvatar} aria-hidden="true">
                    {activeReview.initials}
                  </span>
                  <div>
                    <strong className={styles.authorName}>{activeReview.name}</strong>
                    <span className={styles.authorRole}>{activeReview.role}</span>
                  </div>
                </div>
                <span className={styles.verifiedBadge}>
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    aria-hidden="true"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  In-Center Review
                </span>
              </footer>
            </blockquote>

            {/* Interactive Chapter Timestamp Selector */}
            <div className={styles.chapters} data-interactive-ui="true">
              <span className={styles.chaptersLabel}>Jump to highlight in video</span>
              <div
                className={styles.chapterList}
                role="group"
                aria-label={`Video review highlights for ${activeReview.name}`}
              >
                {activeReview.chapters.map((ch) => {
                  const isActive = !isPreviewMode && activeChapter === ch.id;
                  return (
                    <button
                      key={`${activeReview.id}-${ch.id}`}
                      type="button"
                      className={`${styles.chapterBtn} ${
                        isActive ? styles.chapterBtnActive : ''
                      }`}
                      onClick={() => playWithSound(ch.time, `chapter_${ch.id}`)}
                    >
                      <span className={styles.chapterTime}>
                        <svg
                          width="10"
                          height="10"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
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
                <span>Book Free Career Counselling Visit</span>
              </Link>

              <button
                type="button"
                className={styles.soundCta}
                onClick={() =>
                  activeSoundPlaying
                    ? togglePlayPause()
                    : playWithSound(0, 'cta_watch_sound')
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
                    <svg
                      width="17"
                      height="17"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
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

          {/* Right Column: 3D Rotating Auto-Advance Video Carousel */}
          <div ref={stageRef} className={styles.stageWrap} data-interactive-ui="true">
            <div
              className={`${styles.stageAura} ${
                activeSoundPlaying ? styles.stageAuraActive : ''
              }`}
              aria-hidden="true"
            />

            {/* Floating Glass Micro-Badges tucked cleanly around the stage */}
            <div
              className={`${styles.floatBadge} ${styles.floatBadgeTop}`}
              aria-hidden="true"
            >
              <span className={styles.floatIcon}>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </span>
              <span>{activeReview.badges.top}</span>
            </div>

            <div
              className={`${styles.floatBadge} ${styles.floatBadgeBot}`}
              aria-hidden="true"
            >
              <span className={styles.floatIcon}>
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </span>
              <span>{activeReview.badges.bot}</span>
            </div>

            {/* 3D Perspective Carousel Track */}
            <div
              className={styles.carouselViewport}
              role="region"
              aria-roledescription="carousel"
              aria-label="Student review videos"
            >
              <div className={styles.carouselStage}>
                {REVIEWS.map((review, idx) => {
                  const pos = getRelativePosition(idx, activeIndex, REVIEWS.length);
                  const isCenter = pos === 'center';
                  const cardDuration = durations[idx] || review.defaultDuration;

                  const posClass =
                    pos === 'center'
                      ? styles.slideCenter
                      : pos === 'left'
                        ? styles.slideLeft
                        : pos === 'right'
                          ? styles.slideRight
                          : styles.slideBack;

                  return (
                    <div
                      key={review.id}
                      className={`${styles.carouselSlide} ${posClass}`}
                      aria-hidden={false}
                      onClick={
                        !isCenter
                          ? () => selectSlide(idx, 'side_card')
                          : undefined
                      }
                      onKeyDown={
                        !isCenter
                          ? (e) => {
                              if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                selectSlide(idx, 'side_card_key');
                              }
                            }
                          : undefined
                      }
                      role={!isCenter ? 'button' : undefined}
                      tabIndex={!isCenter ? 0 : undefined}
                      aria-label={
                        !isCenter ? `Switch to ${review.name}'s video review` : undefined
                      }
                    >
                      <div
                        className={`${styles.phoneFrame} ${
                          isCenter ? styles.phoneFrameActive : styles.phoneFrameSide
                        } ${
                          isCenter && activeSoundPlaying
                            ? styles.phoneFramePlaying
                            : ''
                        }`}
                      >
                        <div
                          className={styles.videoShell}
                          onClick={isCenter ? togglePlayPause : undefined}
                        >
                          <video
                            ref={(el) => {
                              videoRefs.current[idx] = el;
                            }}
                            className={styles.video}
                            src={review.src}
                            muted={!isCenter || isMuted}
                            playsInline
                            preload="metadata"
                            aria-label={review.ariaLabel}
                            onLoadedMetadata={(e) => {
                              const d = e.currentTarget.duration;
                              if (Number.isFinite(d) && d > 0) {
                                setDurations((prev) => {
                                  if (prev[idx] === d) return prev;
                                  const next = [...prev];
                                  next[idx] = d;
                                  return next;
                                });
                              }
                            }}
                            onTimeUpdate={(e) => {
                              if (idx === activeIndexRef.current) {
                                setCurrentTime(e.currentTarget.currentTime);
                              }
                            }}
                            onPlay={() => {
                              if (idx === activeIndexRef.current) {
                                setIsPlaying(true);
                                setIsEnded(false);
                              }
                            }}
                            onPause={() => {
                              if (idx === activeIndexRef.current) {
                                setIsPlaying(false);
                              }
                            }}
                            onEnded={() => handleVideoEnded(idx)}
                          />

                          {/* Side-card subtle name label */}
                          {!isCenter && (
                            <div className={styles.sideLabel} aria-hidden="true">
                              <span className={styles.sidePlayDot}>
                                <svg
                                  width="11"
                                  height="11"
                                  viewBox="0 0 24 24"
                                  fill="currentColor"
                                  style={{ marginLeft: '1px' }}
                                >
                                  <polygon points="5 3 19 12 5 21 5 3" />
                                </svg>
                              </span>
                              <span>{review.name}</span>
                            </div>
                          )}

                          {/* Active Card Preview / Paused / Ended Overlay */}
                          {isCenter && (isPreviewMode || !isPlaying || isEnded) && (
                            <button
                              type="button"
                              className={`${styles.centerOverlay} ${
                                isPreviewMode ? styles.centerOverlayPreview : ''
                              }`}
                              onClick={(e) => {
                                e.stopPropagation();
                                if (isPreviewMode || isEnded) {
                                  playWithSound(
                                    0,
                                    isEnded ? 'replay_overlay' : 'unmute_overlay'
                                  );
                                } else {
                                  togglePlayPause();
                                }
                              }}
                              aria-label={
                                isPreviewMode
                                  ? `Play ${review.name}'s review video with sound`
                                  : isEnded
                                    ? `Replay ${review.name}'s review video`
                                    : `Resume ${review.name}'s review video`
                              }
                            >
                              {isPreviewMode ? (
                                <span className={styles.unmutePill}>
                                  <svg
                                    width="15"
                                    height="15"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                  >
                                    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                    <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                                    <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                                  </svg>
                                  Watch With Sound &bull; {formatTime(cardDuration)}
                                </span>
                              ) : (
                                <>
                                  <span className={styles.playCircle}>
                                    {isEnded ? (
                                      <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                      >
                                        <polyline points="1 4 1 10 7 10" />
                                        <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
                                      </svg>
                                    ) : (
                                      <svg
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        aria-hidden="true"
                                        style={{ marginLeft: '3px' }}
                                      >
                                        <polygon points="5 3 19 12 5 21 5 3" />
                                      </svg>
                                    )}
                                  </span>
                                  <span className={styles.overlayCaption}>
                                    {isEnded ? 'Next Review...' : 'Resume Review'}
                                  </span>
                                </>
                              )}
                            </button>
                          )}

                          {/* Custom Control Bar on active video once user engages */}
                          {isCenter && !isPreviewMode && (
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
                                aria-valuemax={Math.round(activeDuration)}
                                aria-valuenow={Math.round(currentTime)}
                                onKeyDown={(e) => {
                                  const video =
                                    videoRefs.current[activeIndexRef.current];
                                  if (!video) return;
                                  if (e.key === 'ArrowRight') {
                                    video.currentTime = Math.min(
                                      activeDuration,
                                      video.currentTime + 5
                                    );
                                  } else if (e.key === 'ArrowLeft') {
                                    video.currentTime = Math.max(
                                      0,
                                      video.currentTime - 5
                                    );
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
                                    aria-label={
                                      isPlaying ? 'Pause video' : 'Play video'
                                    }
                                  >
                                    {isPlaying ? (
                                      <svg
                                        width="12"
                                        height="12"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        aria-hidden="true"
                                      >
                                        <rect x="6" y="4" width="4" height="16" rx="1" />
                                        <rect x="14" y="4" width="4" height="16" rx="1" />
                                      </svg>
                                    ) : (
                                      <svg
                                        width="12"
                                        height="12"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        aria-hidden="true"
                                        style={{ marginLeft: '2px' }}
                                      >
                                        <polygon points="5 3 19 12 5 21 5 3" />
                                      </svg>
                                    )}
                                  </button>
                                  <span className={styles.timeText}>
                                    {formatTime(currentTime)} /{' '}
                                    {formatTime(activeDuration)}
                                  </span>
                                </div>

                                <div className={styles.controlsRight}>
                                  <button
                                    type="button"
                                    className={styles.ctrlBtn}
                                    onClick={toggleMute}
                                    aria-label={
                                      isMuted ? 'Unmute video' : 'Mute video'
                                    }
                                  >
                                    {isMuted ? (
                                      <svg
                                        width="13"
                                        height="13"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                      >
                                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                                        <line x1="23" y1="9" x2="17" y2="15" />
                                        <line x1="17" y1="9" x2="23" y2="15" />
                                      </svg>
                                    ) : (
                                      <svg
                                        width="13"
                                        height="13"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                      >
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
                                    <svg
                                      width="12"
                                      height="12"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      stroke="currentColor"
                                      strokeWidth="2.2"
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      aria-hidden="true"
                                    >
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
                  );
                })}
              </div>
            </div>

            {/* Minimal Carousel Navigation & Progress Dots */}
            <div className={styles.carouselNav}>
              <button
                type="button"
                className={styles.navArrow}
                onClick={() => selectSlide(activeIndex - 1, 'arrow_prev')}
                aria-label="Previous student review"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              <div className={styles.dotGroup} role="tablist" aria-label="Select student review">
                {REVIEWS.map((review, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={review.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Review ${idx + 1}: ${review.name}`}
                      className={`${styles.navDot} ${
                        isActive ? styles.navDotActive : ''
                      }`}
                      onClick={() => selectSlide(idx, 'dot')}
                    >
                      {isActive && (
                        <span
                          className={styles.navDotProgress}
                          style={{ width: `${progressPct}%` }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                className={styles.navArrow}
                onClick={() => selectSlide(activeIndex + 1, 'arrow_next')}
                aria-label="Next student review"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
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
    </section>
  );
}
