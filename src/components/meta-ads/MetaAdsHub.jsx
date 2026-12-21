'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const CAMPAIGNS = [
  {
    id: 'aiml',
    icon: '🤖',
    tag: 'Python • PyTorch',
    title: 'AI & Machine Learning',
    desc: 'In-lab AI & ML practical training from Python to Deep Learning & Generative AI in Bhopal.',
    path: 'aiml-landing/'
  },
  {
    id: 'data-analytics',
    icon: '📊',
    tag: 'Excel • Power BI',
    title: 'Data Analytics',
    desc: 'Job-ready data analytics with Excel, SQL, Tableau, Python, and interactive Power BI dashboards.',
    path: 'data-analytics-landing/'
  },
  {
    id: 'data-science',
    icon: '🔬',
    tag: 'Math • ML Models',
    title: 'Data Science',
    desc: 'Applied Data Science with statistics, Python libraries, machine learning models, and real business deployments.',
    path: 'data-science-landing/'
  },
  {
    id: 'fullstack',
    icon: '💻',
    tag: 'MERN + Cloud + AI',
    title: 'Full Stack Web Dev',
    desc: 'Full Stack development with React 19, Node.js, Express, PostgreSQL, MongoDB, and AI API integrations.',
    path: 'fullstack-landing/'
  }
];

