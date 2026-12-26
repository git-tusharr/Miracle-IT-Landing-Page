'use client';

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { SITE_CONFIG, getWhatsAppUrl } from '@/config/siteConfig';
import { trackEvent } from '@/utils/analytics';

export default function Footer() {
  const pathname = usePathname();
  const counsellingHref = pathname === '/visit-bhopal' || pathname === '/visit-bhopal/' ? '/#counselling-form' : '#counselling-form';
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const handleCtaClick = (ctaType, text) => {
    trackEvent('cta_click', {
      cta_type: ctaType,
      cta_text: text,
      section: 'footer'
    });
  };

  return (
    <>
      <footer className="site-footer" id="siteFooter">
        <div className="container footer-container">
          {/* Top Footer: Brand, Links, Tracks & Contact */}
          <div className="footer-top-grid">
            {/* Brand & Mission (Column 1) */}
            <div className="footer-col brand-col">
              <div className="footer-brand-content">
                <div className="footer-logo">
                  <Link href="/" className="footer-logo-link" aria-label="Miracle IT Career Academy Homepage">
                    <img
                      src="/assets/images/miracle-it-logo-square.png"
                      alt="Miracle IT Career Academy - Central India's No.1 IT Training Academy"
                      className="footer-brand-logo-img"
                      width={120}
                      height={104}
                      loading="lazy"
                    />
                  </Link>
                </div>
                <p className="footer-about">
                  A career-focused IT training academy in M.P. Nagar, Bhopal. Dedicated to practical coding, honest guidance, and building production-grade capabilities for aspiring tech professionals.
                </p>
                <div className="footer-location-brief">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="footer-icon" aria-hidden="true">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>{SITE_CONFIG.addressShort}</span>
                </div>
              </div>

              {/* Official Social Media Profiles */}
              <div className="footer-social-section">
                <span className="footer-social-heading">Follow &amp; Connect</span>
                <div className="footer-social-row" aria-label="Official Social Media Profiles">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn social-whatsapp"
                    aria-label="WhatsApp"
                    title="Chat on WhatsApp"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 10.23c-.25-.13-1.47-.72-1.7-.81-.23-.09-.39-.14-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.71 4.3 3.8.6.26 1.07.41 1.44.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.22-.17-.47-.3" />
                    </svg>
                  </a>
                  <a
                    href="https://www.facebook.com/miracleitcareeracademy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn social-facebook"
                    aria-label="Facebook"
                    title="Follow on Facebook"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.instagram.com/miracleitcareeracademy/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn social-instagram"
                    aria-label="Instagram"
                    title="Follow on Instagram"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>
                  <a
                    href="https://youtube.com/@miraclebhopal?si=g7GUZQXygGpWVFoy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn social-youtube"
                    aria-label="YouTube"
                    title="Follow on YouTube"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                    </svg>
                  </a>
                  <a
                    href="https://www.linkedin.com/company/miracle-it-career/posts/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-social-btn social-linkedin"
                    aria-label="LinkedIn"
                    title="Follow on LinkedIn"
                  >
                    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Navigation Links (Column 2) */}
            <div className="footer-col nav-col">
              <h4 className="footer-heading">Quick Links</h4>
              <ul className="footer-nav">
                <li><Link href="/#courses">Career Courses</Link></li>
                <li><Link href="/#why-miracle-it">Why Miracle IT</Link></li>
                <li><Link href="/#learning-experience">Lab &amp; Classroom</Link></li>
                <li><Link href="/#proof">Student Reviews</Link></li>
                <li><Link href="/#location">Campus Location</Link></li>
                <li><Link href="/#faq">FAQs</Link></li>
                <li className="footer-link-desktop-only"><Link href="/#hero">Back to Top</Link></li>
                <li className="footer-link-desktop-only"><Link href="/#accreditations">Accreditations</Link></li>
                <li className="footer-link-desktop-only"><Link href="/#who-can-join">Who Can Join</Link></li>
                <li className="footer-link-desktop-only"><Link href="/#counselling-process">5-Step Process</Link></li>
              </ul>
            </div>

            {/* Course Paths (Column 3) */}
            <div className="footer-col tracks-col">
              <h4 className="footer-heading">Learning Tracks</h4>
              <ul className="footer-nav">
                <li><Link href="/full-stack-course-bhopal/">Full Stack Web Dev</Link></li>
                <li><Link href="/data-analytics-course-bhopal/">Data Analytics &amp; AI</Link></li>
                <li><Link href="/ai-ml-course-bhopal/">AI &amp; Machine Learning</Link></li>
                <li><Link href="/cybersecurity-course-bhopal/">Cybersecurity</Link></li>
                <li><Link href="/cloud-devops-course-bhopal/">Cloud &amp; DevOps</Link></li>
                <li><Link href="/#courses" className="footer-all-courses-link">View All 8+ Tracks →</Link></li>
              </ul>
            </div>

            {/* Direct Contact (Column 4) */}
            <div className="footer-col contact-col">
              <h4 className="footer-heading">Contact &amp; Visit</h4>
              <ul className="footer-contact-list">
                <li>
                  <strong>Helpline:</strong>
                  <a href={`tel:${SITE_CONFIG.phone}`}>{SITE_CONFIG.phoneDisplay}</a>
                </li>
                <li>
                  <strong>WhatsApp:</strong>
                  <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">Message Academic Advisor</a>
                </li>
                <li>
                  <strong>Visiting Hours:</strong>
                  <span>Mon–Sat: 10:00 AM – 7:00 PM</span>
                </li>
                <li>
                  <strong>Email:</strong>
                  <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
                </li>
                <li className="footer-link-desktop-only">
                  <strong>Bhopal Landline:</strong>
                  <a href={`tel:${SITE_CONFIG.bhopalLandline.replace(/[^0-9]/g, '')}`}>{SITE_CONFIG.bhopalLandline}</a>
                </li>
                <li className="footer-cta-li">
                  <Link
                    href={counsellingHref}
                    className="btn btn-primary btn-sm btn-full btn-magnetic"
                    onClick={() => handleCtaClick('footer_book_visit', 'Book Counselling Visit')}
                  >
                    Book Counselling Visit →
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Our Subsidies */}
          <div className="footer-subsidies">
            <h4 className="footer-subsidies-heading">Our Subsidies</h4>
            <ul className="footer-subsidies-list" aria-label="Our Subsidies">
              <li>
                <a href="https://miracleitindia.com/" target="_blank" rel="noopener noreferrer">
                  Miracle IT Career Academy
                </a>
              </li>
              <li>
                <a href="http://www.miracleitskills.com/" target="_blank" rel="noopener noreferrer">
                  Miracle IT Skills
                </a>
              </li>
              <li>
                <a href="https://miracleinfoserv.com/" target="_blank" rel="noopener noreferrer">
                  Miracle Infosoft
                </a>
              </li>
              <li>
                <a href="https://miracleinfoserv.com/" target="_blank" rel="noopener noreferrer">
                  Miracle IT Foundation
                </a>
              </li>
            </ul>
          </div>

          {/* Bottom Footer: Ethical Disclaimer & Copyright */}
          <div className="footer-bottom">
            <div className="footer-disclaimer">
              <p className="disclaimer-desktop">
                <strong>Disclaimer &amp; Transparency Notice:</strong> Miracle IT Career Academy is an independent educational training institute in Bhopal providing skill development, practical project learning, and career mentorship. All course fee allocations, cohort schedules, and syllabus requirements are finalized transparently during in-person counselling.
              </p>
              <p className="disclaimer-mobile">
                <strong>Transparency Notice:</strong> Miracle IT is an independent practical IT academy in Bhopal. All course fees, schedules, and syllabus requirements are finalized transparently during in-person counselling.
              </p>
            </div>
            <div className="footer-bottom-bar">
              <div className="footer-copyright">
                <p>© 2026 Miracle IT Career Academy. All rights reserved.</p>
              </div>
              <div className="footer-legal-links">
                <button
                  type="button"
                  className="footer-legal-link"
                  onClick={() => setPrivacyOpen(true)}
                  aria-haspopup="dialog"
                >
                  Privacy Policy
                </button>
                <span className="legal-sep" aria-hidden="true">•</span>
                <button
                  type="button"
                  className="footer-legal-link"
                  onClick={() => setTermsOpen(true)}
                  aria-haspopup="dialog"
                >
                  Terms of Service
                </button>
              </div>
              <div className="footer-bottom-meta">
                <p>Zone-II, M.P. Nagar, Bhopal, M.P. • Practical Tech Education</p>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div className="legal-modal is-open" role="dialog" aria-modal="true" aria-labelledby="privacyTitle">
          <div className="legal-modal-content">
            <button
              type="button"
              className="legal-modal-close"
              aria-label="Close Privacy Policy"
              onClick={() => setPrivacyOpen(false)}
            >
              ×
            </button>
            <h3 id="privacyTitle">Privacy Policy</h3>
            <p><strong>Effective Date:</strong> January 2026 | Miracle IT Career Academy, Bhopal</p>
            <p>At Miracle IT Career Academy, we respect your personal privacy. When you request a career counselling visit through our website, we collect your name, contact number, educational background, and course interests solely for academic advisory purposes.</p>
            <h4 style={{ color: '#F1F5F9', margin: '1rem 0 0.5rem' }}>Information Use</h4>
            <ul>
              <li>To schedule and confirm your free in-person counselling visit at our M.P. Nagar center.</li>
              <li>To share course roadmaps, batch schedules, and practical learning resources on WhatsApp or phone.</li>
              <li>We never sell, rent, or trade your contact data to third-party telemarketers.</li>
            </ul>
            <h4 style={{ color: '#F1F5F9', margin: '1rem 0 0.5rem' }}>Contact Us</h4>
            <p>For any privacy inquiries or to delete your lead records, contact us at <a href={`mailto:${SITE_CONFIG.email}`} style={{ color: '#FF7A00' }}>{SITE_CONFIG.email}</a> or call <a href={`tel:${SITE_CONFIG.phone}`} style={{ color: '#FF7A00' }}>{SITE_CONFIG.phoneDisplay}</a>.</p>
          </div>
        </div>
      )}

      {/* Terms of Service Modal */}
      {termsOpen && (
        <div className="legal-modal is-open" role="dialog" aria-modal="true" aria-labelledby="termsTitle">
          <div className="legal-modal-content">
            <button
              type="button"
              className="legal-modal-close"
              aria-label="Close Terms of Service"
              onClick={() => setTermsOpen(false)}
            >
              ×
            </button>
            <h3 id="termsTitle">Terms of Service</h3>
            <p><strong>Effective Date:</strong> January 2026 | Miracle IT Career Academy, Bhopal</p>
            <p>By browsing this website and scheduling a counselling visit with Miracle IT Career Academy, you agree to the following transparent terms:</p>
            <h4 style={{ color: '#F1F5F9', margin: '1rem 0 0.5rem' }}>Academy Guidelines</h4>
            <ul>
              <li>All counselling sessions are free of charge and non-binding. Attending a session does not obligate you to enroll in any course.</li>
              <li>Course syllabus, batch timings, lab access, and fee schedules are finalized transparently during your in-person visit.</li>
              <li>Miracle IT Career Academy provides skills training, project evaluation, and interview preparation. We maintain strict ethical transparency and do not make false 100% placement guarantee claims.</li>
            </ul>
            <h4 style={{ color: '#F1F5F9', margin: '1rem 0 0.5rem' }}>Center Location</h4>
            <p>{SITE_CONFIG.address}</p>
          </div>
        </div>
      )}
    </>
  );
}
