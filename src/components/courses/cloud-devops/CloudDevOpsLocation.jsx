'use client';

import { useState } from 'react';
import Link from 'next/link';
import { SITE_CONFIG } from '@/config/siteConfig';

export default function CloudDevOpsLocation() {
  const [activeView, setActiveView] = useState('lab');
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

          <a href="https://wa.me/917880003127?text=Hi%2C%20I%20want%20to%20visit%20Miracle%20IT%20Career%20Academy%20in%20M.P.%20Nagar%20Bhopal%20for%20Cloud%20%26%20DevOps" target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp" data-track-cta="location_whatsapp_click">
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

      
      <div className="location-media-stage">
        
        
        <div className="media-tabs-nav" role="tablist" aria-label="Campus views">
          <button type="button" className={`media-tab ${activeView === 'lab' ? 'is-active' : ''}`} data-view="lab" role="tab" aria-selected={activeView === 'lab'} onClick={() => setActiveView('lab')}>
            💻 Workstation Lab
          </button>
          <button type="button" className={`media-tab ${activeView === 'reception' ? 'is-active' : ''}`} data-view="reception" role="tab" aria-selected={activeView === 'reception'} onClick={() => setActiveView('reception')}>
            🏢 Reception &amp; Desk
          </button>
          <button type="button" className={`media-tab ${activeView === 'classroom' ? 'is-active' : ''}`} data-view="classroom" role="tab" aria-selected={activeView === 'classroom'} onClick={() => setActiveView('classroom')}>
            🎓 Lecture Hall
          </button>
          <button type="button" className={`media-tab ${activeView === 'map' ? 'is-active' : ''}`} data-view="map" role="tab" aria-selected={activeView === 'map'} onClick={() => setActiveView('map')}>
            🗺️ Google Map
          </button>
        </div>

        
        <div className={`media-view-panel ${activeView === 'lab' ? 'is-active' : ''}`} id="view-lab" role="tabpanel" hidden={activeView !== 'lab'}>
          <img src="/assets/images/computer-lab.webp" alt="Cloud &amp; DevOps Workstation Lab at Miracle IT Bhopal" className="media-photo" loading="lazy" />
          <div className="panel-caption">
            <strong>Dedicated Workstation Lab:</strong> High-performance machines with terminal access, Docker virtualization, and dual-monitor support for cloud training.
          </div>
        </div>

        
        <div className={`media-view-panel ${activeView === 'reception' ? 'is-active' : ''}`} id="view-reception" role="tabpanel" hidden={activeView !== 'reception'}>
          <picture>
            <source srcSet="/assets/images/campus-reception.webp" type="image/webp" />
            <img src="/assets/images/campus-reception.jpg" alt="Miracle IT Campus Reception and Counselling Center M.P. Nagar" className="media-photo" loading="lazy" />
          </picture>
          <div className="panel-caption">
            <strong>Student Counselling Center:</strong> 3rd Floor, Aakriti Complex, Zone-2, M.P. Nagar. Drop in for transparent syllabus discussions and mentorship.
          </div>
        </div>

        
        <div className={`media-view-panel ${activeView === 'classroom' ? 'is-active' : ''}`} id="view-classroom" role="tabpanel" hidden={activeView !== 'classroom'}>
          <img src="/assets/images/classroom.webp" alt="Air-Conditioned Smart Lecture Room" className="media-photo" loading="lazy" />
          <div className="panel-caption">
            <strong>Smart Tech Lecture Room:</strong> Interactive architectural presentation displays, AC environment, and small batches for 1-on-1 focus.
          </div>
        </div>

        
        <div className={`media-view-panel ${activeView === 'map' ? 'is-active' : ''}`} id="view-map" role="tabpanel" hidden={activeView !== 'map'}>
          <div className="map-embed-wrapper">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.273010787376!2d77.43321587595568!3d23.233158079027814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c424075b28d0f%3A0x6a19f2a24bc99a1!2sMiracle%20IT%20Career%20Academy!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
              width="100%" 
              height="380" 
              style={{ border: '0' }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Miracle IT Career Academy Google Maps Location"
            ></iframe>
          </div>
          <div className="panel-caption">
            <strong>Google Maps Navigation:</strong> Search "Miracle IT Career Academy" in Google Maps for direct turn-by-turn directions.
          </div>
        </div>

      </div>

    </div>

  </div>
</section>
    </>
  );
}
