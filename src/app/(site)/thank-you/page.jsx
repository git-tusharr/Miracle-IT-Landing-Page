'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { SITE_CONFIG, getWhatsAppUrl } from '@/config/siteConfig';

function ThankYouContent() {
  const searchParams = useSearchParams();
  const [candidateName, setCandidateName] = useState('');
  const [courseTrack, setCourseTrack] = useState('');

  useEffect(() => {
    let name = searchParams.get('name') || '';
    let course = searchParams.get('course') || '';

    if (!name || !course) {
      try {
        const cached = sessionStorage.getItem('mi_last_lead');
        if (cached) {
          const parsed = JSON.parse(cached);
          if (!name && parsed.name) name = parsed.name;
          if (!course && parsed.course) course = parsed.course;
        }
      } catch {}
    }

    setCandidateName(name);
    setCourseTrack(course);
  }, [searchParams]);

  const whatsAppText = () => {
    let text = 'Hello Miracle IT, I just submitted my counselling request online.';
    if (candidateName) text += ` My name is ${candidateName}.`;
    if (courseTrack) text += ` I am interested in ${courseTrack}.`;
    text += ' Please confirm my counselling slot.';
    return text;
  };

  return (
    <div className="thankyou-card">
      <div className="card-top-strip" aria-hidden="true"></div>

      {/* Success Checkmark */}
      <div className="success-icon-wrap" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </div>

      {/* Status Badge */}
      <div className="status-badge">
        <span className="badge-dot"></span>
        <span>Counselling Request Received</span>
      </div>

      {/* Main Headline */}
      <h1 className="thankyou-title">
        {candidateName ? `Thank You, ${candidateName}!` : 'Thank You!'}
      </h1>

      {/* Personalized Description */}
      <p className="thankyou-desc">
        {candidateName ? (
          <>
            Thank you, <strong>{candidateName}</strong>! We have received your career counselling request
            {courseTrack ? <> for <span className="highlight-course">{courseTrack}</span></> : ''}. Our senior mentor in M.P. Nagar, Bhopal will contact you shortly to confirm your preferred timing.
          </>
        ) : (
          'We have received your career counselling and workstation demo request. Our senior mentor at our M.P. Nagar, Bhopal center will contact you shortly to confirm your preferred timing.'
        )}
      </p>

      {/* Details Summary Box */}
      <div className="details-box">
        <div className="detail-row">
          <span className="detail-label">Candidate Name</span>
          <span className="detail-val">{candidateName || 'Registered Candidate'}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Interested Program</span>
          <span className="detail-val">{courseTrack || 'Career Guidance & Demo'}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Campus Center</span>
          <span className="detail-val">Zone-II, M.P. Nagar, Bhopal</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Status</span>
          <span className="detail-val detail-status">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            Mentor Review Queued
          </span>
        </div>
      </div>

      {/* Action Buttons Stack */}
      <div className="actions-stack">
        {/* 1. WhatsApp Button */}
        <a
          href={getWhatsAppUrl(whatsAppText())}
          className="btn btn-whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Connect on WhatsApp"
        >
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
            <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 10.23c-.25-.13-1.47-.72-1.7-.81-.23-.09-.39-.14-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.71 4.3 3.8.6.26 1.07.41 1.44.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.22-.17-.47-.3" />
          </svg>
          <span>Chat on WhatsApp (Fast Reply)</span>
        </a>

        {/* 2. Direct Call Button */}
        <a href={`tel:${SITE_CONFIG.phone}`} className="btn btn-call" aria-label="Call Helpline">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
          <span>Call: {SITE_CONFIG.phoneDisplay}</span>
        </a>

        {/* 3. Return to Landing Page */}
        <Link href="/" className="btn btn-return" aria-label="Return to Course Page">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="19" y1="12" x2="5" y2="12"></line>
            <polyline points="12 19 5 12 12 5"></polyline>
          </svg>
          <span>Return to Website</span>
        </Link>
      </div>

      {/* Campus Location Note */}
      <div className="campus-note">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
          <circle cx="12" cy="10" r="3"></circle>
        </svg>
        <span>{SITE_CONFIG.address} &bull; {SITE_CONFIG.counsellingHours}</span>
      </div>
    </div>
  );
}

export default function ThankYouPage() {
  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link href="/" className="brand-link" aria-label="Miracle IT Career Academy Homepage">
            <Image
              src="/assets/images/miracle-it-logo-header.png"
              alt="Miracle IT Career Academy - Powered By Miracle Infoserv"
              className="brand-logo-img"
              width={126}
              height={52}
              priority
            />
          </Link>

          <a href={`tel:${SITE_CONFIG.phone}`} className="header-helpline" aria-label="Call Admissions Desk">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
            </svg>
            <span>{SITE_CONFIG.phoneDisplay}</span>
          </a>
        </div>
      </header>

      <main className="main-wrap" id="mainContent">
        <Suspense fallback={
          <div className="thankyou-card" style={{ padding: '3rem', textAlign: 'center' }}>
            <p>Loading your confirmation details...</p>
          </div>
        }>
          <ThankYouContent />
        </Suspense>
      </main>

      <footer className="site-footer">
        <p>&copy; 2026 Miracle IT Career Academy &bull; Central India&apos;s Premier IT Career Institute &bull; <a href={`tel:${SITE_CONFIG.phone}`}>{SITE_CONFIG.phoneDisplay}</a></p>
      </footer>
    </>
  );
}
