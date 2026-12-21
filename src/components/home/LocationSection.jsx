'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { SITE_CONFIG, getWhatsAppUrl, getDirectionsUrl } from '@/config/siteConfig';

export default function LocationSection() {
  // Media view tab: 'schematic' | 'google-map' | 'photo'
  const [activeMediaView, setActiveMediaView] = useState('schematic');
  
  // Route highlight on schematic map
  const [selectedRoute, setSelectedRoute] = useState('all');

  // Copy address state
  const [isCopied, setIsCopied] = useState(false);

  // Regional Centers Carousel & Map state
  const [activeCenterIndex, setActiveCenterIndex] = useState(0); // 0=Jabalpur, 1=Gwalior, 2=Ratlam, 3=Ujjain, 4=Nagpur
  const [isHqSelected, setIsHqSelected] = useState(false);
  const [mapFilter, setMapFilter] = useState('all');
  const [isAutoRotating, setIsAutoRotating] = useState(true);

  const cylinderRef = useRef(null);
  const currentAngleRef = useRef(0);
  const targetAngleRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const didDragRef = useRef(false);
  const startXRef = useRef(0);
  const dragStartAngleRef = useRef(0);

  const centersData = [
    {
      city: 'Jabalpur',
      state: 'Madhya Pradesh',
      title: 'Jabalpur Regional Hub',
      sub: 'East MP • Authorized Learning Center',
      status: 'Active Lab',
      address: '2nd Floor, In front of Maruti Suzuki Showroom, Jabalpur Hospital Road, Napier Town, Jabalpur, M.P.',
      features: ['✓ Offline Labs', '✓ Mentor Desk'],
      phone: '0761-4920378',
      phoneHref: 'tel:07614920378',
      mapUrl: 'https://maps.google.com/?q=Miracle+IT+Career+Academy,+Jabalpur+Hospital+Road,+Napier+Town,+Jabalpur,+Madhya+Pradesh'
    },
    {
      city: 'Gwalior',
      state: 'Madhya Pradesh',
      title: 'Gwalior Regional Hub',
      sub: 'North MP • Authorized Learning Center',
      status: 'Active Lab',
      address: 'A-8, 201, 2nd Floor, Opp. Aditya College, City Center, Gwalior, M.P.',
      features: ['✓ Offline Labs', '✓ Project Cell'],
      phone: '0751-4901188',
      phoneHref: 'tel:07514901188',
      mapUrl: 'https://maps.google.com/?q=Miracle+IT+Career+Academy,+A-8,+201,+City+Center,+Gwalior,+Madhya+Pradesh'
    },
    {
      city: 'Ratlam',
      state: 'Madhya Pradesh',
      title: 'Ratlam Regional Hub',
      sub: 'West MP • Authorized Learning Center',
      status: 'Active Lab',
      address: '76, B-Plaza, First Floor, T.I.Y Road Corner, Above Raymond Showroom, Station Road, Ratlam, M.P.',
      features: ['✓ Offline Labs', '✓ Counselling Desk'],
      phone: '07412-403025',
      phoneHref: 'tel:07412403025',
      mapUrl: 'https://maps.google.com/?q=Miracle+IT+Career+Academy,+76,+B-Plaza,+Station+Road,+Ratlam,+Madhya+Pradesh'
    },
    {
      city: 'Ujjain',
      state: 'Madhya Pradesh',
      title: 'Ujjain Regional Hub',
      sub: 'Malwa Regional Hub • Authorized Center',
      status: 'Active Lab',
      address: '301, 3rd Floor, Mahakaal Kanak, Malipura, Dewas Gate, Ujjain, M.P.',
      features: ['✓ Offline Labs', '✓ Interview Prep'],
      phone: '0734-4030236',
      phoneHref: 'tel:07344030236',
      mapUrl: 'https://maps.google.com/?q=Miracle+IT+Career+Academy,+301,+Mahakaal+Kanak,+Malipura,+Dewas+Gate,+Ujjain,+Madhya+Pradesh'
    },
    {
      city: 'Nagpur',
      state: 'Maharashtra',
      title: 'Nagpur Regional Hub',
      sub: 'Maharashtra Regional Hub • Authorized Center',
      status: 'Active Lab',
      address: 'Plot No. 12, 1st Floor, Near Sitabuldi Metro Interchange, Wardha Road, Sitabuldi, Nagpur, Maharashtra',
      features: ['✓ Offline Labs', '✓ Placement Cell'],
      phone: '0712-2550188',
      phoneHref: 'tel:07122550188',
      mapUrl: 'https://maps.google.com/?q=Miracle+IT+Career+Academy,+Nagpur,+Maharashtra'
    }
  ];

  // Copy address handler
  const handleCopyAddress = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(SITE_CONFIG.address);
      }
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    } catch {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  // 3D Carousel animation setup
  useEffect(() => {
    let rafId;
    let lastTime = performance.now();
    const stepAngle = 360 / 5; // 72 deg

    const updateDepthAndActive = (rot) => {
      let closestIdx = 0;
      let minDiff = Infinity;

      for (let i = 0; i < 5; i++) {
        const baseAngle = i * stepAngle;
        let relAngle = (baseAngle + rot) % 360;
        if (relAngle > 180) relAngle -= 360;
        if (relAngle < -180) relAngle += 360;

        const absDiff = Math.abs(relAngle);
        if (absDiff < minDiff) {
          minDiff = absDiff;
          closestIdx = i;
        }
      }

      setActiveCenterIndex((prev) => (prev !== closestIdx ? closestIdx : prev));
    };

    const tick = () => {
      const now = performance.now();
      const dt = Math.min(now - lastTime, 50);
      lastTime = now;
      const dtFactor = dt / 16.67;

      if (isAutoRotating && !isHoveredRef.current && !isDraggingRef.current) {
        targetAngleRef.current -= 0.3 * dtFactor;
      }

      if (!isDraggingRef.current) {
        currentAngleRef.current += (targetAngleRef.current - currentAngleRef.current) * Math.min(0.12 * dtFactor, 1);
      }

      if (cylinderRef.current) {
        cylinderRef.current.style.transform = `rotateY(${currentAngleRef.current}deg)`;
      }

      updateDepthAndActive(currentAngleRef.current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isAutoRotating]);

  const rotateTo = (index) => {
    const stepAngle = 360 / 5;
    const desired = -index * stepAngle;
    let diff = (desired - targetAngleRef.current) % 360;
    if (diff > 180) diff -= 360;
    if (diff < -180) diff += 360;
    targetAngleRef.current += diff;
    setIsHqSelected(false);
  };

  const handlePrev = () => {
    targetAngleRef.current += 72;
    setIsHqSelected(false);
  };

  const handleNext = () => {
    targetAngleRef.current -= 72;
    setIsHqSelected(false);
  };

  const currentCenter = isHqSelected
    ? {
        title: 'Bhopal Headquarters (Main Campus)',
        sub: 'M.P. Nagar Zone-II • Central Academy Campus',
        status: 'HQ Campus',
        address: SITE_CONFIG.address,
        phone: SITE_CONFIG.phoneDisplay,
        phoneHref: `tel:${SITE_CONFIG.phone}`,
        mapUrl: getDirectionsUrl(),
        features: ['✓ Central Academy HQ', '✓ 4 Advanced Tech Labs', '✓ Visiting Desk Open'],
        isHq: true
      }
    : centersData[activeCenterIndex];

  return (
    <section className="section location-section" id="location">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-tag">Campus &amp; Directions</span>
          <h2>Visit Us in M.P. Nagar, Bhopal</h2>
          <p className="text-lead">
            Centrally located in Zone-II, M.P. Nagar — Bhopal&apos;s primary educational hub. Accessible from all major transit links.
          </p>
        </div>

        {/* Main Location Grid: Info Card & Media Stage */}
        <div className="location-main-grid">
          {/* Left Column: Core Visiting Card */}
          <div className="location-info-card bento-spotlight tilt-card">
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

            {/* Address Block with Copy Action */}
            <div className="info-block address-block">
              <div className="info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <div className="info-text">
                <strong>Campus Address:</strong>
                <p id="campus-full-address">{SITE_CONFIG.address}</p>
                <button
                  type="button"
                  className={`btn-copy-address ${isCopied ? 'is-copied' : ''}`}
                  id="btn-copy-address"
                  onClick={handleCopyAddress}
                  aria-label="Copy Address"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="copy-icon">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                  </svg>
                  <span>{isCopied ? 'Copied to Clipboard!' : 'Copy Address'}</span>
                </button>
              </div>
            </div>

            {/* Landmark Block */}
            <div className="info-block">
              <div className="info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
              </div>
              <div className="info-text">
                <strong>Key Landmarks &amp; Proximity:</strong>
                <p>{SITE_CONFIG.landmark}</p>
              </div>
            </div>

            {/* Hours Block */}
            <div className="info-block">
              <div className="info-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
              </div>
              <div className="info-text">
                <strong>Counselling &amp; Visiting Hours:</strong>
                <p>{SITE_CONFIG.counsellingHours}</p>
              </div>
            </div>

            {/* Contact & Directions Links */}
            <div className="location-contact-actions">
              <a href={`tel:${SITE_CONFIG.phone}`} className="btn btn-secondary">
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <span>{SITE_CONFIG.phoneDisplay}</span>
              </a>

              <a href={getWhatsAppUrl('Hello Miracle IT, I need directions to the MP Nagar campus.')} target="_blank" rel="noopener noreferrer" className="btn btn-whatsapp">
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                </svg>
                <span>WhatsApp Location</span>
              </a>

              <a href={getDirectionsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                </svg>
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Campus Map & Directions Stage */}
          <div className="location-media-card" id="locationMediaCard">
            {/* Toggle Switcher */}
            <div className="media-toggle-tabs" role="tablist" aria-label="Campus Visual &amp; Map View Options">
              <button
                type="button"
                className={`media-tab ${activeMediaView === 'schematic' ? 'is-active' : ''}`}
                onClick={() => setActiveMediaView('schematic')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="tab-icon" aria-hidden="true">
                  <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"></polygon>
                  <line x1="8" y1="2" x2="8" y2="18"></line>
                  <line x1="16" y1="6" x2="16" y2="22"></line>
                </svg>
                <span>Campus Route Map</span>
              </button>

              <button
                type="button"
                className={`media-tab ${activeMediaView === 'google-map' ? 'is-active' : ''}`}
                onClick={() => setActiveMediaView('google-map')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="tab-icon" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
                <span>Live Google Map</span>
              </button>

              <button
                type="button"
                className={`media-tab ${activeMediaView === 'photo' ? 'is-active' : ''}`}
                onClick={() => setActiveMediaView('photo')}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="tab-icon" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                  <circle cx="8.5" cy="8.5" r="1.5"></circle>
                  <polyline points="21 15 16 10 5 21"></polyline>
                </svg>
                <span>Campus Lounge</span>
              </button>
            </div>

            {/* VIEW 1: Vector Schematic Route & Landmark Map */}
            {activeMediaView === 'schematic' && (
              <div className="media-view-panel is-active" id="view-schematic">
                <div className="map-route-filter-bar">
                  <span className="route-filter-label">Quick Transit Routes:</span>
                  <div className="route-filter-chips">
                    {['all', 'rkmp', 'brts', 'metro', 'parking'].map((rt) => (
                      <button
                        key={rt}
                        type="button"
                        className={`route-chip ${selectedRoute === rt ? 'is-active' : ''}`}
                        onClick={() => setSelectedRoute(rt)}
                      >
                        {rt === 'all' && 'All Landmarks'}
                        {rt === 'rkmp' && 'RKMP (5 Mins)'}
                        {rt === 'brts' && 'BRTS Stop (150m)'}
                        {rt === 'metro' && 'Metro (300m)'}
                        {rt === 'parking' && 'Parking'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="schematic-map-container" id="schematicMapContainer">
                  <svg className="schematic-svg" viewBox="0 0 600 420" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Miracle IT Bhopal Campus Map and Transit Routes">
                    <defs>
                      <pattern id="city-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                        <path d="M 30 0 L 0 0 0 30" fill="none" stroke="#E2E8F0" strokeWidth="0.8" />
                      </pattern>
                      <linearGradient id="chetak-grad" x1="0" y1="1" x2="1" y2="0">
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="100%" stopColor="#1D4ED8" />
                      </linearGradient>
                      <filter id="card-drop-shadow" x="-10%" y="-10%" width="130%" height="130%">
                        <feDropShadow dx="0" dy="3" stdDeviation="5" floodColor="#0B132B" floodOpacity="0.18" />
                      </filter>
                    </defs>

                    <rect width="600" height="420" fill="#F8FAFC" />
                    <rect width="600" height="420" fill="url(#city-grid)" />

                    <rect x="25" y="25" width="135" height="90" rx="10" fill="#ECFDF5" stroke="#A7F3D0" strokeWidth="1.2" />
                    <text x="35" y="48" fontFamily="'Inter', system-ui, sans-serif" fontSize="9.5" fontWeight="700" fill="#059669">Subhash Nagar Park</text>

                    <rect x="425" y="35" width="150" height="95" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="1.2" />
                    <text x="440" y="55" fontFamily="'Inter', system-ui, sans-serif" fontSize="9.5" fontWeight="700" fill="#475569">Commercial Plaza</text>

                    <rect x="235" y="140" width="190" height="140" rx="12" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="1.5" />
                    <text x="250" y="162" fontFamily="'Inter', system-ui, sans-serif" fontSize="10" fontWeight="800" fill="#1D4ED8">ZONE-II COACHING HUB</text>
                    <text x="250" y="176" fontFamily="'Inter', system-ui, sans-serif" fontSize="8.5" fontWeight="500" fill="#64748B">Tech Education Cluster</text>

                    <rect x="25" y="295" width="155" height="100" rx="10" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1.2" />
                    <text x="35" y="315" fontFamily="'Inter', system-ui, sans-serif" fontSize="9.5" fontWeight="700" fill="#334155">RKMP Transit Terminal</text>

                    {/* Roads */}
                    <path d="M 20 185 Q 220 185 350 140 T 580 80" fill="none" stroke="#CBD5E1" strokeWidth="32" strokeLinecap="round" />
                    <path d="M 20 185 Q 220 185 350 140 T 580 80" fill="none" stroke="#FFFFFF" strokeWidth="28" strokeLinecap="round" />

                    <path d="M 215 390 L 215 30" fill="none" stroke="#CBD5E1" strokeWidth="26" strokeLinecap="round" />
                    <path d="M 215 390 L 215 30" fill="none" stroke="#FFFFFF" strokeWidth="22" strokeLinecap="round" />

                    {/* Chetak Bridge / RKMP */}
                    <g className={`transit-route-rkmp ${selectedRoute !== 'all' && selectedRoute !== 'rkmp' ? 'route-dimmed' : ''} ${selectedRoute === 'rkmp' ? 'route-focused' : ''}`}>
                      <path d="M 120 340 C 170 320, 200 270, 280 235" fill="none" stroke="#93C5FD" strokeWidth="16" strokeLinecap="round" opacity="0.45" />
                      <path d="M 120 340 C 170 320, 200 270, 280 235" fill="none" stroke="url(#chetak-grad)" strokeWidth="8" strokeLinecap="round" strokeDasharray="8,5" />
                      <text x="130" y="278" fontFamily="'Inter', system-ui, sans-serif" fontSize="9" fontWeight="700" fill="#1D4ED8" transform="rotate(-30, 130, 278)">Chetak Bridge (5 Mins Direct)</text>
                    </g>

                    {/* BRTS */}
                    <g className={`transit-route-brts ${selectedRoute !== 'all' && selectedRoute !== 'brts' ? 'route-dimmed' : ''} ${selectedRoute === 'brts' ? 'route-focused' : ''}`}>
                      <path d="M 210 380 L 210 40" fill="none" stroke="#10B981" strokeWidth="3" strokeDasharray="6,4" />
                      <text x="202" y="160" fontFamily="'Inter', system-ui, sans-serif" fontSize="8" fontWeight="700" fill="#059669" transform="rotate(-90, 202, 160)">BRTS DEDICATED LANE</text>
                    </g>

                    {/* Metro */}
                    <g className={`transit-route-metro ${selectedRoute !== 'all' && selectedRoute !== 'metro' ? 'route-dimmed' : ''} ${selectedRoute === 'metro' ? 'route-focused' : ''}`}>
                      <path d="M 30 115 L 570 115" fill="none" stroke="#2563EB" strokeWidth="4" strokeDasharray="8,6" />
                      <circle cx="215" cy="115" r="7" fill="#2563EB" stroke="#FFFFFF" strokeWidth="2" />
                      <text x="230" y="112" fontFamily="'Inter', system-ui, sans-serif" fontSize="8.5" fontWeight="700" fill="#1D4ED8">M.P. Nagar Metro Station</text>
                    </g>

                    {/* Cross street */}
                    <path d="M 215 235 L 360 235" fill="none" stroke="#CBD5E1" strokeWidth="18" strokeLinecap="round" />
                    <path d="M 215 235 L 360 235" fill="none" stroke="#FFFFFF" strokeWidth="14" strokeLinecap="round" />
                    <path d="M 280 235 L 320 235" fill="none" stroke="#3B82F6" strokeWidth="5" strokeDasharray="4,3" />

                    {/* Nodes */}
                    <g className={`map-node ${selectedRoute !== 'all' && selectedRoute !== 'rkmp' ? 'route-dimmed' : ''}`} transform="translate(45, 325)">
                      <rect width="118" height="44" rx="8" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" filter="url(#card-drop-shadow)" />
                      <circle cx="20" cy="22" r="12" fill="#E0F2FE" />
                      <circle cx="20" cy="22" r="5" fill="#0284C7" />
                      <text x="38" y="19" fontFamily="'Inter', system-ui, sans-serif" fontSize="9" fontWeight="800" fill="#0369A1">RKMP Station</text>
                      <text x="38" y="32" fontFamily="'Inter', system-ui, sans-serif" fontSize="8" fontWeight="600" fill="#0284C7">5 Mins • 2.2 km</text>
                    </g>

                    <g className={`map-node ${selectedRoute !== 'all' && selectedRoute !== 'brts' ? 'route-dimmed' : ''}`} transform="translate(138, 226)">
                      <rect width="72" height="32" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="1.5" filter="url(#card-drop-shadow)" />
                      <circle cx="14" cy="16" r="4" fill="#059669" />
                      <text x="24" y="15" fontFamily="'Inter', system-ui, sans-serif" fontSize="7.5" fontWeight="800" fill="#047857">BRTS Stop</text>
                      <text x="24" y="26" fontFamily="'Inter', system-ui, sans-serif" fontSize="7" fontWeight="600" fill="#059669">150m Walk</text>
                    </g>

                    <g className="map-node" transform="translate(138, 280)">
                      <rect width="72" height="28" rx="5" fill="#FFFFFF" stroke="#64748B" strokeWidth="1" />
                      <circle cx="14" cy="14" r="4" fill="#64748B" />
                      <text x="24" y="18" fontFamily="'Inter', system-ui, sans-serif" fontSize="8" fontWeight="700" fill="#334155">Sargam</text>
                    </g>

                    <g className="map-node" transform="translate(450, 60)">
                      <rect width="112" height="40" rx="8" fill="#FFFFFF" stroke="#64748B" strokeWidth="1.2" filter="url(#card-drop-shadow)" />
                      <circle cx="18" cy="20" r="11" fill="#F1F5F9" />
                      <circle cx="18" cy="20" r="4.5" fill="#475569" />
                      <text x="35" y="17" fontFamily="'Inter', system-ui, sans-serif" fontSize="8.5" fontWeight="800" fill="#1E293B">DB City Mall</text>
                      <text x="35" y="30" fontFamily="'Inter', system-ui, sans-serif" fontSize="7.5" fontWeight="600" fill="#64748B">3 Mins Drive</text>
                    </g>

                    <g className={`map-node ${selectedRoute !== 'all' && selectedRoute !== 'parking' ? 'route-dimmed' : ''}`} transform="translate(340, 255)">
                      <rect width="108" height="32" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
                      <circle cx="14" cy="16" r="6" fill="#D97706" />
                      <text x="11.5" y="19" fontFamily="'Inter', sans-serif" fontSize="8" fontWeight="900" fill="#FFFFFF">P</text>
                      <text x="25" y="15" fontFamily="'Inter', system-ui, sans-serif" fontSize="8" fontWeight="800" fill="#92400E">Free Parking</text>
                      <text x="25" y="26" fontFamily="'Inter', system-ui, sans-serif" fontSize="7" fontWeight="600" fill="#B45309">2 &amp; 4 Wheelers</text>
                    </g>

                    {/* TARGET PIN: Miracle IT */}
                    <g className="map-target-hub" transform="translate(320, 205)">
                      <circle className="map-pulse-wave wave-1" cx="0" cy="0" r="28" fill="none" stroke="#1D4ED8" strokeWidth="2" opacity="0.7" />
                      <circle className="map-pulse-wave wave-2" cx="0" cy="0" r="44" fill="none" stroke="#3B82F6" strokeWidth="1.5" opacity="0.4" />
                      <circle cx="0" cy="0" r="16" fill="#BFDBFE" opacity="0.6" />
                      <circle cx="0" cy="0" r="10" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="3" />
                      <circle cx="0" cy="0" r="4" fill="#F59E0B" />

                      <g transform="translate(-105, -78)" filter="url(#card-drop-shadow)">
                        <rect width="210" height="66" rx="10" fill="#0B132B" stroke="#3B82F6" strokeWidth="2" />
                        <polygon points="105,66 98,74 112,74" fill="#0B132B" />
                        <circle cx="20" cy="24" r="10" fill="#1D4ED8" />
                        <circle cx="20" cy="24" r="4" fill="#FFFFFF" />
                        <text x="36" y="22" fontFamily="'Inter', system-ui, sans-serif" fontSize="10.5" fontWeight="900" fill="#FFFFFF">MIRACLE IT ACADEMY</text>
                        <text x="36" y="36" fontFamily="'Inter', system-ui, sans-serif" fontSize="8.5" fontWeight="600" fill="#93C5FD">Zone-II, M.P. Nagar, Bhopal</text>
                        <rect x="36" y="44" width="158" height="15" rx="4" fill="#1E293B" />
                        <circle cx="43" cy="51.5" r="3" fill="#10B981" />
                        <text x="50" y="54.5" fontFamily="'Inter', system-ui, sans-serif" fontSize="7.5" fontWeight="700" fill="#6EE7B7">Open 10 AM – 7 PM • Lab Center</text>
                      </g>
                    </g>
                  </svg>

                  <div className="map-floating-badge">
                    <span className="badge badge-emerald">Bhopal Campus Hub • M.P. Nagar Zone-II</span>
                  </div>
                </div>

                <div className="schematic-footer-bar">
                  <div className="schematic-transit-summary">
                    <span className="summary-pill">5m from RKMP</span>
                    <span className="summary-pill">150m from BRTS</span>
                    <span className="summary-pill">300m from Metro</span>
                    <span className="summary-pill">Parking Available</span>
                  </div>
                  <div className="schematic-actions">
                    <a href={getDirectionsUrl()} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary">
                      <svg className="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
                      </svg>
                      <span>Open in Google Maps App ↗</span>
                    </a>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW 2: Google Map */}
            {activeMediaView === 'google-map' && (
              <div className="media-view-panel is-active" id="view-google-map">
                <div className="map-frame-container">
                  <iframe
                    src="https://maps.google.com/maps?q=Zone-II,+Maharana+Pratap+Nagar,+Bhopal,+Madhya+Pradesh+462011&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Miracle IT Career Academy Google Maps View M.P. Nagar Bhopal"
                  ></iframe>
                  <div className="map-floating-badge">
                    <span className="badge badge-primary">M.P. Nagar Zone-II Coaching Hub</span>
                  </div>
                </div>
                <div className="map-caption">
                  <span>Live Google Map centered on M.P. Nagar Zone-II • Exact room &amp; building confirmed upon counselling booking</span>
                </div>
              </div>
            )}

            {/* VIEW 3: Photo */}
            {activeMediaView === 'photo' && (
              <div className="media-view-panel is-active" id="view-photo">
                <div className="photo-frame-container">
                  <Image
                    src="/assets/images/campus-reception.webp"
                    alt="Miracle IT Bhopal Campus Reception and Visitor Lounge in MP Nagar"
                    width={600}
                    height={420}
                    priority
                  />
                  <div className="photo-overlay-caption">
                    <strong>Welcoming Reception &amp; Coding Lab Glass View</strong>
                    <p>Parents and candidates can sit comfortably in the air-conditioned lounge while inspecting live student lab sessions.</p>
                  </div>
                </div>
                <div className="map-caption">
                  <span>Miracle IT Academy Bhopal • Reception Lounge &amp; Lab Wing</span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Campus Amenities & Parent Assurance Bar */}
        <div className="campus-amenities-bar">
          <div className="amenity-item">
            <span className="amenity-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#FF7A00" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="4" />
                <path d="M9 17V7h4a3 3 0 0 1 0 6H9" />
              </svg>
            </span>
            <div className="amenity-info">
              <strong>Free Dedicated Parking</strong>
              <p>Secure 2-wheeler and visitor parking space.</p>
            </div>
          </div>

          <div className="amenity-item">
            <span className="amenity-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07L19.07 4.93" />
              </svg>
            </span>
            <div className="amenity-info">
              <strong>AC Visitor &amp; Parent Lounge</strong>
              <p>Parents are warmly welcomed for all counselling sessions.</p>
            </div>
          </div>

          <div className="amenity-item">
            <span className="amenity-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
              </svg>
            </span>
            <div className="amenity-info">
              <strong>Open High-Speed Wi-Fi</strong>
              <p>Instant workstation access to inspect student code repos.</p>
            </div>
          </div>

          <div className="amenity-item">
            <span className="amenity-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </span>
            <div className="amenity-info">
              <strong>Direct Faculty Meeting</strong>
              <p>Consult with active developers, not sales telecallers.</p>
            </div>
          </div>
        </div>

        {/* Direct Visit Reservation Bar */}
        <div className="location-cta-strip">
          <div className="strip-content">
            <h4 className="strip-title">Planning to Visit Our M.P. Nagar Campus?</h4>
            <p className="strip-sub">Schedule your 30-minute free slot so senior faculty is reserved for your personal career evaluation.</p>
          </div>
          <div className="strip-actions">
            <a href="#counselling-form" className="btn btn-primary btn-lg">
              Reserve Free Visiting Slot
            </a>
          </div>
        </div>

        {/* Other Regional Centers */}
        <div className="other-centers-subhead" id="other-centers">
          <div className="other-centers-header">
            <div className="other-centers-badge">
              <span className="pulse-dot"></span>
              <span>Regional Training Network</span>
            </div>
            <h3 className="other-centers-title">Our Other Centers Across Central India</h3>
            <p className="other-centers-sub">
              Looking for offline training closer to home? Miracle IT operates authorized regional learning centers with dedicated lab infrastructure and faculty support.
            </p>
          </div>

          {/* Two-Column 3D Showcase */}
          <div className="other-centers-showcase" id="otherCentersShowcase">
            {/* Left: 3D Rotating Carousel of Center Cards */}
            <div className="other-centers-carousel-col">
              <div className="carousel-col-top">
                <div className="carousel-orbit-controls">
                  <button type="button" className="orbit-control-btn" onClick={handlePrev} aria-label="Previous Center Card">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                  </button>
                  <button
                    type="button"
                    className="orbit-control-btn orbit-pause-btn"
                    onClick={() => setIsAutoRotating(!isAutoRotating)}
                    aria-label="Pause or Resume Rotation"
                  >
                    {isAutoRotating ? (
                      <svg className="icon-pause" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <rect x="6" y="4" width="4" height="16" rx="1"></rect>
                        <rect x="14" y="4" width="4" height="16" rx="1"></rect>
                      </svg>
                    ) : (
                      <svg className="icon-play" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <polygon points="5 3 19 12 5 21 5 3"></polygon>
                      </svg>
                    )}
                  </button>
                  <button type="button" className="orbit-control-btn" onClick={handleNext} aria-label="Next Center Card">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </button>
                </div>
              </div>

              {/* 3D Perspective Stage */}
              <div
                className="other-centers-3d-stage"
                id="centers3dStage"
                onMouseEnter={() => { isHoveredRef.current = true; }}
                onMouseLeave={() => { isHoveredRef.current = false; }}
                onMouseDown={(e) => {
                  if (e.target.closest('a')) return;
                  isDraggingRef.current = true;
                  didDragRef.current = false;
                  startXRef.current = e.clientX;
                  dragStartAngleRef.current = currentAngleRef.current;
                }}
                onMouseMove={(e) => {
                  if (!isDraggingRef.current) return;
                  const dx = e.clientX - startXRef.current;
                  if (Math.abs(dx) > 5) didDragRef.current = true;
                  currentAngleRef.current = dragStartAngleRef.current + dx * 0.25;
                  targetAngleRef.current = currentAngleRef.current;
                }}
                onMouseUp={() => { isDraggingRef.current = false; }}
                onMouseLeave={() => { isHoveredRef.current = false; isDraggingRef.current = false; }}
              >
                <div className="other-centers-3d-cylinder" id="centers3dCylinder" ref={cylinderRef}>
                  {centersData.map((center, idx) => {
                    const angle = idx * 72;
                    return (
                      <div
                        key={center.city}
                        className={`other-center-card ${activeCenterIndex === idx && !isHqSelected ? 'is-active' : ''}`}
                        style={{ transform: `rotateY(${angle}deg) translateZ(260px)` }}
                        onClick={() => { if (!didDragRef.current) rotateTo(idx); }}
                      >
                        <div className="other-center-top">
                          <div className="other-center-city-wrap">
                            <span className="city-icon">
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#FF7A00" strokeWidth="2.5" aria-hidden="true">
                                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                                <circle cx="12" cy="10" r="3" />
                              </svg>
                            </span>
                            <h4 className="other-center-city">{center.city}</h4>
                          </div>
                          <span className="other-center-pill">Regional Hub</span>
                        </div>
                        <p className="other-center-address">{center.address}</p>
                        <div className="other-center-features">
                          {center.features.map((feat) => (
                            <span key={feat} className="center-feat-tag">{feat}</span>
                          ))}
                        </div>
                        <div className="other-center-contact">
                          <a href={center.phoneHref} className="other-center-btn other-center-call-btn" title={`Call ${center.city} Center`}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon-svg">
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                            </svg>
                            <span>{center.phone}</span>
                          </a>
                          <a href={center.mapUrl} target="_blank" rel="noopener noreferrer" className="other-center-btn other-center-map-btn" title={`View ${center.city} Center on Google Maps`}>
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="btn-icon-svg">
                              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                              <circle cx="12" cy="10" r="3"></circle>
                            </svg>
                            <span>Location</span>
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* City Selection Pills */}
              <div className="centers-orbit-nav" id="centersOrbitNav">
                {centersData.map((center, idx) => (
                  <button
                    key={center.city}
                    type="button"
                    className={`orbit-city-pill ${activeCenterIndex === idx && !isHqSelected ? 'is-active' : ''}`}
                    onClick={() => rotateTo(idx)}
                  >
                    {center.city}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: 2D India Regional Network Map & Telemetry HUD */}
            <div className="other-centers-map-col other-centers-globe-col">
              <div className="india-map-card globe-showcase-card">
                <div className="map-card-header globe-header-strip">
                  <div className="globe-status-pill">
                    <span className="globe-radar-ping"></span>
                    <span>Central India Network</span>
                  </div>
                  <div className="map-live-telemetry">
                    <span className="live-signal-badge"></span>
                    <span className="globe-telemetry">6 Connected Hubs</span>
                  </div>
                </div>

                {/* Filter Strip */}
                <div className="map-filter-strip" role="tablist" aria-label="Campus Network Filter">
                  <button
                    type="button"
                    className={`map-filter-btn ${mapFilter === 'all' ? 'is-active' : ''}`}
                    onClick={() => setMapFilter('all')}
                  >
                    All Campuses (6)
                  </button>
                  <button
                    type="button"
                    className={`map-filter-btn ${mapFilter === 'bhopal' ? 'is-active' : ''}`}
                    onClick={() => {
                      setMapFilter('bhopal');
                      setIsHqSelected(true);
                    }}
                  >
                    Bhopal (HQ)
                  </button>
                  <button
                    type="button"
                    className={`map-filter-btn ${mapFilter === 'mp' ? 'is-active' : ''}`}
                    onClick={() => {
                      setMapFilter('mp');
                      setIsHqSelected(false);
                      rotateTo(0);
                    }}
                  >
                    MP Campuses (5)
                  </button>
                  <button
                    type="button"
                    className={`map-filter-btn ${mapFilter === 'mh' ? 'is-active' : ''}`}
                    onClick={() => {
                      setMapFilter('mh');
                      setIsHqSelected(false);
                      rotateTo(4); // Nagpur
                    }}
                  >
                    Nagpur (MH)
                  </button>
                </div>

                {/* Regional SVG Map */}
                <div className="india-map-viewport" id="indiaMapViewport" title="Interactive Central India Campus Network — Click pins to inspect hubs">
                  <svg className="india-network-svg" viewBox="0 0 660 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Miracle IT Central India Campus Network Map">
                    <defs>
                      <linearGradient id="mapBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#050814" />
                        <stop offset="50%" stopColor="#091024" />
                        <stop offset="100%" stopColor="#0C1530" />
                      </linearGradient>
                      <linearGradient id="mpBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
                        <stop offset="45%" stopColor="#FF7A00" stopOpacity="0.95" />
                        <stop offset="100%" stopColor="#0284C7" stopOpacity="0.85" />
                      </linearGradient>
                      <radialGradient id="centralIndiaGlow" cx="50%" cy="48%" r="58%">
                        <stop offset="0%" stopColor="rgba(37, 99, 235, 0.22)" />
                        <stop offset="40%" stopColor="rgba(255, 122, 0, 0.08)" />
                        <stop offset="75%" stopColor="rgba(14, 165, 233, 0.04)" />
                        <stop offset="100%" stopColor="rgba(15, 23, 42, 0)" />
                      </radialGradient>
                      <linearGradient id="radarSweepGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="rgba(255, 122, 0, 0.32)" />
                        <stop offset="40%" stopColor="rgba(255, 122, 0, 0.1)" />
                        <stop offset="100%" stopColor="rgba(255, 122, 0, 0)" />
                      </linearGradient>
                      <pattern id="networkDotGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                        <circle cx="12" cy="12" r="0.8" fill="rgba(255, 255, 255, 0.09)" />
                      </pattern>
                    </defs>

                    <rect width="660" height="480" rx="18" fill="url(#mapBgGrad)" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1.2" />
                    <rect width="660" height="480" fill="url(#networkDotGrid)" />

                    {/* Regional Outline */}
                    <path
                      d="M 345,35 C 390,45 425,70 460,95 C 510,120 580,140 625,180 C 645,215 635,255 595,285 C 560,310 520,335 480,365 C 460,385 450,445 410,455 C 375,460 360,425 340,390 C 310,380 270,370 230,360 C 180,350 140,335 110,305 C 70,270 45,220 50,175 C 55,130 90,115 135,110 C 180,105 220,95 260,75 C 295,55 320,40 345,35 Z"
                      fill="url(#centralIndiaGlow)"
                      stroke="url(#mpBorderGrad)"
                      strokeWidth="2"
                      strokeDasharray="10,5"
                    />

                    {/* Telemetry Links */}
                    <g fill="none" stroke="rgba(56, 189, 248, 0.22)" strokeWidth="4" strokeLinecap="round">
                      <path d="M 330,230 Q 332,150 345,75" />
                      <path d="M 330,230 Q 435,215 535,225" />
                      <path d="M 330,230 Q 370,320 425,405" />
                      <path d="M 330,230 Q 255,265 190,275" />
                      <path d="M 330,230 Q 210,195 95,175" />
                    </g>

                    {/* Pin 1: Bhopal HQ */}
                    <g
                      className={`map-campus-node map-hub-group ${isHqSelected ? 'is-active' : ''}`}
                      transform="translate(330, 230)"
                      onClick={() => setIsHqSelected(true)}
                      style={{ cursor: 'pointer', opacity: mapFilter === 'all' || mapFilter === 'bhopal' || mapFilter === 'mp' ? 1 : 0.3, transition: 'opacity 0.25s ease' }}
                    >
                      <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(255, 122, 0, 0.4)" strokeWidth="1.8" className="hub-pulse-wave" />
                      <circle cx="0" cy="0" r="16" fill="rgba(255, 122, 0, 0.22)" />
                      <circle cx="0" cy="0" r="9.5" fill="#FF7A00" stroke="#FFFFFF" strokeWidth="2.5" />
                      <g transform="translate(-70, -48)">
                        <rect width="140" height="34" rx="8" fill="#080F26" stroke="#FF7A00" strokeWidth="1.6" />
                        <circle cx="13" cy="17" r="3.5" fill="#10B981" />
                        <text x="24" y="16" fontFamily="'Inter', system-ui, sans-serif" fontSize="9.5" fontWeight="800" fill="#FFFFFF">BHOPAL (HQ)</text>
                        <text x="24" y="27" fontFamily="'Inter', system-ui, sans-serif" fontSize="7.2" fontWeight="600" fill="#CBD5E1">Main Campus • Zone-II</text>
                      </g>
                    </g>

                    {/* Pin 2: Gwalior (index 1) */}
                    <g
                      className={`map-campus-node map-regional-pin ${activeCenterIndex === 1 && !isHqSelected ? 'is-active' : ''}`}
                      transform="translate(345, 75)"
                      onClick={() => { rotateTo(1); setIsHqSelected(false); }}
                      style={{ cursor: 'pointer', opacity: mapFilter === 'all' || mapFilter === 'mp' ? 1 : 0.25, transition: 'opacity 0.25s ease' }}
                    >
                      <circle cx="0" cy="0" r="14" fill="rgba(56, 189, 248, 0.22)" />
                      <circle cx="0" cy="0" r="6.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
                      <g transform="translate(14, -16)">
                        <rect width="96" height="32" rx="7" fill="#080F26" stroke="rgba(56, 189, 248, 0.55)" strokeWidth="1.3" />
                        <text x="14" y="14" fontFamily="'Inter', system-ui, sans-serif" fontSize="9" fontWeight="700" fill="#FFFFFF">Gwalior</text>
                        <text x="14" y="25" fontFamily="'Inter', system-ui, sans-serif" fontSize="7" fontWeight="500" fill="#94A3B8">City Center</text>
                      </g>
                    </g>

                    {/* Pin 3: Jabalpur (index 0) */}
                    <g
                      className={`map-campus-node map-regional-pin ${activeCenterIndex === 0 && !isHqSelected ? 'is-active' : ''}`}
                      transform="translate(535, 225)"
                      onClick={() => { rotateTo(0); setIsHqSelected(false); }}
                      style={{ cursor: 'pointer', opacity: mapFilter === 'all' || mapFilter === 'mp' ? 1 : 0.25, transition: 'opacity 0.25s ease' }}
                    >
                      <circle cx="0" cy="0" r="14" fill="rgba(56, 189, 248, 0.22)" />
                      <circle cx="0" cy="0" r="6.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
                      <g transform="translate(14, -16)">
                        <rect width="98" height="32" rx="7" fill="#080F26" stroke="rgba(56, 189, 248, 0.55)" strokeWidth="1.3" />
                        <text x="14" y="14" fontFamily="'Inter', system-ui, sans-serif" fontSize="9" fontWeight="700" fill="#FFFFFF">Jabalpur</text>
                        <text x="14" y="25" fontFamily="'Inter', system-ui, sans-serif" fontSize="7" fontWeight="500" fill="#94A3B8">Napier Town</text>
                      </g>
                    </g>

                    {/* Pin 4: Nagpur (index 4) */}
                    <g
                      className={`map-campus-node map-regional-pin ${activeCenterIndex === 4 && !isHqSelected ? 'is-active' : ''}`}
                      transform="translate(425, 405)"
                      onClick={() => { rotateTo(4); setIsHqSelected(false); }}
                      style={{ cursor: 'pointer', opacity: mapFilter === 'all' || mapFilter === 'mh' ? 1 : 0.25, transition: 'opacity 0.25s ease' }}
                    >
                      <circle cx="0" cy="0" r="14" fill="rgba(56, 189, 248, 0.22)" />
                      <circle cx="0" cy="0" r="6.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
                      <g transform="translate(14, -16)">
                        <rect width="98" height="32" rx="7" fill="#080F26" stroke="rgba(56, 189, 248, 0.55)" strokeWidth="1.3" />
                        <text x="14" y="14" fontFamily="'Inter', system-ui, sans-serif" fontSize="9" fontWeight="700" fill="#FFFFFF">Nagpur</text>
                        <text x="14" y="25" fontFamily="'Inter', system-ui, sans-serif" fontSize="7" fontWeight="500" fill="#94A3B8">Sitabuldi (MH)</text>
                      </g>
                    </g>

                    {/* Pin 5: Ujjain (index 3) */}
                    <g
                      className={`map-campus-node map-regional-pin ${activeCenterIndex === 3 && !isHqSelected ? 'is-active' : ''}`}
                      transform="translate(190, 275)"
                      onClick={() => { rotateTo(3); setIsHqSelected(false); }}
                      style={{ cursor: 'pointer', opacity: mapFilter === 'all' || mapFilter === 'mp' ? 1 : 0.25, transition: 'opacity 0.25s ease' }}
                    >
                      <circle cx="0" cy="0" r="14" fill="rgba(56, 189, 248, 0.22)" />
                      <circle cx="0" cy="0" r="6.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
                      <g transform="translate(-104, -16)">
                        <rect width="92" height="32" rx="7" fill="#080F26" stroke="rgba(56, 189, 248, 0.55)" strokeWidth="1.3" />
                        <text x="14" y="14" fontFamily="'Inter', system-ui, sans-serif" fontSize="9" fontWeight="700" fill="#FFFFFF">Ujjain</text>
                        <text x="14" y="25" fontFamily="'Inter', system-ui, sans-serif" fontSize="7" fontWeight="500" fill="#94A3B8">Malipura</text>
                      </g>
                    </g>

                    {/* Pin 6: Ratlam (index 2) */}
                    <g
                      className={`map-campus-node map-regional-pin ${activeCenterIndex === 2 && !isHqSelected ? 'is-active' : ''}`}
                      transform="translate(95, 175)"
                      onClick={() => { rotateTo(2); setIsHqSelected(false); }}
                      style={{ cursor: 'pointer', opacity: mapFilter === 'all' || mapFilter === 'mp' ? 1 : 0.25, transition: 'opacity 0.25s ease' }}
                    >
                      <circle cx="0" cy="0" r="14" fill="rgba(56, 189, 248, 0.22)" />
                      <circle cx="0" cy="0" r="6.5" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="2" />
                      <g transform="translate(-104, -16)">
                        <rect width="94" height="32" rx="7" fill="#080F26" stroke="rgba(56, 189, 248, 0.55)" strokeWidth="1.3" />
                        <text x="14" y="14" fontFamily="'Inter', system-ui, sans-serif" fontSize="9" fontWeight="700" fill="#FFFFFF">Ratlam</text>
                        <text x="14" y="25" fontFamily="'Inter', system-ui, sans-serif" fontSize="7" fontWeight="500" fill="#94A3B8">Station Rd</text>
                      </g>
                    </g>
                  </svg>
                </div>

                {/* Telemetry Metrics Bar */}
                <div className="globe-metrics-bar">
                  <div className="globe-metric-col">
                    <span className="globe-metric-num">6</span>
                    <span className="globe-metric-lbl">Active Campuses</span>
                  </div>
                  <div className="globe-metric-sep"></div>
                  <div className="globe-metric-col">
                    <span className="globe-metric-num">100%</span>
                    <span className="globe-metric-lbl">In-Person Labs</span>
                  </div>
                  <div className="globe-metric-sep"></div>
                  <div className="globe-metric-col">
                    <span className="globe-metric-num">Central IN</span>
                    <span className="globe-metric-lbl">Hiring Network</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