export default function MetaAdsHub() {
  const [domainSelect, setDomainSelect] = useState('https://miracleitindia.com');
  const [customDomain, setCustomDomain] = useState('');
  const [courseSelect, setCourseSelect] = useState('MetaAds/aiml-landing/');
  const [campaignName, setCampaignName] = useState('meta_bhopal_admissions_2026');
  const [adsetName, setAdsetName] = useState('bhopal_colleges_18_25');
  const [adCreative, setAdCreative] = useState('video_placement_proof_v1');
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
      setDomainSelect(window.location.origin);
    }
  }, []);

  const activeDomain =
    domainSelect === 'custom'
      ? customDomain.trim().replace(/\/+$/, '') || (typeof window !== 'undefined' ? window.location.origin : 'https://miracleitindia.com')
      : domainSelect;

  const generatedUrl = `${activeDomain}/${courseSelect}?utm_source=meta&utm_medium=paid_social&utm_campaign=${encodeURIComponent(campaignName.trim() || 'meta_campaign')}&utm_content=${encodeURIComponent(adsetName.trim() || 'adset_01')}&utm_term=${encodeURIComponent(adCreative.trim() || 'creative_v1')}`;

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2500);
  };

  const copyText = async (text, successMsg) => {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg);
    } catch {
      window.prompt('Copy this URL:', text);
    }
  };

  return (
    <>
      <div className="container">
        <header className="header">
          <div className="badge">
            <span className="badge-dot"></span>
            Meta Ads Campaign Portal &bull; Live &amp; Configured
          </div>
          <h1>Meta Ads Course Landing Pages</h1>
          <p className="subtitle">
            Direct URLs and campaign UTM generator for Meta (Facebook &amp; Instagram) Ads. Each course page is isolated
            with independent lead forms, Pixel tracking, and UTM attribution.
          </p>
        </header>

        <div className="grid">
          {CAMPAIGNS.map((c) => (
            <div className="card" id={`card-${c.id}`} key={c.id}>
              <div className="card-top">
                <div className="course-icon">{c.icon}</div>
                <span className="card-tag">{c.tag}</span>
              </div>
              <h2>{c.title}</h2>
              <p>{c.desc}</p>
              <div className="url-box">
                <span className="url-text" id={`url-${c.id}`}>/MetaAds/{c.path}</span>
              </div>
              <div className="card-actions">
                <Link href={`/MetaAds/${c.path}`} className="btn btn-primary" target="_blank">
                  Open Page ↗
                </Link>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => copyText(`${activeDomain}/MetaAds/${c.path}`, `Copied: ${activeDomain}/MetaAds/${c.path}`)}
                >
                  Copy URL 📋
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="tool-section">
          <div className="tool-header">
            <div className="badge" style={{ marginBottom: '8px' }}>Ad Manager Ready</div>
            <h3>⚡ Meta Ads Campaign URL &amp; UTM Generator</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              Configure your ad set and creative names to instantly generate attribution URLs with full tracking.
            </p>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="domainSelect">Website Base Domain</label>
              <select id="domainSelect" value={domainSelect} onChange={(e) => setDomainSelect(e.target.value)}>
                <option value="https://miracleitindia.com">Production: https://miracleitindia.com</option>
                <option value="http://localhost:3000">Local Testing: http://localhost:3000</option>
                <option value="custom">Custom Domain...</option>
              </select>
            </div>

            {domainSelect === 'custom' && (
              <div className="form-group" id="customDomainGroup">
                <label htmlFor="customDomain">Enter Custom Domain</label>
                <input
                  type="text"
                  id="customDomain"
                  value={customDomain}
                  onChange={(e) => setCustomDomain(e.target.value)}
                  placeholder="https://yourcustomdomain.com"
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="courseSelect">Target Course Landing Page</label>
              <select id="courseSelect" value={courseSelect} onChange={(e) => setCourseSelect(e.target.value)}>
                <option value="MetaAds/aiml-landing/">AI &amp; Machine Learning (/MetaAds/aiml-landing/)</option>
                <option value="MetaAds/data-analytics-landing/">Data Analytics (/MetaAds/data-analytics-landing/)</option>
                <option value="MetaAds/data-science-landing/">Data Science (/MetaAds/data-science-landing/)</option>
                <option value="MetaAds/fullstack-landing/">Full Stack Web Dev (/MetaAds/fullstack-landing/)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="campaignName">Campaign Name (utm_campaign)</label>
              <input
                type="text"
                id="campaignName"
                value={campaignName}
                onChange={(e) => setCampaignName(e.target.value)}
                placeholder="e.g. meta_bhopal_freshers"
              />
            </div>

            <div className="form-group">
              <label htmlFor="adsetName">Ad Set / Audience (utm_content)</label>
              <input
                type="text"
                id="adsetName"
                value={adsetName}
                onChange={(e) => setAdsetName(e.target.value)}
                placeholder="e.g. cs_students_zone2"
              />
            </div>

            <div className="form-group">
              <label htmlFor="adCreative">Ad Creative Name (utm_term)</label>
              <input
                type="text"
                id="adCreative"
                value={adCreative}
                onChange={(e) => setAdCreative(e.target.value)}
                placeholder="e.g. carousel_student_hired"
              />
            </div>
          </div>

          <div className="output-box">
            <div className="output-header">
              <span>Final Meta Ads Destination URL (Paste in Ads Manager)</span>
              <span style={{ color: 'var(--accent-green)' }}>● UTM &amp; fbclid capture ready</span>
            </div>
            <div className="output-url" id="generatedUrl">{generatedUrl}</div>
            <button
              type="button"
              className="btn btn-primary copy-btn"
              onClick={() => copyText(generatedUrl, 'Copied Destination URL for Meta Ads!')}
            >
              <span>📋 Copy Destination URL</span>
            </button>
          </div>
        </div>

        <div className="docs-section">
          <h3>🚀 Quick Checklist Before Launching Ads</h3>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-num">1</div>
              <h4>Meta Pixel ID</h4>
              <p>
                Open <code>js/main.js</code> in each course folder and set <code>metaPixelId: &apos;YOUR_ID&apos;</code>.
                The page will auto-fire <code>PageView</code>, <code>Lead</code>, and <code>Contact</code> events.
              </p>
            </div>
            <div className="step-card">
              <div className="step-num">2</div>
              <h4>Lead CRM Webhook</h4>
              <p>
                Paste your Google Sheets Web App URL or CRM endpoint into <code>leadEndpoint</code> in{' '}
                <code>js/main.js</code>. The form submits name, phone, status, UTMs &amp; Meta cookies.
              </p>
            </div>
            <div className="step-card">
              <div className="step-num">3</div>
              <h4>Ad Manager URL</h4>
              <p>
                In Meta Ads Manager, set the campaign objective to <strong>Leads</strong>. Paste the generated Destination
                URL into the &ldquo;Website URL&rdquo; box for each ad.
              </p>
            </div>
            <div className="step-card">
              <div className="step-num">4</div>
              <h4>Clean URL Aliases</h4>
              <p>
                Short aliases are active on the server: <code>/meta/aiml</code>, <code>/meta/data-analytics</code>,{' '}
                <code>/meta/data-science</code>, and <code>/meta/fullstack</code> route directly to these Next.js pages.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className={`toast ${toastMsg ? 'show' : ''}`} id="toast">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M20 6L9 17l-5-5" />
        </svg>
        <span id="toastMsg">{toastMsg || 'URL copied to clipboard!'}</span>
      </div>
    </>
  );
}
