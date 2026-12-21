'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { trackEvent } from '@/utils/analytics';

export default function HeroSection() {
  // stackOrder: [top, middle, back]
  const [stackOrder, setStackOrder] = useState([0, 1, 2]);
  const [shufflingCardIdx, setShufflingCardIdx] = useState(null);
  const [isFolderOpen, setIsFolderOpen] = useState(false);

  const stackOrderRef = useRef([0, 1, 2]);
  const isFolderOpenRef = useRef(false);
  const isShufflingRef = useRef(false);
  const isHoveredRef = useRef(false);
  const shuffleTimerRef = useRef(null);
  const initialSwapTimerRef = useRef(null);
  const stepTimerRef = useRef(null);
  const resetTimerRef = useRef(null);
  const secondShuffleTimerRef = useRef(null);

  useEffect(() => {
    stackOrderRef.current = stackOrder;
  }, [stackOrder]);

  useEffect(() => {
    isFolderOpenRef.current = isFolderOpen;
  }, [isFolderOpen]);

  const stopShuffleTimer = useCallback(() => {
    clearInterval(shuffleTimerRef.current);
    clearTimeout(initialSwapTimerRef.current);
    shuffleTimerRef.current = null;
    initialSwapTimerRef.current = null;
  }, []);

  const prefersReducedMotion = () =>
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const shuffleNext = useCallback(() => {
    if (isShufflingRef.current || !isFolderOpenRef.current) return;

    if (prefersReducedMotion()) {
      setStackOrder((prev) => {
        const next = [prev[1], prev[2], prev[0]];
        stackOrderRef.current = next;
        return next;
      });
      return;
    }

    isShufflingRef.current = true;
    const topIdx = stackOrderRef.current[0];
    setShufflingCardIdx(topIdx);

    stepTimerRef.current = setTimeout(() => {
      setShufflingCardIdx(null);
      setStackOrder((prev) => {
        const next = [prev[1], prev[2], prev[0]];
        stackOrderRef.current = next;
        return next;
      });
      resetTimerRef.current = setTimeout(() => {
        isShufflingRef.current = false;
      }, 280);
    }, 240);
  }, []);

  const startShuffleTimer = useCallback(() => {
    clearInterval(shuffleTimerRef.current);
    if (prefersReducedMotion() || !isFolderOpenRef.current || isHoveredRef.current) return;

    shuffleTimerRef.current = setInterval(() => {
      if (isFolderOpenRef.current && !isHoveredRef.current) {
        shuffleNext();
      }
    }, 2600);
  }, [shuffleNext]);

  const shuffleTo = useCallback((targetIndex) => {
    const order = stackOrderRef.current;
    if (isShufflingRef.current || order[0] === targetIndex) return;

    if (order[1] === targetIndex) {
      shuffleNext();
    } else if (order[2] === targetIndex) {
      if (prefersReducedMotion()) {
        const next = [targetIndex, order[0], order[1]];
        stackOrderRef.current = next;
        setStackOrder(next);
      } else {
        shuffleNext();
        clearTimeout(secondShuffleTimerRef.current);
        secondShuffleTimerRef.current = setTimeout(() => {
          shuffleNext();
        }, 560);
      }
    }
  }, [shuffleNext]);

  const setFolderOpenState = useCallback((open) => {
    isFolderOpenRef.current = open;
    setIsFolderOpen(open);
    stopShuffleTimer();

    if (open) {
      initialSwapTimerRef.current = setTimeout(() => {
        if (isFolderOpenRef.current && !isHoveredRef.current) {
          shuffleNext();
          startShuffleTimer();
        }
      }, 2500);
    }
  }, [shuffleNext, startShuffleTimer, stopShuffleTimer]);

  const handleTabClick = (e, targetIndex) => {
    e.preventDefault();
    e.stopPropagation();
    const wasClosed = !isFolderOpenRef.current;
    if (wasClosed) {
      isFolderOpenRef.current = true;
      setIsFolderOpen(true);
    }
    stopShuffleTimer();
    shuffleTo(targetIndex);
    startShuffleTimer();
  };

  const handleCardClick = (e, cardIndex) => {
    if (!isFolderOpenRef.current) {
      // Allow bubbling to label to open the folder
      return;
    }
    e.stopPropagation();
    e.preventDefault();
    if (cardIndex !== stackOrderRef.current[0]) {
      shuffleTo(cardIndex);
      stopShuffleTimer();
      startShuffleTimer();
    }
  };

  useEffect(() => {
    return () => {
      stopShuffleTimer();
      clearTimeout(stepTimerRef.current);
      clearTimeout(resetTimerRef.current);
      clearTimeout(secondShuffleTimerRef.current);
    };
  }, [stopShuffleTimer]);

  const getCardClassName = (idx) => {
    const classes = ['code-stack-card'];
    if (idx === stackOrder[0]) classes.push('is-top');
    else if (idx === stackOrder[1]) classes.push('is-middle');
    else if (idx === stackOrder[2]) classes.push('is-back');
    if (shufflingCardIdx === idx) classes.push('is-shuffling-out');
    return classes.join(' ');
  };

  const activeTab = stackOrder[0];

  const handleCtaClick = (ctaType, text) => {
    trackEvent('cta_click', {
      cta_type: ctaType,
      cta_text: text,
      section: 'hero'
    });
  };

  return (
    <section className="hero-section" id="hero" data-theme="obsidian">
      {/* Glowing Background Ambient Orbs */}
      <div className="hero-ambient-orb hero-orb-indigo" aria-hidden="true"></div>
      <div className="hero-ambient-orb hero-orb-cyan" aria-hidden="true"></div>

      {/* Ambient Circuit Grid Backdrop */}
      <div className="hero-tech-backdrop" aria-hidden="true">
        <div className="hero-grid-matrix"></div>
        <div className="hero-atmospheric-glow"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-grid">
          {/* Left Column: High-Impact Copy & CTAs */}
          <div className="hero-content">
            {/* Live Availability Tag */}
            <div className="hero-tag">
              <span className="pulsing-dot" aria-hidden="true"></span>
              <span className="hero-tag-text">Central India&apos;s Practical IT Academy • HQ: M.P. Nagar, Bhopal</span>
            </div>

            {/* Approved Exact Headline with Elevated Visual Hierarchy */}
            <h1 className="hero-title">
              <span className="hero-title-lead">Confused About Your IT Career?</span>
              <span className="hero-title-highlight">
                Start With The Right Course.<span className="title-laser-glow" aria-hidden="true"></span>
              </span>
            </h1>

            {/* Approved Supporting Copy with Course & Bhopal Context */}
            <p className="hero-subtitle">
              Explore <span className="sub-pill">Full Stack</span>, <span className="sub-pill">Data Analytics</span>, <span className="sub-pill">AI/ML</span>, <span className="sub-pill">Cybersecurity</span> and other career-focused learning options across Central India.
            </p>

            {/* Primary & Secondary Conversion CTAs */}
            <div className="hero-cta-group">
              <Link
                href="#counselling-form"
                className="btn btn-primary btn-lg hero-main-btn"
                onClick={() => handleCtaClick('hero_book_counselling', 'Book Free Career Counselling Visit')}
              >
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                  <line x1="16" y1="2" x2="16" y2="6"></line>
                  <line x1="8" y1="2" x2="8" y2="6"></line>
                  <line x1="3" y1="10" x2="21" y2="10"></line>
                </svg>
                <span>Book Free Career Counselling Visit</span>
                <span className="btn-shimmer" aria-hidden="true"></span>
              </Link>

              <a
                href="https://maps.google.com/?q=Plot+No.80,+Aakriti+Complex,+Zone-2,+M.P.+Nagar,+Bhopal"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary-light btn-lg hero-dir-btn"
                onClick={() => handleCtaClick('hero_get_directions', 'Get Directions')}
              >
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                </svg>
                <span>Get Directions</span>
              </a>
            </div>

            {/* Reassurance Trust Badges */}
            <div className="hero-trust-bar">
              <div className="trust-item">
                <svg className="trust-check" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>1-on-1 Personalized Session</span>
              </div>
              <div className="trust-item">
                <svg className="trust-check" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Zero Course Selling Pressure</span>
              </div>
              <div className="trust-item">
                <svg className="trust-check" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Practical Tech Roadmap</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D Developer Folder & Code Showcase */}
          <div className="hero-visual" aria-label="Interactive Code Showcase">
            {/* Interactive Stack Tabs Nav */}
            <div className="code-stack-switcher" role="tablist" aria-label="Interactive Code Files">
              <button
                type="button"
                className={`stack-tab ${activeTab === 0 ? 'is-active' : ''}`}
                onClick={(e) => handleTabClick(e, 0)}
                role="tab"
                id="tab-code-0"
                data-index="0"
                aria-selected={activeTab === 0}
              >
                <span className="tab-code-tag tag-js">JS</span> roadmap.js
              </button>
              <button
                type="button"
                className={`stack-tab ${activeTab === 1 ? 'is-active' : ''}`}
                onClick={(e) => handleTabClick(e, 1)}
                role="tab"
                id="tab-code-1"
                data-index="1"
                aria-selected={activeTab === 1}
              >
                <span className="tab-code-tag tag-py">PY</span> ai_model.py
              </button>
              <button
                type="button"
                className={`stack-tab ${activeTab === 2 ? 'is-active' : ''}`}
                onClick={(e) => handleTabClick(e, 2)}
                role="tab"
                id="tab-code-2"
                data-index="2"
                aria-selected={activeTab === 2}
              >
                <span className="tab-code-tag tag-sql">SQL</span> insights.sql
              </button>
              <span className="stack-status-chip" title="Interactive live projects">
                <span className="chip-pulse"></span> <span className="chip-text">Interactive Code</span>
              </span>
            </div>

            {/* 3D Folder Card Component */}
            <label
              className="folder-card"
              id="heroFolderCard"
              htmlFor="heroFolderToggle"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setFolderOpenState(!isFolderOpenRef.current);
                }
              }}
            >
              <input
                type="checkbox"
                className="folder-toggle"
                id="heroFolderToggle"
                aria-label="Toggle Curriculum Folder"
                checked={isFolderOpen}
                onChange={(e) => setFolderOpenState(e.target.checked)}
              />

              {/* Hint Badge */}
              <div className="hint-wrapper" aria-hidden="true">
                <span className="hint-text">Click to open</span>
                <svg className="hint-arrow" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M 35 5 C 35 5, 15 5, 10 25 M 10 25 L 3 18 M 10 25 L 18 22" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"></path>
                </svg>
              </div>

              <div className="folder-container" id="heroFolderContainer">
                {/* Folder Back Flap */}
                <div className="folder-back-wrap" aria-hidden="true">
                  <svg className="folder-back" viewBox="0 0 500 400" preserveAspectRatio="none" fill="none">
                    <defs>
                      <linearGradient id="folderBackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0E1E38" />
                        <stop offset="50%" stopColor="#081426" />
                        <stop offset="100%" stopColor="#040914" />
                      </linearGradient>
                      <linearGradient id="folderBackBorderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(56, 189, 248, 0.45)" />
                        <stop offset="50%" stopColor="rgba(255, 122, 0, 0.35)" />
                        <stop offset="100%" stopColor="rgba(56, 189, 248, 0.25)" />
                      </linearGradient>
                    </defs>
                    <path d="M0 40C0 17.9086 17.9086 0 40 0H165.24C177.21 0 188.415 5.4051 195.74 14.673L224.26 50.654C231.585 59.9219 242.79 65.327 254.76 65.327H460C482.091 65.327 500 83.2356 500 105.327V360C500 382.091 482.091 400 460 400H40C17.9086 400 0 382.091 0 360V40Z" fill="url(#folderBackGrad)" stroke="url(#folderBackBorderGrad)" strokeWidth="2" />
                  </svg>
                </div>

                {/* Terminal CLI Search Bar */}
                <div
                  className="folder-search"
                  id="folderSearch"
                  onClick={(e) => {
                    if (isFolderOpenRef.current) {
                      e.stopPropagation();
                      e.preventDefault();
                    }
                  }}
                >
                  <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="11" cy="11" r="8"></circle>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                  </svg>
                  <div className="search-cli-path">
                    <span className="cli-user">miracle-it@central-india</span>:<span className="cli-dir">~/curriculum</span>$ <span className="cli-cmd">cat active_stack</span><span className="cli-blink">_</span>
                  </div>
                </div>

                {/* 3 Stacked Tech Developer Cards */}
                <div
                  className="code-cards-stack"
                  id="codeCardsStack"
                  onMouseEnter={() => {
                    isHoveredRef.current = true;
                    if (isFolderOpenRef.current) stopShuffleTimer();
                  }}
                  onMouseLeave={() => {
                    isHoveredRef.current = false;
                    if (isFolderOpenRef.current) startShuffleTimer();
                  }}
                  onTouchStart={() => {
                    isHoveredRef.current = true;
                    if (isFolderOpenRef.current) stopShuffleTimer();
                  }}
                  onTouchEnd={() => {
                    isHoveredRef.current = false;
                    if (isFolderOpenRef.current) startShuffleTimer();
                  }}
                >
                  {/* Card 1: roadmap.js */}
                  <article
                    className={getCardClassName(0)}
                    role="tabpanel"
                    aria-hidden={activeTab !== 0}
                    onClick={(e) => handleCardClick(e, 0)}
                  >
                    <div className="shine" aria-hidden="true"></div>
                    <div className="terminal-header">
                      <div className="terminal-dots">
                        <span className="dot dot-red"></span>
                        <span className="dot dot-yellow"></span>
                        <span className="dot dot-green"></span>
                      </div>
                      <div className="card-file-label">
                        <span className="term-file-badge">JS</span> <strong>roadmap.js</strong>
                        <span className="card-lang-tag tag-fullstack">Full Stack</span>
                      </div>
                    </div>
                    <div className="terminal-body code-font">
                      <div className="terminal-cli-bar" aria-hidden="true">
                        <span className="cli-prompt">miracle-it@bhopal:~$</span>
                        <span className="cli-typing">npm run career:assess --target="fullstack"</span>
                        <span className="cli-cursor">_</span>
                      </div>
                      <pre className="code-snippet"><code><span className="c-comment">// Miracle IT 1-on-1 Engineering Roadmap</span>{'\n'}<span className="c-keyword">import</span> {'{ assessBackground }'} <span className="c-keyword">from</span> <span className="c-string">'@miracle-it/academy'</span>;{'\n\n'}<span className="c-keyword">const</span> student = <span className="c-keyword">await</span> assessBackground({'{'}{'\n'}  city: <span className="c-string">'Bhopal (M.P. Nagar)'</span>,{'\n'}  background: <span className="c-string">'BCA / B.Tech / Non-IT'</span>,{'\n'}  handsOnGoal: <span className="c-number">0.70</span> <span className="c-comment">// 70% Lab Coding</span>{'\n'}{'}'});{'\n\n'}<span className="c-comment">// Zero slide lectures. Pure practical output.</span>{'\n'}<span className="c-keyword">const</span> roadmap = student.chooseTrack({'{'}{'\n'}  track: <span className="c-string">'Full-Stack Web Engineering'</span>,{'\n'}  stack: [<span className="c-string">'React'</span>, <span className="c-string">'Node.js'</span>, <span className="c-string">'PostgreSQL'</span>, <span className="c-string">'Docker'</span>]{'\n'}{'}'});{'\n\n'}<span className="c-keyword">await</span> roadmap.buildProductionCapstones();{'\n'}<span className="c-fn">console</span>.log(<span className="c-string">'100% Practical Portfolio Live on GitHub!'</span>);</code></pre>
                    </div>
                    <div className="terminal-footer code-font">
                      <div className="term-status-badge">
                        <span className="status-pulse"></span>
                        <span>LIVE COMPILER: 0 ERRORS</span>
                      </div>
                      <div className="term-branch-badge">
                        <span>git:(main) ✓ Central India Labs</span>
                      </div>
                    </div>
                  </article>

                  {/* Card 2: ai_model.py */}
                  <article
                    className={getCardClassName(1)}
                    role="tabpanel"
                    aria-hidden={activeTab !== 1}
                    onClick={(e) => handleCardClick(e, 1)}
                  >
                    <div className="shine" aria-hidden="true"></div>
                    <div className="terminal-header">
                      <div className="terminal-dots">
                        <span className="dot dot-red"></span>
                        <span className="dot dot-yellow"></span>
                        <span className="dot dot-green"></span>
                      </div>
                      <div className="card-file-label">
                        <span className="term-file-badge">PY</span> <strong>ai_model.py</strong>
                        <span className="card-lang-tag tag-ai">AI &amp; ML</span>
                      </div>
                    </div>
                    <div className="terminal-body code-font">
                      <div className="terminal-cli-bar" aria-hidden="true">
                        <span className="cli-prompt">miracle-it@bhopal:~$</span>
                        <span className="cli-typing">python train_model.py --dataset="bhopal_ai"</span>
                        <span className="cli-cursor">_</span>
                      </div>
                      <pre className="code-snippet"><code><span className="c-comment"># Miracle IT AI &amp; Machine Learning Track</span>{'\n'}<span className="c-keyword">import</span> torch{'\n'}<span className="c-keyword">from</span> miracle_lab <span className="c-keyword">import</span> ModelTrainer, BhopalDataset{'\n\n'}model = ModelTrainer(architecture=<span className="c-string">"Transformer"</span>){'\n'}dataset = BhopalDataset.load(domain=<span className="c-string">"Enterprise Predictive Analytics"</span>){'\n\n'}<span className="c-comment"># Train on real-world datasets in academy lab</span>{'\n'}metrics = model.train(epochs=<span className="c-number">50</span>, learning_rate=<span className="c-number">0.001</span>){'\n\n'}<span className="c-keyword">if</span> metrics.accuracy &gt; <span className="c-number">0.96</span>:{'\n'}    model.deploy_to_cloud(endpoint=<span className="c-string">"https://api.miracleit.dev/ai"</span>){'\n'}    <span className="c-fn">print</span>(<span className="c-string">"✓ Production Model Deployed with Live API"</span>)</code></pre>
                    </div>
                    <div className="terminal-footer code-font">
                      <div className="term-status-badge">
                        <span className="status-pulse"></span>
                        <span>ACCURACY: 96.4% • LIVE API</span>
                      </div>
                      <div className="term-branch-badge">
                        <span>git:(main) ✓ Central India Labs</span>
                      </div>
                    </div>
                  </article>

                  {/* Card 3: insights.sql */}
                  <article
                    className={getCardClassName(2)}
                    role="tabpanel"
                    aria-hidden={activeTab !== 2}
                    onClick={(e) => handleCardClick(e, 2)}
                  >
                    <div className="shine" aria-hidden="true"></div>
                    <div className="terminal-header">
                      <div className="terminal-dots">
                        <span className="dot dot-red"></span>
                        <span className="dot dot-yellow"></span>
                        <span className="dot dot-green"></span>
                      </div>
                      <div className="card-file-label">
                        <span className="term-file-badge">SQL</span> <strong>insights.sql</strong>
                        <span className="card-lang-tag tag-data">Data &amp; SQL</span>
                      </div>
                    </div>
                    <div className="terminal-body code-font">
                      <div className="terminal-cli-bar" aria-hidden="true">
                        <span className="cli-prompt">miracle-it@bhopal:~$</span>
                        <span className="cli-typing">psql -d miracle_academy -f student_growth.sql</span>
                        <span className="cli-cursor">_</span>
                      </div>
                      <pre className="code-snippet"><code><span className="c-comment">-- Miracle IT Data Analytics &amp; SQL Engineering</span>{'\n'}<span className="c-keyword">WITH</span> student_growth <span className="c-keyword">AS</span> ({'\n'}  <span className="c-keyword">SELECT</span>{'\n'}    student_id,{'\n'}    track_name,{'\n'}    github_commits,{'\n'}    <span className="c-fn">AVG</span>(lab_score) <span className="c-keyword">OVER</span> (<span className="c-keyword">PARTITION BY</span> track_name) <span className="c-keyword">AS</span> avg_lab_rating{'\n'}  <span className="c-keyword">FROM</span> miracle_academy_cohort_2026{'\n'}  <span className="c-keyword">WHERE</span> center_location = <span className="c-string">'M.P. Nagar, Bhopal'</span>{'\n'}){'\n'}<span className="c-keyword">SELECT</span> track_name, <span className="c-fn">COUNT</span>(*) <span className="c-keyword">AS</span> job_ready_students{'\n'}<span className="c-keyword">FROM</span> student_growth{'\n'}<span className="c-keyword">GROUP BY</span> track_name;</code></pre>
                    </div>
                    <div className="terminal-footer code-font">
                      <div className="term-status-badge">
                        <span className="status-pulse"></span>
                        <span>QUERY EXEC: 12ms • 142 ROWS</span>
                      </div>
                      <div className="term-branch-badge">
                        <span>git:(main) ✓ Central India Labs</span>
                      </div>
                    </div>
                  </article>
                </div>

                {/* Folder Front Flap */}
                <div className="folder-front-wrapper" aria-hidden="true">
                  <svg className="folder-front" viewBox="0 0 500 320" preserveAspectRatio="none" fill="none">
                    <defs>
                      <linearGradient id="folderFrontGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(15, 37, 68, 0.94)" />
                        <stop offset="50%" stopColor="rgba(10, 26, 49, 0.90)" />
                        <stop offset="100%" stopColor="rgba(5, 15, 30, 0.96)" />
                      </linearGradient>
                      <linearGradient id="folderFrontBorderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="rgba(56, 189, 248, 0.7)" />
                        <stop offset="50%" stopColor="rgba(255, 122, 0, 0.55)" />
                        <stop offset="100%" stopColor="rgba(56, 189, 248, 0.45)" />
                      </linearGradient>
                    </defs>
                    <path d="M0 40C0 17.9086 17.9086 0 40 0H460C482.091 0 500 17.9086 500 40V280C500 302.091 482.091 320 460 320H40C17.9086 320 0 302.091 0 280V40Z" fill="url(#folderFrontGrad)" stroke="url(#folderFrontBorderGrad)" strokeWidth="2.5" />
                  </svg>
                  <div className="folder-front-grid"></div>
                  <div className="folder-front-brand">
                    <span className="folder-tab-notch"></span>
                    <span className="folder-brand-text">MIRACLE IT • SYLLABUS</span>
                  </div>
                  <div className="counter" title="3 Practical Learning Tracks">
                    <div className="status-dot"></div>
                    <span className="counter-label">TRACKS</span>
                    <span className="counter-number">03</span>
                  </div>
                </div>
              </div>
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
