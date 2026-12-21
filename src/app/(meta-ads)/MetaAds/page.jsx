import './hub.css';
import MetaAdsHub from '@/components/meta-ads/MetaAdsHub';

export const metadata = {
  title: 'Meta Ads Campaign Hub | Miracle IT Career Academy',
  robots: {
    index: false,
    follow: false
  },
  icons: {
    icon: '/favicon.ico'
  }
};

export default function MetaAdsHubPage() {
  return <MetaAdsHub />;
}
