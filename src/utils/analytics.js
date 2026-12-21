/**
 * MIRACLE IT CAREER ACADEMY — ANALYTICS UTILITY
 */

export const Analytics = {
  trackEvent(eventName, data = {}) {
    if (typeof window === 'undefined') return;

    const payload = {
      event: eventName,
      timestamp: new Date().toISOString(),
      url: window.location.pathname,
      ...data
    };

    if (process.env.NODE_ENV !== 'production') {
      console.log(`[Miracle Analytics] Event: ${eventName}`, payload);
    }

    // Google Tag Manager
    if (window.dataLayer && Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...data
      });
    }

    // Google Analytics (gtag)
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, data);
    }

    // Meta Pixel (fbq)
    if (typeof window.fbq === 'function') {
      if (eventName === 'form_submit') {
        window.fbq('track', 'Lead', data);
      } else if (eventName === 'cta_click') {
        window.fbq('trackCustom', 'CTAClick', data);
      } else {
        window.fbq('trackCustom', eventName, data);
      }
    }

    // Custom browser event
    try {
      const customEvt = new CustomEvent('miracle_analytics', { detail: payload });
      document.dispatchEvent(customEvt);
    } catch (_) {}
  }
};

export function trackEvent(eventName, data = {}) {
  Analytics.trackEvent(eventName, data);
}
