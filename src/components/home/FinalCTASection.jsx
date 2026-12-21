import Image from 'next/image';
import Link from 'next/link';
import { SITE_CONFIG, getWhatsAppUrl, getDirectionsUrl } from '@/config/siteConfig';
import CounsellingForm from '@/components/common/CounsellingForm';

export default function FinalCTASection() {
  return (
    <section className="section final-cta-section" id="final-cta">
      <div className="container text-center">
        {/* Section Header */}
        <div className="final-cta-content bento-spotlight tilt-card">
          <div className="final-cta-logo-wrap">
            <Link href="/" className="final-cta-logo-link" aria-label="Miracle IT Career Academy Homepage">
              <Image
                src="/assets/images/miracle-it-logo.png"
                alt="Miracle IT Career Academy"
                className="final-cta-logo-img"
                width={180}
                height={45}
                priority
              />
            </Link>
          </div>

          <span className="section-tag">Take the Next Step</span>

          <h2 className="final-cta-title shimmer-text">
            Your career decision deserves the right guidance.
          </h2>

          <p className="final-cta-subtitle">
            Book a free career counselling visit.
          </p>

          <p className="final-cta-note">
            Meet directly with senior mentors at our M.P. Nagar campus in Bhopal. Clear all doubts about course selection, project roadmaps, and career transitions before investing a single rupee.
          </p>

          {/* Immediate Contact Channels: Call | WhatsApp | Directions */}
          <div className="final-shortcuts-bar" style={{ marginTop: '1.5rem', marginBottom: '2.5rem', paddingTop: '1.25rem' }}>
            <span className="shortcuts-label">Prefer to talk directly right now?</span>
            <div className="shortcuts-links">
              <a href={`tel:${SITE_CONFIG.phone}`} className="shortcut-link" title="Call Miracle IT Academy">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>Call: <span>{SITE_CONFIG.phoneDisplay}</span></span>
              </a>

              <a
                href={getWhatsAppUrl('Hello Miracle IT, I want to book a free career counselling visit in Bhopal.')}
                target="_blank"
                rel="noopener noreferrer"
                className="shortcut-link whatsapp-color"
                title="Chat on WhatsApp"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.23 8.23 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24m4.52 10.23c-.25-.13-1.47-.72-1.7-.81-.23-.09-.39-.14-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.03-1.25-.75-.67-1.26-1.5-1.41-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.77 2.71 4.3 3.8.6.26 1.07.41 1.44.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.07-.1-.22-.17-.47-.3" />
                </svg>
                <span>WhatsApp Us</span>
              </a>

              <a
                href={getDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="shortcut-link directions-color"
                title="Directions to M.P. Nagar campus"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                </svg>
                <span>Directions (M.P. Nagar)</span>
              </a>
            </div>
          </div>
        </div>

        {/* Smooth anchor target for in-page Book Visit & Counselling buttons */}
        <div id="counselling-form" style={{ position: 'relative', top: '-30px', visibility: 'hidden' }} aria-hidden="true"></div>

        {/* Booking Form Container */}
        <div className="container-narrow" style={{ marginTop: '1rem', textAlign: 'left' }}>
          <CounsellingForm />
        </div>
      </div>
    </section>
  );
}
