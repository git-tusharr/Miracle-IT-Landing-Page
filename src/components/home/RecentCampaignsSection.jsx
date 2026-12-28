'use client';

import Link from 'next/link';
import { getWhatsAppUrl } from '@/config/siteConfig';
import { trackEvent } from '@/utils/analytics';
import styles from './RecentCampaignsSection.module.css';

/**
 * Update this list anytime to publish festival offers, batch launches,
 * or limited-time campus campaigns.
 */
const CAMPAIGNS = [
  {
    id: 'festive-offer',
    badge: 'Festival Special',
    status: 'Active Offer',
    tone: 'toneOrange',
    title: 'New Year & Festive Career Offer',
    description:
      'Special enrollment benefits and complimentary career counselling on flagship classroom programs at our Bhopal campus.',
    meta: 'Full Stack • Data Analytics • AI/ML',
    ctaLabel: 'Claim Offer',
    href: getWhatsAppUrl(
      'Hello Miracle IT, I would like details about your current festive & New Year course offer.'
    ),
    external: true
  },
  {
    id: 'ai-data-batch',
    badge: 'New Batch',
    status: 'Admissions Open',
    tone: 'toneBlue',
    title: 'AI/ML & Data Analytics Upcoming Batch',
    description:
      'Hands-on offline lab training covering Python, real-world projects, mentor reviews, and structured placement support.',
    meta: 'Morning & Evening Batches',
    ctaLabel: 'Explore Course',
    href: '/ai-ml-course-bhopal/',
    external: false
  },
  {
    id: 'free-demo-workshop',
    badge: 'Campus Drive',
    status: 'Free Entry',
    tone: 'toneEmerald',
    title: 'Free Career Roadmap & Demo Session',
    description:
      'Visit M.P. Nagar HQ for a one-on-one counselling session and live lab walkthrough to pick the right IT career track.',
    meta: 'Mon–Sat • 10 AM – 7 PM',
    ctaLabel: 'Book Free Visit',
    href: '#counselling-form',
    external: false
  }
];

function CampaignIcon({ id }) {
  if (id === 'festive-offer') {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 12v10H4V12" />
        <path d="M2 7h20v5H2z" />
        <path d="M12 22V7" />
        <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
        <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
      </svg>
    );
  }
  if (id === 'ai-data-batch') {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    );
  }
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

export default function RecentCampaignsSection() {
  const handleCampaignClick = (campaign) => {
    trackEvent('cta_click', {
      cta_type: 'campaign_card',
      cta_text: campaign.ctaLabel,
      campaign_id: campaign.id,
      section: 'recent_campaigns'
    });
  };

  return (
    <section
      className={styles.section}
      id="recent-campaigns"
      data-theme="obsidian"
      aria-labelledby="recent-campaigns-heading"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.header}>
          <div className={styles.headerText}>
            <span className={styles.pill}>
              <span className={styles.pillDot} aria-hidden="true"></span>
              RECENT CAMPAIGNS &amp; OFFERS
            </span>
            <h2 id="recent-campaigns-heading" className={styles.title}>
              Latest Offers, Festival Drives &amp; New Batches
            </h2>
            <p className={styles.subtitle}>
              Current announcements, seasonal enrollment benefits, and upcoming classroom sessions.
            </p>
          </div>

          <Link href="#courses" className={styles.viewAllLink}>
            <span>View All Courses</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        <div className={styles.grid} role="list">
          {CAMPAIGNS.map((campaign) => (
            <article
              key={campaign.id}
              className={`${styles.card} ${styles[campaign.tone]}`}
              role="listitem"
            >
              <div className={styles.cardTop}>
                <span className={styles.badge}>
                  <CampaignIcon id={campaign.id} />
                  {campaign.badge}
                </span>
                <span className={styles.status}>{campaign.status}</span>
              </div>

              <h3 className={styles.cardTitle}>{campaign.title}</h3>
              <p className={styles.cardDesc}>{campaign.description}</p>

              <div className={styles.cardMeta}>
                <span className={styles.metaText}>{campaign.meta}</span>
                {campaign.external ? (
                  <a
                    href={campaign.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.cta}
                    onClick={() => handleCampaignClick(campaign)}
                  >
                    <span>{campaign.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </a>
                ) : (
                  <Link
                    href={campaign.href}
                    className={styles.cta}
                    onClick={() => handleCampaignClick(campaign)}
                  >
                    <span>{campaign.ctaLabel}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
