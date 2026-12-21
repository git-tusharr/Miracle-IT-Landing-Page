'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Port of MiracleMotion interactive pointer & scroll effects from original js/motion.js:
 * - Dual-ring magnetic cursor (#cursorDot, #cursorRing, #cursorBadge "EXPLORE")
 * - Bento card mouse spotlight (--mouse-x, --mouse-y)
 * - Magnetic physics pull on primary buttons
 * - Subtle hero ambient orb & content scroll parallax
 */
export default function MotionEffects() {
  const pathname = usePathname();

  // 1. Dual-ring cursor tracker (mounts once)
  useEffect(() => {
    const mqFine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!mqFine.matches || mqReduced.matches) return;

    const createEl = (id, className) => {
      let el = document.getElementById(id);
      if (!el) {
        el = document.createElement('div');
        el.id = id;
        el.className = className;
        el.setAttribute('aria-hidden', 'true');
        document.body.appendChild(el);
      }
      return el;
    };

    const dot = createEl('cursorDot', 'cursor-dot');
    const ring = createEl('cursorRing', 'cursor-ring');
    const badge = createEl('cursorBadge', 'cursor-badge');

    let targetX = -100;
    let targetY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let rafActive = false;
    let rafId = null;

    const updateCursor = () => {
      dotX += (targetX - dotX) * 0.45;
      dotY += (targetY - dotY) * 0.45;
      dot.style.transform = `translate3d(${dotX.toFixed(1)}px, ${dotY.toFixed(1)}px, 0)`;

      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      ring.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;

      badge.style.transform = `translate3d(${(ringX + 18).toFixed(1)}px, ${(ringY - 24).toFixed(1)}px, 0)`;

      if (isVisible) {
        rafId = window.requestAnimationFrame(updateCursor);
      } else {
        rafActive = false;
      }
    };

    const onMouseMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        dot.classList.add('is-active');
        ring.classList.add('is-active');
        if (!rafActive) {
          rafActive = true;
          rafId = window.requestAnimationFrame(updateCursor);
        }
      }
    };

    const onMouseLeave = () => {
      isVisible = false;
      dot.classList.remove('is-active');
      ring.classList.remove('is-active');
      badge.classList.remove('is-visible');
    };

    const cardSelector = '.card, .course-card, .who-card, .proof-card, .problem-card, .dev-terminal-window, .location-card';
    const actionSelector = 'a, button, input, select, textarea, [role="button"], [data-track-cta], .filter-tab, .dilemma-pill, .term-tab, .faq-trigger, .progress-pill, .matcher-chip, .stack-tab, .folder-card';

    const onMouseOver = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      const actionTarget = target.closest(actionSelector);
      const cardTarget = target.closest(cardSelector);
      if (actionTarget) {
        ring.classList.add('cursor-hover');
        ring.classList.remove('cursor-card-hover');
        badge.classList.remove('is-visible');
      } else if (cardTarget) {
        ring.classList.add('cursor-card-hover');
        ring.classList.remove('cursor-hover');
        badge.textContent = 'EXPLORE';
        badge.classList.add('is-visible');
      }
    };

    const onMouseOut = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      if (target.closest(actionSelector)) {
        ring.classList.remove('cursor-hover');
      }
      if (target.closest(cardSelector)) {
        ring.classList.remove('cursor-card-hover');
        badge.classList.remove('is-visible');
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseover', onMouseOver, { passive: true });
    document.addEventListener('mouseout', onMouseOut, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseout', onMouseOut);
    };
  }, []);

  // 2. Per-route Bento Spotlight, Magnetic Buttons & Hero Scroll Parallax
  useEffect(() => {
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mqReduced.matches) return;

    const cleanups = [];

    // Bento spotlight mouse glow on cards
    const cards = document.querySelectorAll(
      '.card, .course-card, .who-card, .proof-card, .pillar-card, .problem-card, .location-card, .form-wrapper-card, .faq-item, .routine-phase'
    );
    cards.forEach((card) => {
      card.classList.add('bento-spotlight');
      const onMove = (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${(e.clientX - rect.left).toFixed(1)}px`);
        card.style.setProperty('--mouse-y', `${(e.clientY - rect.top).toFixed(1)}px`);
      };
      card.addEventListener('mousemove', onMove, { passive: true });
      cleanups.push(() => card.removeEventListener('mousemove', onMove));
    });

    // Magnetic buttons (desktop only)
    if (window.innerWidth >= 992) {
      const magneticBtns = document.querySelectorAll(
        '.btn-magnetic, .btn-primary, .hero-main-btn, .header-book-btn, .final-cta-btn, .nav-toggle'
      );
      magneticBtns.forEach((btn) => {
        let resetTimer = null;
        const onMove = (e) => {
          const rect = btn.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          btn.style.transform = `translate3d(${(relX * 14).toFixed(1)}px, ${(relY * 12).toFixed(1)}px, 0)`;
        };
        const onLeave = () => {
          btn.style.transition = 'transform 380ms cubic-bezier(0.34, 1.56, 0.64, 1)';
          btn.style.transform = 'translate3d(0, 0, 0)';
          clearTimeout(resetTimer);
          resetTimer = setTimeout(() => { btn.style.transition = ''; }, 380);
        };
        btn.addEventListener('mousemove', onMove, { passive: true });
        btn.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          clearTimeout(resetTimer);
          btn.removeEventListener('mousemove', onMove);
          btn.removeEventListener('mouseleave', onLeave);
        });
      });
    }

    // Subtle hero scroll parallax
    const hero = document.getElementById('hero');
    if (hero) {
      const orbIndigo = hero.querySelector('.hero-orb-indigo');
      const orbCyan = hero.querySelector('.hero-orb-cyan');
      const heroContent = hero.querySelector('.hero-content');
      const visual = hero.querySelector('.hero-visual');
      let ticking = false;

      const updateParallax = () => {
        const scrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
        const heroHeight = hero.offsetHeight;
        if (scrollY <= heroHeight + 120 && window.innerWidth >= 768) {
          if (orbIndigo) orbIndigo.style.transform = `translate3d(0, ${scrollY * 0.08}px, 0)`;
          if (orbCyan) orbCyan.style.transform = `translate3d(0, ${scrollY * 0.10}px, 0)`;
          if (heroContent) heroContent.style.transform = `translate3d(0, ${scrollY * 0.03}px, 0)`;
          if (visual) visual.style.transform = `translate3d(0, ${scrollY * -0.04}px, 0)`;
        }
        ticking = false;
      };

      const onScroll = () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateParallax);
        }
      };

      window.addEventListener('scroll', onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener('scroll', onScroll));
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}
