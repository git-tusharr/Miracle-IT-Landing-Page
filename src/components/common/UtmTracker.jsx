'use client';

import { useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

const UTM_PARAMS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid', 'fbclid'];

export default function UtmTracker() {
  const searchParams = useSearchParams();

  useEffect(() => {
    try {
      let hasNewParams = false;
      UTM_PARAMS.forEach(param => {
        const val = searchParams.get(param);
        if (val) {
          sessionStorage.setItem(`miracle_${param}`, val);
          sessionStorage.setItem(`mi_${param}`, val);
          hasNewParams = true;
        }
      });

      if (!sessionStorage.getItem('miracle_first_touch_time')) {
        sessionStorage.setItem('miracle_first_touch_time', new Date().toISOString());
        sessionStorage.setItem('miracle_referrer', document.referrer || 'direct');
        sessionStorage.setItem('miracle_landing_url', window.location.href);
      }
    } catch (_) {}
  }, [searchParams]);

  return null;
}
