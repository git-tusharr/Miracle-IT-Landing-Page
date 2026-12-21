'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function DataAnalyticsLocation() {
  const [activeView, setActiveView] = useState('google-map');
  const [isCopied, setIsCopied] = useState(false);

  const handleCopyAddress = async () => {
    const addressText = SITE_CONFIG.address;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(addressText);
      } else {
        const ta = document.createElement('textarea');
        ta.value = addressText;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
    } catch {}
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <>
      <section className="section location-section" id="location" data-theme="light">
  <div className="container">
    
    
    <div className="section-head location-section-head">
      <span className="section-tag-pill emerald">In-Person Campus</span>
      <h2>Visit Us in M.P. Nagar, Bhopal</h2>
      <p>
        Centrally located in Zone-II, M.P. Nagar — Bhopal's primary educational hub. Accessible from all major transit links.
      </p>
      
      
      <div className="campus-quick-pills">
        <span className="quick-pill">📍 Zone-2, M.P. Nagar Hub</span>
        <span className="quick-pill">🚆 5 Min from Rani Kamlapati (RKMP)</span>
        <span className="quick-pill">🚌 2 Min from Chetak Bridge / Sargam</span>
        <span className="quick-pill">🅿️ Dedicated Student Parking</span>
      </div>
    </div>

    
    <div className="location-main-grid">
      
      
      <div className="location-info-card">
        
        <div className="location-card-top">
          <div className="location-hub-badge">
            <span className="badge badge-emerald">In-Person Training Center</span>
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
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </div>
          <div className="info-text">
            <strong>Campus Address:</strong>
            <p id="campus-full-address">Plot No.80, 3rd Floor, Aakriti Complex, Zone-2, M.P.Nagar, Bhopal, M.P.</p>
            <button type="button" className={`btn-copy-address ${isCopied ? 'is-copied' : ''}`} id="btn-copy-address" aria-label="Copy Address" onClick={handleCopyAddress} style={isCopied ? { borderColor: '#10B981' } : undefined}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="copy-icon"><rect x="9" y="9" width="13" height="13" rx="2" ry="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
              <span id="copy-btn-text">{isCopied ? 'Address Copied!' : 'Copy Address'}</span>
            </button>
          </div>
        </div>

        
        <div className="info-block">
          <div className="info-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          </div>
          <div className="info-text">
            <strong>Key Landmarks &amp; Proximity:</strong>
            <p>Near Sargam Cinema &amp; Chetak Bridge • Aakriti Complex Zone-2</p>
          </div>
        </div>

        
        <div className="info-block">
          <div className="info-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div className="info-text">
            <strong>Counselling &amp; Visiting Hours:</strong>
            <p>Monday to Saturday: 10:00 AM – 7:00 PM (Sunday by appointment)</p>
          </div>
        </div>

        
        <div className="location-contact-actions">
          <a href="tel:+917880003127" className="btn btn-secondary" data-track-cta="location_call_click">
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span>+91 78800 03127</span>
          </a>

          <a href="https://wa.me/917880003127?text=Hi%2C%20I%20want%20to%20visit%20Miracle%20IT%20Career%20Academy%20in%20M.P.%20Nagar%20Bhopal%20for%20Data%20Analytics" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" data-track-cta="location_whatsapp_click">
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            <span>WhatsApp Location</span>
          </a>

          <a href="https://maps.google.com/?q=Plot+No.80,+Aakriti+Complex,+Zone-2,+M.P.+Nagar,+Bhopal" target="_blank" rel="noopener noreferrer" className="btn btn-primary" data-track-cta="location_directions_click">
            <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
            <span>Get Directions</span>
          </a>
        </div>

      </div>

      
      <div className="location-media-card" id="locationMediaCard">
        
        
        <div className="media-toggle-tabs" role="tablist" aria-label="Campus Visual &amp; Map View Options">
          <button type="button" className={`media-tab ${activeView === 'google-map' ? 'is-active' : ''}`} data-view="google-map" role="tab" aria-selected={activeView === 'google-map'} onClick={() => setActiveView('google-map')} id="tab-google-map">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="tab-icon" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>
            <span>Live Google Map</span>
          </button>
          <button type="button" className={`media-tab ${activeView === 'photo' ? 'is-active' : ''}`} data-view="photo" role="tab" aria-selected={activeView === 'photo'} onClick={() => setActiveView('photo')} id="tab-photo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="tab-icon" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" /></svg>
            <span>Workstation Lab Tour</span>
          </button>
        </div>

        
        <div className={`media-view-panel ${activeView === 'google-map' ? 'is-active' : ''}`} id="view-google-map" role="tabpanel" aria-labelledby="tab-google-map" hidden={activeView !== 'google-map'}>
          <div className="map-frame-container">
            <iframe 
              src="https://maps.google.com/maps?q=Zone-II,+Maharana+Pratap+Nagar,+Bhopal,+Madhya+Pradesh+462011&amp;t=&amp;z=16&amp;ie=UTF8&amp;iwloc=&amp;output=embed" 
              width="100%" 
              height="100%" 
              style={{ border: '0' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Miracle IT Career Academy Google Maps View M.P. Nagar Bhopal">
            </iframe>
            <div className="map-floating-badge">
              <span className="badge badge-primary">M.P. Nagar Zone-II Coaching Hub</span>
            </div>
          </div>
          <div className="map-caption">
            <p><strong>Zone-II, M.P. Nagar, Bhopal</strong> • Plot No.80, 3rd Floor, Aakriti Complex (Near Chetak Bridge &amp; Sargam Cinema)</p>
          </div>
        </div>

        
        <div className={`media-view-panel ${activeView === 'photo' ? 'is-active' : ''}`} id="view-photo" role="tabpanel" aria-labelledby="tab-photo" hidden={activeView !== 'photo'}>
          <div className="photo-frame-container">
            <img 
              src="/assets/images/computer-lab.webp" 
              alt="Miracle IT Computer Lab and Workstation Training Center Bhopal" 
              className="campus-photo"
              loading="lazy"
             />
            <div className="photo-overlay-badge">
              <span className="badge badge-emerald">Dedicated 1-Student-1-PC Workstation Lab</span>
            </div>
          </div>
          <div className="photo-caption">
            <p>High-performance workstations equipped with modern data analysis tools (Excel, PostgreSQL, Python, Power BI Desktop, Tableau) in M.P. Nagar Zone-II.</p>
          </div>
        </div>

      </div>

    </div>

  </div>
</section>
    </>
  );
}
