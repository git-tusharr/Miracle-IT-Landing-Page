import Script from 'next/script';
import { dataScienceLandingHtml } from '@/components/meta-ads/data-science-landing';

export const metadata = {
  title: 'Data Science Course in Bhopal | Python, Statistics & Machine Learning | Miracle IT Career Academy',
  description: 'Job-ready Data Science course in M.P. Nagar, Bhopal. Learn Python, statistics, SQL, machine learning, NLP & end-to-end projects with mentor support. Book a free counselling & demo class.',
  robots: {
    index: false,
    follow: false
  },
  icons: {
    icon: '/MetaAds/data-science-landing/assets/img/favicon.png',
    apple: '/MetaAds/data-science-landing/assets/img/emblem.png'
  }
};

export default function DataScienceLandingPage() {
  return (
    <>
      <link rel="preload" href="/MetaAds/data-science-landing/assets/fonts/sora.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/MetaAds/data-science-landing/assets/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="stylesheet" href="/MetaAds/data-science-landing/css/style.css" />
      <div dangerouslySetInnerHTML={{ __html: dataScienceLandingHtml }} />
      <Script src="/MetaAds/data-science-landing/js/main.js" strategy="afterInteractive" />
    </>
  );
}
