import Link from 'next/link';
import Image from 'next/image';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import MobileStickyCTA from '@/components/layout/MobileStickyCTA';
import { SITE_CONFIG, getWhatsAppUrl, getDirectionsUrl } from '@/config/siteConfig';

export const metadata = {
  title: 'Visit Our Campus in M.P. Nagar, Bhopal | Miracle IT Career Academy',
  description: 'Directions, map, contact numbers and visiting hours for Miracle IT Career Academy in M.P. Nagar, Bhopal. Schedule your in-person visit today.'
};

export default function VisitBhopalPage() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="section" style={{ paddingTop: '100px' }}>
          <div className="container">
            <div className="section-header">
              <span className="section-tag">Campus Information</span>
              <h1>Visit Miracle IT in M.P. Nagar, Bhopal</h1>
              <p className="text-lead">
                Get complete driving directions, bus route access, and office contact information for our primary training center in Bhopal.
              </p>

              {/* Key Campus Badges */}
              <div className="campus-quick-pills" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center', marginTop: '1.25rem' }}>
                <span className="quick-pill">📍 Zone-II Central Hub</span>
                <span className="quick-pill">🚆 5 Mins from Rani Kamlapati (RKMP) Station</span>
                <span className="quick-pill">🚌 Direct BRTS &amp; City Bus Stops</span>
                <span className="quick-pill">🅿️ Free Student &amp; Visitor Parking</span>
              </div>
            </div>

            {/* Main Location Grid */}
            <div className="location-main-grid" id="location" style={{ marginTop: '2.5rem' }}>
              <div className="location-info-card bento-spotlight">
                <div className="location-card-top">
                  <div className="location-hub-badge">
                    <span className="badge badge-emerald">Campus Headquarters</span>
                  </div>
                  <div className="visiting-status-badge">
                    <span className="pulsing-dot"></span>
                    <span>Visiting Desk Open Today</span>
                  </div>
                </div>

                <h3 className="location-heading">Miracle IT Career Academy</h3>

                <div className="info-block address-block">
                  <div className="info-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                      <circle cx="12" cy="10" r="3"></circle>
                    </svg>
                  </div>
                  <div className="info-text">
                    <strong>Address:</strong>
                    <p id="campus-full-address">{SITE_CONFIG.address}</p>
                  </div>
                </div>

                <div className="info-block">
                  <div className="info-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  </div>
                  <div className="info-text">
                    <strong>Landmark:</strong>
                    <p>{SITE_CONFIG.landmark}</p>
                  </div>
                </div>

                <div className="info-block">
                  <div className="info-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <circle cx="12" cy="12" r="10"></circle>
                      <polyline points="12 6 12 12 16 14"></polyline>
                    </svg>
                  </div>
                  <div className="info-text">
                    <strong>Visiting Hours:</strong>
                    <p>{SITE_CONFIG.counsellingHours}</p>
                  </div>
                </div>

                <div className="location-contact-actions">
                  <a href={`tel:${SITE_CONFIG.phone}`} className="btn btn-secondary">
                    Call Helpline
                  </a>
                  <a href={getWhatsAppUrl('Hello Miracle IT, I need directions to the MP Nagar campus.')} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                    WhatsApp
                  </a>
                  <a href={getDirectionsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                    Open in Google Maps
                  </a>
                </div>
              </div>

              <div className="location-media-card">
                <div className="map-frame-container" style={{ minHeight: '380px', height: '100%' }}>
                  <iframe
                    src="https://maps.google.com/maps?q=Zone-II,+Maharana+Pratap+Nagar,+Bhopal,+Madhya+Pradesh+462011&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0, minHeight: '380px' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Miracle IT M.P. Nagar Bhopal Location"
                  ></iframe>
                </div>
              </div>
            </div>

            {/* Bhopal Transit & Connectivity Matrix */}
            <div className="bhopal-transit-section" style={{ marginTop: '3.5rem' }}>
              <div className="transit-section-header" style={{ textAlign: 'center', marginBottom: '2rem' }}>
                <h3 className="transit-title">How to Reach Us from Across Bhopal &amp; MP</h3>
                <p className="transit-subtitle">Detailed transit points for candidates commuting from various city sectors.</p>
              </div>

              <div className="transit-routes-grid">
                <div className="transit-card">
                  <div className="transit-card-top">
                    <div className="transit-icon-badge">🚆</div>
                    <span className="transit-time-tag">~5–7 Mins</span>
                  </div>
                  <h4 className="transit-point-name">From Rani Kamlapati (RKMP)</h4>
                  <p className="transit-distance">Distance: 2.2 km • Direct Auto/Cab</p>
                  <p className="transit-desc">Fastest transit point for students arriving from Indore, Hoshangabad, or Jabalpur.</p>
                </div>

                <div className="transit-card">
                  <div className="transit-card-top">
                    <div className="transit-icon-badge">🚌</div>
                    <span className="transit-time-tag">~12–15 Mins</span>
                  </div>
                  <h4 className="transit-point-name">From Bhopal Junction &amp; Nadra</h4>
                  <p className="transit-distance">Distance: 5.5 km • BRTS Bus Route</p>
                  <p className="transit-desc">Board BRTS bus route TR-1 or TR-4 directly to M.P. Nagar Zone-II / Sargam bus stop.</p>
                </div>

                <div className="transit-card">
                  <div className="transit-card-top">
                    <div className="transit-icon-badge">🚊</div>
                    <span className="transit-time-tag">~3 Mins Walk</span>
                  </div>
                  <h4 className="transit-point-name">From Bhopal Metro Corridor</h4>
                  <p className="transit-distance">Commercial M.P. Nagar Line</p>
                  <p className="transit-desc">Comfortable 300-meter walk from the primary commercial M.P. Nagar metro corridor.</p>
                </div>

                <div className="transit-card">
                  <div className="transit-card-top">
                    <div className="transit-icon-badge">🚗</div>
                    <span className="transit-time-tag">Direct Access</span>
                  </div>
                  <h4 className="transit-point-name">By Personal Vehicle / Bike</h4>
                  <p className="transit-distance">Link Road No. 1 / Chetak Bridge</p>
                  <p className="transit-desc">Dedicated student two-wheeler parking and visitor spots right at the complex.</p>
                </div>
              </div>
            </div>

            {/* Quick Action Strip */}
            <div className="location-cta-strip" style={{ marginTop: '3.5rem' }}>
              <div className="strip-content">
                <h4 className="strip-title">Ready for Your Free 1-on-1 Career Evaluation?</h4>
                <p className="strip-sub">Walk in today or reserve your slot in advance to meet directly with industry developers.</p>
              </div>
              <div className="strip-actions">
                <Link href="/#counselling-form" className="btn btn-primary btn-lg">
                  Book Free Visiting Slot
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileStickyCTA />
    </>
  );
}
