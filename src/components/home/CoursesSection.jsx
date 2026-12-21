'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { COURSES } from '@/config/coursesData';
import { trackEvent } from '@/utils/analytics';

export default function CoursesSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const navItems = Array.from(section.querySelectorAll('.course-nav-item'));
    const cards = Array.from(section.querySelectorAll('.course-preview-card'));
    if (!navItems.length || !cards.length) return;

    let activeIndex = 0;
    let transitionTimer = null;
    let hoverDebounceTimer = null;

    const prefersReducedMotion = () =>
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const setActiveCourse = (newIndex) => {
      if (newIndex === activeIndex && cards[newIndex].classList.contains('is-active')) {
        return;
      }

      const prevIndex = activeIndex;
      const direction = newIndex > prevIndex ? 'forward' : 'backward';

      if (transitionTimer) {
        clearTimeout(transitionTimer);
        transitionTimer = null;
      }

      const prevNav = navItems[prevIndex];
      const nextNav = navItems[newIndex];
      const prevCard = cards[prevIndex];
      const nextCard = cards[newIndex];
      if (!nextNav || !nextCard) return;

      navItems.forEach((item, idx) => {
        const isCurrent = idx === newIndex;
        item.classList.toggle('is-active', isCurrent);
        item.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });

      if (window.innerWidth < 768 && prevNav !== nextNav) {
        nextNav.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
      }

      cards.forEach((c, idx) => {
        if (idx !== newIndex && idx !== prevIndex) {
          c.classList.remove('is-active', 'is-entering-left', 'is-entering-right', 'is-exiting-left', 'is-exiting-right');
          c.hidden = true;
        }
      });

      if (prefersReducedMotion()) {
        if (prevCard && prevCard !== nextCard) {
          prevCard.classList.remove('is-active', 'is-entering-left', 'is-entering-right', 'is-exiting-left', 'is-exiting-right');
          prevCard.hidden = true;
        }
        nextCard.classList.remove('is-entering-left', 'is-entering-right', 'is-exiting-left', 'is-exiting-right');
        nextCard.classList.add('is-active');
        nextCard.hidden = false;
        activeIndex = newIndex;
        return;
      }

      nextCard.hidden = false;
      nextCard.classList.remove('is-active', 'is-exiting-left', 'is-exiting-right');
      nextCard.classList.add(direction === 'forward' ? 'is-entering-right' : 'is-entering-left');

      // Force layout reflow before triggering CSS glide transition
      void nextCard.offsetWidth;

      if (prevCard && prevCard !== nextCard) {
        prevCard.classList.remove('is-active', 'is-entering-left', 'is-entering-right');
        prevCard.classList.add(direction === 'forward' ? 'is-exiting-left' : 'is-exiting-right');
      }

      requestAnimationFrame(() => {
        nextCard.classList.remove('is-entering-left', 'is-entering-right');
        nextCard.classList.add('is-active');
      });

      activeIndex = newIndex;

      transitionTimer = setTimeout(() => {
        if (prevCard && prevCard !== cards[activeIndex]) {
          prevCard.classList.remove('is-exiting-left', 'is-exiting-right', 'is-active');
          prevCard.hidden = true;
        }
        transitionTimer = null;
      }, 280);
    };

    const cleanups = [];
    navItems.forEach((item, index) => {
      const handleHover = () => {
        if (hoverDebounceTimer) clearTimeout(hoverDebounceTimer);
        hoverDebounceTimer = setTimeout(() => setActiveCourse(index), 35);
      };
      const handleClick = () => {
        if (hoverDebounceTimer) clearTimeout(hoverDebounceTimer);
        setActiveCourse(index);
      };
      const handleFocus = () => {
        if (hoverDebounceTimer) clearTimeout(hoverDebounceTimer);
        setActiveCourse(index);
      };
      const handleKeyDown = (e) => {
        let targetIndex = null;
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          targetIndex = (index + 1) % navItems.length;
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          targetIndex = (index - 1 + navItems.length) % navItems.length;
        }
        if (targetIndex !== null) {
          navItems[targetIndex].focus();
          setActiveCourse(targetIndex);
        }
      };

      item.addEventListener('mouseenter', handleHover);
      item.addEventListener('pointerenter', handleHover);
      item.addEventListener('click', handleClick);
      item.addEventListener('focus', handleFocus);
      item.addEventListener('keydown', handleKeyDown);

      cleanups.push(() => {
        item.removeEventListener('mouseenter', handleHover);
        item.removeEventListener('pointerenter', handleHover);
        item.removeEventListener('click', handleClick);
        item.removeEventListener('focus', handleFocus);
        item.removeEventListener('keydown', handleKeyDown);
      });
    });

    return () => {
      if (transitionTimer) clearTimeout(transitionTimer);
      if (hoverDebounceTimer) clearTimeout(hoverDebounceTimer);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const handleCtaClick = (ctaType, text) => {
    trackEvent('cta_click', {
      cta_type: ctaType,
      cta_text: text,
      section: 'courses'
    });
  };

  const handlePreselectCourse = (course) => {
    handleCtaClick(`book_course_${course.id}`, 'Book Free Counselling');
    let courseValue = 'Not Sure';
    if (course.id === 'fullstack') courseValue = 'Full Stack';
    else if (course.id === 'data-analytics') courseValue = 'Data Analytics / Data Science';
    else if (course.id === 'aiml') courseValue = 'AI / ML';
    else if (course.id === 'cybersecurity') courseValue = 'Cybersecurity';
    else if (course.id === 'cloud-devops') courseValue = 'Cloud / DevOps';
    else if (course.id === 'logic-bridge') courseValue = 'Other';

    const courseSelect = document.querySelector('#courseInterest');
    if (courseSelect) {
      const setter = Object.getOwnPropertyDescriptor(window.HTMLSelectElement.prototype, 'value')?.set;
      if (setter) setter.call(courseSelect, courseValue);
      else courseSelect.value = courseValue;
      courseSelect.dispatchEvent(new Event('change', { bubbles: true }));
    }
  };

  return (
    <section ref={sectionRef} className="section courses-section" id="courses" data-theme="midnight">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Career Alignment &amp; Tracks</span>
          <h2>Confused About Your IT Career? Start With The Right Course.</h2>
          <p className="text-lead">
            Explore Full Stack, Data Analytics, AI/ML, Cybersecurity and other career-focused learning options in Bhopal.
          </p>
        </div>

        {/* Editorial Two-Column Course Selector */}
        <div className="courses-selector-layout">
          {/* LEFT COLUMN: Vertical Course Index */}
          <nav className="course-nav-list" role="tablist" aria-label="Available Career Courses">
            {COURSES.map((course, idx) => (
              <button
                key={course.id}
                type="button"
                className={`course-nav-item ${idx === 0 ? 'is-active' : ''}`}
                role="tab"
                id={`course-tab-${idx}`}
                aria-selected={idx === 0}
                aria-controls={`course-panel-${idx}`}
              >
                <div className="course-nav-identity">
                  <span className="course-nav-number">{course.index}</span>
                  <div className="course-nav-meta">
                    <span className="course-nav-title">{course.title}</span>
                    <span className="course-nav-subtitle">{course.subtitle}</span>
                  </div>
                </div>
                <span className="course-nav-arrow" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </span>
              </button>
            ))}
          </nav>

          {/* RIGHT COLUMN: Dynamic Course Card Stage */}
          <div className="course-display-stage" id="courseDisplayStage" aria-live="polite">
            <div className="course-stage-track">
              {COURSES.map((course, idx) => (
                <article
                  key={course.id}
                  className={`course-preview-card ${idx === 0 ? 'is-active' : ''}`}
                  id={`course-panel-${idx}`}
                  role="tabpanel"
                  aria-labelledby={`course-tab-${idx}`}
                  hidden={idx !== 0}
                >
                  <div className="card-inner compact-card">
                    <div className="course-card-top">
                      <div className="course-badge-row">
                        <span className={`badge ${course.badgeClass}`}>{course.category}</span>
                        <span className="course-duration-hint">{course.duration}</span>
                        <span className="card-demand-tag">{course.demand}</span>
                      </div>
                      <h3 className="course-card-title">{course.title}</h3>
                    </div>

                    <p className="course-card-summary">
                      <strong>Who it is for:</strong> {course.summary}
                    </p>

                    {/* Relevant Technology & Tool Logos */}
                    <div className="course-tech-stack">
                      <span className="tech-stack-title">Core Technologies &amp; Tools:</span>
                      <div className="tech-logos-grid">
                        {course.technologies.map((tech) => (
                          <span key={tech.name} className="tech-logo-pill" title={tech.name}>
                            <img src={tech.icon} alt={tech.name} width="18" height="18" loading="lazy" />
                            <span className="tech-name">{tech.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Learning Areas */}
                    <div className="course-key-areas">
                      <span className="key-areas-title">Key Learning Areas:</span>
                      <div className="key-chips-grid">
                        {course.keyAreas.map((area) => (
                          <span key={area} className="key-chip">
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="course-card-footer">
                      <Link
                        href={course.url}
                        className="btn btn-primary btn-sm btn-explore-track"
                        onClick={() => handleCtaClick(`view_course_${course.id}`, `Explore ${course.title}`)}
                      >
                        <span>Explore Track</span>
                        <svg className="explore-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <line x1="5" y1="12" x2="19" y2="12"></line>
                          <polyline points="12 5 19 12 12 19"></polyline>
                        </svg>
                      </Link>
                      <Link
                        href="#counselling-form"
                        className="btn btn-secondary-light btn-sm btn-counselling-sub"
                        onClick={() => handlePreselectCourse(course)}
                      >
                        Book Free Counselling
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
