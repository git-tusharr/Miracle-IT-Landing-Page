'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import { SITE_CONFIG, getWhatsAppUrl } from '@/config/siteConfig';
import { trackEvent } from '@/utils/analytics';

const COURSE_ROUTES = [
  '/full-stack-course-bhopal/',
  '/data-analytics-course-bhopal/',
  '/ai-ml-course-bhopal/',
  '/cybersecurity-course-bhopal/',
  '/cloud-devops-course-bhopal/'
];

function normalizePath(p) {
  if (!p) return '/';
  return p.endsWith('/') ? p : `${p}/`;
}

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const hasCounsellingForm = pathname !== '/visit-bhopal' && pathname !== '/visit-bhopal/';
  const counsellingHref = hasCounsellingForm ? '#counselling-form' : '/#counselling-form';
  const coursesHref = pathname === '/' ? '#courses' : '/#courses';
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);
  const dropdownRef = useRef(null);
  const prefetchedRef = useRef(false);
  const navTimerRef = useRef(null);

  const prefetchCourses = useCallback(() => {
    if (prefetchedRef.current) return;
    prefetchedRef.current = true;
    COURSE_ROUTES.forEach((route) => {
      try {
        router.prefetch(route);
      } catch {
        // Ignore prefetch failures in unsupported environments
      }
    });
    try {
      router.prefetch('/');
    } catch {
      // Ignore
    }
  }, [router]);

  // Clear top loading bar whenever navigation finishes
  useEffect(() => {
    setIsNavigating(false);
    if (navTimerRef.current) {
      clearTimeout(navTimerRef.current);
      navTimerRef.current = null;
    }
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
    };
  }, []);

  const handleRouteNavigate = useCallback((targetHref) => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
    if (!targetHref || targetHref.startsWith('#')) return;
    const targetPath = normalizePath(targetHref.split('#')[0] || '/');
    const currentPath = normalizePath(pathname);
    if (targetPath !== currentPath) {
      setIsNavigating(true);
      if (navTimerRef.current) clearTimeout(navTimerRef.current);
      // Safety fallback in case navigation is aborted
      navTimerRef.current = setTimeout(() => setIsNavigating(false), 12000);
    }
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
        setIsDropdownOpen(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeMenu = () => {
    setIsMobileMenuOpen(false);
    setIsDropdownOpen(false);
  };

  const handleCtaClick = (ctaType, text) => {
    trackEvent('cta_click', {
      cta_type: ctaType,
      cta_text: text,
      section: 'header'
    });
  };

  return (
    <div data-component="header">
      {isNavigating && (
        <div
          role="progressbar"
          aria-label="Loading page"
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            zIndex: 99999,
            background: 'rgba(255, 122, 0, 0.16)',
            overflow: 'hidden',
            pointerEvents: 'none'
          }}
        >
          <div
            style={{
              width: '45%',
              height: '100%',
              background: 'linear-gradient(90deg, #ff7a00 0%, #ffb066 50%, #0284c7 100%)',
              borderRadius: '999px',
              boxShadow: '0 0 12px rgba(255, 122, 0, 0.7)',
              animation: 'miracleNavProgress 1.1s cubic-bezier(0.4, 0, 0.2, 1) infinite'
            }}
          />
          <style>{`@keyframes miracleNavProgress { 0% { transform: translateX(-110%); } 100% { transform: translateX(330%); } }`}</style>
        </div>
      )}
      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`} id="siteHeader">
        <div className="container header-container">
          {/* BRAND */}
          <Link
            href="/"
            className="brand-logo"
            aria-label="Miracle IT Career Academy Homepage"
            onClick={closeMenu}
          >
            <img
              src="/assets/images/miracle-it-logo-header.png"
              alt="Miracle IT Career Academy - Powered By Miracle Infoserv"
              className="header-brand-logo-img"
              width={141}
              height={58}
            />
          </Link>

          {/* DESKTOP / TABLET NAVIGATION */}
          <nav
            className={`header-nav ${isMobileMenuOpen ? 'is-open' : ''}`}
            id="navMenu"
            aria-label="Main Navigation"
          >
            <ul className="nav-list">
              {/* Courses Dropdown Item */}
              <li
                ref={dropdownRef}
                className={`nav-item-dropdown ${isDropdownOpen ? 'is-open is-mobile-expanded' : ''}`}
                id="coursesDropdownItem"
                onMouseEnter={prefetchCourses}
              >
                <button
                  type="button"
                  className="nav-link nav-link-dropdown"
                  id="coursesDropdownToggle"
                  aria-expanded={isDropdownOpen}
                  aria-haspopup="true"
                  onFocus={prefetchCourses}
                  onClick={(e) => {
                    e.preventDefault();
                    prefetchCourses();
                    setIsDropdownOpen(!isDropdownOpen);
                  }}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', font: 'inherit', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span>Courses</span>
                  <svg
                    className="dropdown-chevron"
                    viewBox="0 0 24 24"
                    width="13"
                    height="13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    style={{ transform: isDropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {/* Dropdown Mega Menu */}
                <div
                  className="nav-dropdown-menu"
                  id="coursesDropdownMenu"
                  role="menu"
                  aria-label="Course Programs"
                  style={{ display: isDropdownOpen ? 'block' : undefined }}
                >
                  <div className="dropdown-menu-header">
                    <span className="dropdown-menu-tag">
                      <span className="dropdown-tag-pulse" aria-hidden="true"></span> Career Programs
                    </span>
                    <span className="dropdown-menu-hint">
                      <svg
                        viewBox="0 0 24 24"
                        width="13"
                        height="13"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                      In-Person Labs &bull; Bhopal
                    </span>
                  </div>

                  <div className="dropdown-courses-grid">
                    {/* Course 1: Full Stack Web Development */}
                    <Link
                      href="/full-stack-course-bhopal/"
                      prefetch={true}
                      className="dropdown-course-card card-fullstack"
                      role="menuitem"
                      onMouseEnter={() => router.prefetch('/full-stack-course-bhopal/')}
                      onClick={() => handleRouteNavigate('/full-stack-course-bhopal/')}
                    >
                      <div className="dropdown-course-icon-wrap icon-fullstack">
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polyline points="16 18 22 12 16 6" />
                          <polyline points="8 6 2 12 8 18" />
                        </svg>
                      </div>
                      <div className="dropdown-course-meta">
                        <span className="dropdown-course-title">Full Stack Web Dev</span>
                        <div className="dropdown-course-sub">
                          <span className="dropdown-duration-badge">4&ndash;6 Mo</span>
                          <span className="dropdown-course-desc">React, Node.js &amp; Cloud</span>
                        </div>
                      </div>
                      <svg
                        className="dropdown-card-arrow"
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </Link>

                    {/* Course 2: Data Analytics & Data Science */}
                    <Link
                      href="/data-analytics-course-bhopal/"
                      prefetch={true}
                      className="dropdown-course-card card-data"
                      role="menuitem"
                      onMouseEnter={() => router.prefetch('/data-analytics-course-bhopal/')}
                      onClick={() => handleRouteNavigate('/data-analytics-course-bhopal/')}
                    >
                      <div className="dropdown-course-icon-wrap icon-data">
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <line x1="18" y1="20" x2="18" y2="10" />
                          <line x1="12" y1="20" x2="12" y2="4" />
                          <line x1="6" y1="20" x2="6" y2="14" />
                        </svg>
                      </div>
                      <div className="dropdown-course-meta">
                        <span className="dropdown-course-title">Data Analytics &amp; AI</span>
                        <div className="dropdown-course-sub">
                          <span className="dropdown-duration-badge">3&ndash;5 Mo</span>
                          <span className="dropdown-course-desc">Power BI, SQL &amp; Python</span>
                        </div>
                      </div>
                      <svg
                        className="dropdown-card-arrow"
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </Link>

                    {/* Course 3: AI & Machine Learning */}
                    <Link
                      href="/ai-ml-course-bhopal/"
                      prefetch={true}
                      className="dropdown-course-card card-aiml"
                      role="menuitem"
                      onMouseEnter={() => router.prefetch('/ai-ml-course-bhopal/')}
                      onClick={() => handleRouteNavigate('/ai-ml-course-bhopal/')}
                    >
                      <div className="dropdown-course-icon-wrap icon-aiml">
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <circle cx="12" cy="12" r="3" />
                          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                        </svg>
                      </div>
                      <div className="dropdown-course-meta">
                        <span className="dropdown-course-title">AI &amp; Machine Learning</span>
                        <div className="dropdown-course-sub">
                          <span className="dropdown-duration-badge">4&ndash;6 Mo</span>
                          <span className="dropdown-course-desc">PyTorch, GenAI &amp; LLMs</span>
                        </div>
                      </div>
                      <svg
                        className="dropdown-card-arrow"
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </Link>

                    {/* Course 4: Cyber Security & Ethical Hacking */}
                    <Link
                      href="/cybersecurity-course-bhopal/"
                      prefetch={true}
                      className="dropdown-course-card card-cyber"
                      role="menuitem"
                      onMouseEnter={() => router.prefetch('/cybersecurity-course-bhopal/')}
                      onClick={() => handleRouteNavigate('/cybersecurity-course-bhopal/')}
                    >
                      <div className="dropdown-course-icon-wrap icon-cyber">
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                      </div>
                      <div className="dropdown-course-meta">
                        <span className="dropdown-course-title">Cyber Security</span>
                        <div className="dropdown-course-sub">
                          <span className="dropdown-duration-badge">4&ndash;5 Mo</span>
                          <span className="dropdown-course-desc">Kali Linux, SOC Defense</span>
                        </div>
                      </div>
                      <svg
                        className="dropdown-card-arrow"
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </Link>

                    {/* Course 5: Cloud Computing & DevOps */}
                    <Link
                      href="/cloud-devops-course-bhopal/"
                      prefetch={true}
                      className="dropdown-course-card card-cloud"
                      role="menuitem"
                      onMouseEnter={() => router.prefetch('/cloud-devops-course-bhopal/')}
                      onClick={() => handleRouteNavigate('/cloud-devops-course-bhopal/')}
                    >
                      <div className="dropdown-course-icon-wrap icon-cloud">
                        <svg
                          viewBox="0 0 24 24"
                          width="18"
                          height="18"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z" />
                        </svg>
                      </div>
                      <div className="dropdown-course-meta">
                        <span className="dropdown-course-title">Cloud &amp; DevOps</span>
                        <div className="dropdown-course-sub">
                          <span className="dropdown-duration-badge">4&ndash;5 Mo</span>
                          <span className="dropdown-course-desc">AWS, Docker &amp; Kubernetes</span>
                        </div>
                      </div>
                      <svg
                        className="dropdown-card-arrow"
                        viewBox="0 0 24 24"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="9 18 15 12 9 6" />
                      </svg>
                    </Link>
                  </div>

                  {/* Dropdown Footer */}
                  <div className="dropdown-menu-footer">
                    <div className="dropdown-counsel-hint">
                      <span>Confused which track?</span>
                      {counsellingHref.startsWith('#') ? (
                        <a href={counsellingHref} className="dropdown-counsel-link" onClick={closeMenu}>
                          Free 1-on-1 Counselling &rarr;
                        </a>
                      ) : (
                        <Link
                          href={counsellingHref}
                          prefetch={true}
                          className="dropdown-counsel-link"
                          onClick={() => handleRouteNavigate(counsellingHref)}
                        >
                          Free 1-on-1 Counselling &rarr;
                        </Link>
                      )}
                    </div>
                    {coursesHref.startsWith('#') ? (
                      <a href={coursesHref} className="dropdown-all-link" onClick={closeMenu}>
                        <span>View All 8+ Programs</span>
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </a>
                    ) : (
                      <Link
                        href={coursesHref}
                        prefetch={true}
                        className="dropdown-all-link"
                        onClick={() => handleRouteNavigate(coursesHref)}
                      >
                        <span>View All 8+ Programs</span>
                        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="9 18 15 12 9 6" />
                        </svg>
                      </Link>
                    )}
                  </div>
                </div>
              </li>

              <li>
                <Link href="/#why-miracle-it" className="nav-link" onClick={closeMenu}>
                  Why Miracle IT
                </Link>
              </li>

              <li>
                <Link href="/#proof" className="nav-link" onClick={closeMenu}>
                  Reviews/Proof
                </Link>
              </li>

              <li>
                <Link href="/#location" className="nav-link" onClick={closeMenu}>
                  Location
                </Link>
              </li>
            </ul>

            {/* MOBILE MENU ACTIONS */}
            <div className="mobile-nav-actions">
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="btn btn-secondary btn-full"
                onClick={() => handleCtaClick('header_call_mobile', 'Call Phone')}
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
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67 A2 2 0 0 1 4.11 2h3 a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11 L8.09 9.91 a16 16 0 0 0 6 6 l1.27-1.27 a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-full"
                onClick={() => handleCtaClick('header_whatsapp_mobile', 'WhatsApp')}
              >
                <svg className="btn-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 10.23c-.25-.13-1.47-.72-1.7-.81-.23-.09-.39-.14-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.71 4.3 3.8.6.26 1.07.41 1.44.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.22-.17-.47-.3" />
                </svg>
                <span>WhatsApp</span>
              </a>

              <Link
                href={counsellingHref}
                className="btn btn-primary btn-full btn-magnetic"
                onClick={() => {
                  handleCtaClick('header_book_mobile', 'Book Free Counselling Visit');
                  closeMenu();
                }}
              >
                Book Free Counselling Visit
              </Link>
            </div>
          </nav>

          {/* DESKTOP HEADER ACTIONS: Call/WhatsApp | Book Visit */}
          <div className="header-actions">
            <div className="header-call-whatsapp" aria-label="Contact Options">
              <a
                href={`tel:${SITE_CONFIG.phone}`}
                className="header-contact-pill call-pill"
                title="Call Academy"
                onClick={() => handleCtaClick('header_phone_desktop', 'Call')}
              >
                <svg
                  className="contact-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67 A2 2 0 0 1 4.11 2h3 a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11 L8.09 9.91 a16 16 0 0 0 6 6 l1.27-1.27 a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 A2 2 0 0 1 22 16.92z" />
                </svg>
                <span className="contact-text">Call</span>
              </a>

              <span className="contact-sep" aria-hidden="true">/</span>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="header-contact-pill whatsapp-pill"
                title="Chat on WhatsApp"
                onClick={() => handleCtaClick('header_whatsapp_desktop', 'WhatsApp')}
              >
                <svg className="contact-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 10.23c-.25-.13-1.47-.72-1.7-.81-.23-.09-.39-.14-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.71 4.3 3.8.6.26 1.07.41 1.44.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.22-.17-.47-.3" />
                </svg>
                <span className="contact-text">WhatsApp</span>
              </a>
            </div>

            {/* Main CTA: Book Visit */}
            <Link
              href={counsellingHref}
              className="btn btn-primary btn-sm header-book-btn btn-magnetic"
              onClick={() => handleCtaClick('header_book_counselling', 'Book Visit')}
            >
              <span>Book Visit</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                className="btn-icon"
                style={{ width: '14px', height: '14px' }}
                aria-hidden="true"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </Link>

            {/* Mobile Hamburger Button */}
            <button
              className={`nav-toggle ${isMobileMenuOpen ? 'is-active' : ''}`}
              id="navToggle"
              type="button"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="navMenu"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <span className="hamburger-bar"></span>
              <span className="hamburger-bar"></span>
              <span className="hamburger-bar"></span>
            </button>
          </div>
        </div>
      </header>
    </div>
  );
}
