/**
 * Reliably loads local GSAP + ScrollTrigger scripts from /vendor/ once,
 * registers ScrollTrigger, and resolves with { gsap, ScrollTrigger }.
 */
let gsapPromise = null;

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (existing.dataset.loaded === 'true') {
        resolve();
        return;
      }
      existing.addEventListener('load', () => resolve(), { once: true });
      existing.addEventListener('error', reject, { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.addEventListener('load', () => {
      script.dataset.loaded = 'true';
      resolve();
    }, { once: true });
    script.addEventListener('error', reject, { once: true });
    document.head.appendChild(script);
  });
}

export function loadGsap() {
  if (typeof window === 'undefined') return Promise.resolve(null);

  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    return Promise.resolve({ gsap: window.gsap, ScrollTrigger: window.ScrollTrigger });
  }

  if (!gsapPromise) {
    gsapPromise = (async () => {
      if (!window.gsap) {
        await loadScriptOnce('/vendor/gsap.min.js');
      }
      if (!window.ScrollTrigger) {
        await loadScriptOnce('/vendor/ScrollTrigger.min.js');
      }
      if (window.gsap && window.ScrollTrigger) {
        window.gsap.registerPlugin(window.ScrollTrigger);
        return { gsap: window.gsap, ScrollTrigger: window.ScrollTrigger };
      }
      return null;
    })().catch((err) => {
      console.error('[loadGsap] Failed to load GSAP:', err);
      gsapPromise = null;
      return null;
    });
  }

  return gsapPromise;
}
