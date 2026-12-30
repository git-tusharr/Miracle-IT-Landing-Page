'use client';

import styles from './TechIconsBackground.module.css';

const TECH_LAYERS = [
  {
    id: 'far',
    duration: '54s',
    items: [
      {
        id: 'terminal',
        label: 'Linux',
        showLabel: false,
        accent: '#94A3B8',
        glow: 'rgba(148, 163, 184, 0.28)',
        style: { top: '16%', left: '19%', '--size': '40px', '--rot': '9deg', '--opacity': '0.32', '--blur': '0.4px' },
        hideOnTablet: true,
        hideOnMobile: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="16" rx="3" />
            <polyline points="7 9 10 12 7 15" />
            <line x1="12" y1="15" x2="17" y2="15" />
          </svg>
        )
      },
      {
        id: 'database-left',
        label: 'SQL',
        showLabel: false,
        accent: '#38BDF8',
        glow: 'rgba(56, 189, 248, 0.34)',
        style: { top: '56%', left: '16.5%', '--size': '38px', '--rot': '4deg', '--opacity': '0.28', '--blur': '0.6px' },
        hideOnTablet: true,
        hideOnMobile: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <ellipse cx="12" cy="5.5" rx="8" ry="3" />
            <path d="M4 5.5v13c0 1.66 3.58 3 8 3s8-1.34 8-3v-13" />
            <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
          </svg>
        )
      },
      {
        id: 'git',
        label: 'Git',
        showLabel: false,
        accent: '#F05032',
        glow: 'rgba(240, 80, 50, 0.35)',
        style: { top: '82%', left: '20%', '--size': '42px', '--rot': '-6deg', '--opacity': '0.38' },
        hideOnTablet: true,
        hideOnMobile: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="6" r="2.2" />
            <circle cx="18" cy="6" r="2.2" />
            <circle cx="6" cy="18" r="2.2" />
            <line x1="6" y1="8.2" x2="6" y2="15.8" />
            <path d="M18 8.2c0 3.2-2.2 4.8-6 4.8s-6 .8-6 2.8" />
          </svg>
        )
      },
      {
        id: 'typescript',
        label: 'TS',
        showLabel: false,
        accent: '#3178C6',
        glow: 'rgba(49, 120, 198, 0.42)',
        style: { top: '22%', right: '19.5%', '--size': '40px', '--rot': '-10deg', '--opacity': '0.35', '--blur': '0.4px' },
        hideOnTablet: true,
        hideOnMobile: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" fillOpacity="0.2" stroke="#60A5FA" strokeWidth="1.6" />
            <text x="12" y="16" textAnchor="middle" fill="#60A5FA" fontSize="10.2" fontWeight="800" fontFamily="system-ui, sans-serif">TS</text>
          </svg>
        )
      },
      {
        id: 'analytics',
        label: 'Power BI',
        showLabel: false,
        accent: '#06B6D4',
        glow: 'rgba(6, 182, 212, 0.36)',
        style: { top: '59%', right: '17%', '--size': '40px', '--rot': '5deg', '--opacity': '0.3', '--blur': '0.5px' },
        hideOnTablet: true,
        hideOnMobile: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round">
            <line x1="6" y1="19" x2="6" y2="12" />
            <line x1="12" y1="19" x2="12" y2="6" />
            <line x1="18" y1="19" x2="18" y2="9" />
          </svg>
        )
      },
      {
        id: 'nodejs',
        label: 'Node.js',
        showLabel: false,
        accent: '#68A063',
        glow: 'rgba(104, 160, 99, 0.38)',
        style: { top: '84%', right: '21%', '--size': '42px', '--rot': '7deg', '--opacity': '0.4' },
        hideOnTablet: true,
        hideOnMobile: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
            <polygon points="12 2.5 20.5 7.25 20.5 16.75 12 21.5 3.5 16.75 3.5 7.25 12 2.5" />
            <text x="12" y="14.5" textAnchor="middle" fill="currentColor" stroke="none" fontSize="6.4" fontWeight="800" fontFamily="system-ui, sans-serif">JS</text>
          </svg>
        )
      }
    ]
  },
  {
    id: 'mid',
    duration: '38s',
    items: [
      {
        id: 'python',
        label: 'Python',
        showLabel: true,
        accent: '#FFD43B',
        glow: 'rgba(55, 118, 171, 0.45)',
        style: { top: '28%', left: '11%', '--size': '48px', '--rot': '6deg', '--opacity': '0.58' },
        hideOnMobile: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none">
            <path
              d="M11.9 2.5c-4.7 0-4.4 2.04-4.4 2.04l.01 2.12h4.47v.64H5.74S2.5 6.93 2.5 11.7c0 4.77 2.83 4.6 2.83 4.6h1.69v-2.22s-.09-2.83 2.78-2.83h4.79s2.69.04 2.69-2.6V4.94s.41-2.44-5.38-2.44Zm-2.65 1.41a.88.88 0 1 1 0 1.76.88.88 0 0 1 0-1.76Z"
              fill="#3776AB"
            />
            <path
              d="M12.1 21.5c4.7 0 4.4-2.04 4.4-2.04l-.01-2.12h-4.47v-.64h6.24s3.24.37 3.24-4.4c0-4.77-2.83-4.6-2.83-4.6h-1.69v2.22s.09 2.83-2.78 2.83H9.41s-2.69-.04-2.69 2.6v3.71s-.41 2.44 5.38 2.44Zm2.65-1.41a.88.88 0 1 1 0-1.76.88.88 0 0 1 0 1.76Z"
              fill="#FFD43B"
            />
          </svg>
        )
      },
      {
        id: 'code-brackets',
        label: 'HTML',
        showLabel: false,
        accent: '#FF7A00',
        glow: 'rgba(255, 122, 0, 0.35)',
        style: { top: '66%', left: '3.5%', '--size': '44px', '--rot': '-11deg', '--opacity': '0.46' },
        hideOnMobile: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="8 6 2 12 8 18" />
            <polyline points="16 6 22 12 16 18" />
            <line x1="13.5" y1="4.5" x2="10.5" y2="19.5" />
          </svg>
        )
      },
      {
        id: 'javascript',
        label: 'JS',
        showLabel: false,
        accent: '#F7DF1E',
        glow: 'rgba(247, 223, 30, 0.36)',
        style: { top: '32%', right: '11.5%', '--size': '46px', '--rot': '-7deg', '--opacity': '0.58' },
        hideOnMobile: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" fillOpacity="0.16" stroke="#F7DF1E" strokeWidth="1.6" />
            <text x="12" y="16" textAnchor="middle" fill="#F7DF1E" fontSize="10.5" fontWeight="800" fontFamily="system-ui, sans-serif">JS</text>
          </svg>
        )
      },
      {
        id: 'aws-cloud',
        label: 'Cloud',
        showLabel: true,
        accent: '#FF9900',
        glow: 'rgba(255, 153, 0, 0.38)',
        style: { top: '68%', right: '4%', '--size': '48px', '--rot': '6deg', '--opacity': '0.58' },
        hideOnMobile: true,
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17.5 19H7a4.5 4.5 0 0 1-.4-8.98A6 6 0 0 1 18.2 9a4 4 0 0 1-.7 10Z" />
          </svg>
        )
      }
    ]
  },
  {
    id: 'near',
    duration: '26s',
    items: [
      {
        id: 'react',
        label: 'React',
        showLabel: true,
        accent: '#61DAFB',
        glow: 'rgba(97, 218, 251, 0.42)',
        style: { top: '14%', left: '5%', '--size': '52px', '--rot': '-8deg', '--opacity': '0.68' },
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
            <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
            <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
          </svg>
        )
      },
      {
        id: 'docker',
        label: 'Docker',
        showLabel: true,
        accent: '#2496ED',
        glow: 'rgba(36, 150, 237, 0.38)',
        style: { top: '72%', left: '9%', '--size': '50px', '--rot': '5deg', '--opacity': '0.6' },
        icon: (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 7h2.2v2.2H13V7Zm-3 0h2.2v2.2H10V7Zm-3 0h2.2v2.2H7V7Zm3-3h2.2v2.2H10V4Zm3 0h2.2v2.2H13V4Zm-9 6h2.2v2.2H4V10Zm3 0h2.2v2.2H7V10Zm3 0h2.2v2.2H10V10Zm3 0h2.2v2.2H13V10Zm7.75 1.75c-.55-.38-1.46-.45-2.2-.3-.2-.77-.64-1.46-1.35-1.95l-.45-.3-.31.44c-.42.6-.55 1.56-.4 2.34.12.53.4 1.01.83 1.35-.43.24-.94.37-1.45.37H2.5c-.26 1.54.03 3.45.98 4.86C4.63 19.26 6.45 20 8.9 20c5.05 0 8.83-2.3 10.62-6.52.71.03 2.13.02 2.86-1.42.06-.11.24-.52.3-.72l-.44-.27c-.45-.25-1.02-.3-1.49-.32Z" />
          </svg>
        )
      },
      {
        id: 'ai-nodes',
        label: 'AI / ML',
        showLabel: true,
        accent: '#C084FC',
        glow: 'rgba(168, 85, 247, 0.42)',
        style: { top: '16%', right: '5.5%', '--size': '52px', '--rot': '8deg', '--opacity': '0.66' },
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="5" r="2.2" />
            <circle cx="5.5" cy="17.5" r="2.2" />
            <circle cx="18.5" cy="17.5" r="2.2" />
            <circle cx="12" cy="13" r="2.2" fill="currentColor" fillOpacity="0.35" />
            <line x1="12" y1="7.2" x2="12" y2="10.8" />
            <line x1="10.1" y1="14.2" x2="7.3" y2="16.3" />
            <line x1="13.9" y1="14.2" x2="16.7" y2="16.3" />
            <line x1="7.7" y1="17.5" x2="16.3" y2="17.5" strokeOpacity="0.45" />
          </svg>
        )
      },
      {
        id: 'cyber-shield',
        label: 'Cyber',
        showLabel: true,
        accent: '#22C55E',
        glow: 'rgba(34, 197, 94, 0.38)',
        style: { top: '74%', right: '9.5%', '--size': '50px', '--rot': '-6deg', '--opacity': '0.6' },
        icon: (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2.8 4.5 6v5.7c0 4.9 3.2 8.7 7.5 9.8 4.3-1.1 7.5-4.9 7.5-9.8V6L12 2.8Z" />
            <polyline points="8.8 12.1 11 14.3 15.4 9.7" />
          </svg>
        )
      }
    ]
  }
];

