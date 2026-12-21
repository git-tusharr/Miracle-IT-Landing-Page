import Script from 'next/script';
import { fullstackLandingHtml } from '@/components/meta-ads/fullstack-landing';

export const metadata = {
  title: 'Full Stack Web Development Course (MERN + PostgreSQL + AI) | Miracle IT Career Academy Bhopal',
  description: "Central India's premier job-ready Full Stack Web Development course in M.P. Nagar, Bhopal. Master React, Node.js, PostgreSQL, MongoDB, Docker & AI APIs with live capstones.",
  robots: {
    index: false,
    follow: false
  },
  icons: {
    icon: '/MetaAds/fullstack-landing/assets/img/favicon.png',
    apple: '/MetaAds/fullstack-landing/assets/img/emblem.png'
  }
};

export default function FullstackLandingPage() {
  return (
    <>
      <link rel="preload" href="/MetaAds/fullstack-landing/assets/fonts/sora.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/MetaAds/fullstack-landing/assets/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="stylesheet" href="/MetaAds/fullstack-landing/css/style.css" />
      <div dangerouslySetInnerHTML={{ __html: fullstackLandingHtml }} />
      <Script src="/MetaAds/fullstack-landing/js/main.js" strategy="afterInteractive" />
    </>
  );
}
