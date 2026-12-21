import Script from 'next/script';
import { aimlLandingHtml } from '@/components/meta-ads/aiml-landing';

export const metadata = {
  title: 'AI & Machine Learning Course in Bhopal | Python to Deep Learning | Miracle IT Career Academy',
  description: 'Job-ready AI and Machine Learning course in M.P. Nagar, Bhopal. Start with Python and build up to machine learning, deep learning and live projects with mentor support. Book a free counselling & demo class.',
  robots: {
    index: false,
    follow: false
  },
  icons: {
    icon: '/MetaAds/aiml-landing/assets/img/favicon.png',
    apple: '/MetaAds/aiml-landing/assets/img/emblem.png'
  }
};

export default function AimlLandingPage() {
  return (
    <>
      <link rel="preload" href="/MetaAds/aiml-landing/assets/fonts/sora.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="preload" href="/MetaAds/aiml-landing/assets/fonts/inter.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <link rel="stylesheet" href="/MetaAds/aiml-landing/css/style.css" />
      <div dangerouslySetInnerHTML={{ __html: aimlLandingHtml }} />
      <Script src="/MetaAds/aiml-landing/js/main.js" strategy="afterInteractive" />
    </>
  );
}