function renderItems(items, keyPrefix) {
  return items.map((item) => {
    const classes = [
      styles.iconBadge,
      item.showLabel ? styles.iconBadgeWithLabel : '',
      item.hideOnTablet ? styles.hideOnTablet : '',
      item.hideOnMobile ? styles.hideOnMobile : ''
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div
        key={`${keyPrefix}-${item.id}`}
        className={classes}
        style={{
          ...item.style,
          '--accent': item.accent,
          '--glow': item.glow
        }}
      >
        {item.icon}
        {item.showLabel && <span className={styles.iconBadgeLabel}>{item.label}</span>}
      </div>
    );
  });
}

export default function TechIconsBackground() {
  return (
    <div className={styles.techBg} aria-hidden="true">
      <div className={styles.techBgGrid} />
      <div className={styles.iconsLayer}>
        {TECH_LAYERS.map((layer) => (
          <div
            key={layer.id}
            className={styles.layerTrack}
            style={{ '--layer-dur': layer.duration }}
          >
            <div className={styles.layerTile}>{renderItems(layer.items, `${layer.id}-a`)}</div>
            <div className={`${styles.layerTile} ${styles.layerTileClone}`}>
              {renderItems(layer.items, `${layer.id}-b`)}
            </div>
          </div>
        ))}
      </div>
      <div className={styles.techBgMask} />
    </div>
  );
}
