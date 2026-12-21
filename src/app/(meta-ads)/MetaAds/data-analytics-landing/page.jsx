import Script from 'next/script';
import { dataAnalyticsLandingHtml } from '@/components/meta-ads/data-analytics-landing';

export const metadata = {
  title: 'Data Analytics Course in Bhopal | Excel, SQL, Python & Power BI | Miracle IT Career Academy',
  description: 'Job-ready Data Analytics course in M.P. Nagar, Bhopal. Learn Excel, SQL, data visualization, Power BI, Tableau & Python with live dashboards and mentor support. Book a free counselling & demo class.',
  robots: {
    index: false,
    follow: false
  },
  icons: {
    icon: '/MetaAds/data-analytics-landing/assets/img/favicon.png',
    apple: '/MetaAds/data-analytics-landing/assets/img/emblem.png'
  }
};

export default function DataAnalyticsLandingPage() {
  return (
    <>
      <link rel="preload" href="/MetaAds/data-analytics-landing/assets/fonts/sora.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/MetaAds/data-analytics-landing/assets/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="stylesheet" href="/MetaAds/data-analytics-landing/css/style.css" />
      <div dangerouslySetInnerHTML={{ __html: dataAnalyticsLandingHtml }} />
      <Script src="/MetaAds/data-analytics-landing/js/main.js" strategy="afterInteractive" />
    </>
  );
}
