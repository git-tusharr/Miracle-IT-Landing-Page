import Script from 'next/script';
import { Suspense } from 'react';
import './globals.css';
import UtmTracker from '@/components/common/UtmTracker';
import MotionEffects from '@/components/common/MotionEffects';
import ScrollProgressBar from '@/components/layout/ScrollProgressBar';

export const metadata = {
  metadataBase: new URL('https://miracleitindia.com'),
  title: {
    default: 'Career Counselling & IT Courses in Bhopal | Miracle IT Career Academy',
    template: '%s | Miracle IT Career Academy'
  },
  description: 'Confused about your IT career? Explore Full Stack, Data Analytics, AI/ML & Cybersecurity with free 1-on-1 career counselling in M.P. Nagar, Bhopal at Miracle IT Career Academy.',
  keywords: [
    'Career counselling Bhopal',
    'IT courses Bhopal',
    'Full Stack developer Bhopal',
    'Data Analytics Bhopal',
    'AI ML Bhopal',
    'Miracle IT Bhopal'
  ],
  authors: [{ name: 'Miracle IT Career Academy' }],
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://miracleitindia.com/',
    siteName: 'Miracle IT Career Academy',
    title: 'Career Counselling & IT Courses in Bhopal | Miracle IT Career Academy',
    description: 'Confused about your IT career? Explore Full Stack, Data Analytics, AI/ML & Cybersecurity with free 1-on-1 career counselling in M.P. Nagar, Bhopal.',
    images: [
      {
        url: '/assets/images/miracle-it-logo-dark.png',
        width: 1200,
        height: 630,
        alt: 'Miracle IT Career Academy'
      }
    ]
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=2026.1' },
      { url: '/assets/images/favicon-16x16.png?v=2026.1', sizes: '16x16', type: 'image/png' },
      { url: '/assets/images/favicon-32x32.png?v=2026.1', sizes: '32x32', type: 'image/png' },
      { url: '/assets/images/favicon-48x48.png?v=2026.1', sizes: '48x48', type: 'image/png' },
      { url: '/assets/images/favicon-96x96.png?v=2026.1', sizes: '96x96', type: 'image/png' },
      { url: '/assets/images/favicon-192x192.png?v=2026.1', sizes: '192x192', type: 'image/png' }
    ],
    apple: [
      { url: '/assets/images/apple-touch-icon.png?v=2026.1', sizes: '180x180', type: 'image/png' }
    ]
  },
  manifest: '/site.webmanifest'
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'EducationalOrganization',
  name: 'Miracle IT Career Academy',
  description: 'Career counselling and career-focused IT courses in Full Stack, Data Analytics, AI/ML, and Cybersecurity in Bhopal.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bhopal',
    addressRegion: 'Madhya Pradesh',
    addressCountry: 'IN',
    streetAddress: 'Plot No.80, 3rd Floor, Aakriti Complex, Zone-2, M.P. Nagar'
  },
  telephone: '+917880003127',
  email: 'info@miracleinfoserv.com',
  areaServed: 'Bhopal'
};

export default function SiteRootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Google Tag Manager Script */}
        <Script id="gtm" strategy="afterInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-MDQDZVJV');`}
        </Script>

        {/* Meta Pixel Code */}
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '1000423829425342');
          fbq('track', 'PageView');`}
        </Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-MDQDZVJV"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        <noscript>
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1000423829425342&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>

        <ScrollProgressBar />
        <MotionEffects />
        <Suspense fallback={null}>
          <UtmTracker />
        </Suspense>

        {children}
      </body>
    </html>
  );
}
