'use client';

import { useEffect } from 'react';
import { loadGsap } from '@/utils/loadGsap';

/**
 * Interactive scroll, checkpoint & GSAP animation controller for all 5 course
 * landing pages (matches original script.js behavior).
 */
export default function CurriculumTimelineController() {
  useEffect(() => {
    const timelineContainer = document.getElementById('curriculumTimeline');
    const stageZones = Array.from(document.querySelectorAll('.timeline-stage-zone'));
    const nodeMarkers = Array.from(document.querySelectorAll('.timeline-node-checkpoint'));
    const progressBar = document.getElementById('timelineProgressBar');
    const timelineSpine = document.getElementById('timelineSpine') || document.querySelector('.timeline-spine');
    const firstStageNode =
      document.querySelector('#stage-zone-1 .timeline-node-checkpoint') ||
      (nodeMarkers.length > 0 ? nodeMarkers[0] : null);
    const endNode = document.querySelector('.timeline-end-node');

    if (!timelineContainer || stageZones.length === 0) return;

    let cancelled = false;
    let gsapInstance = null;
    let ctx = null;
    let activeIndex = 0;
    let isProgrammaticScroll = false;
    let scrollTicking = false;
    let scrollResetTimer = null;

    const prefersReducedMotion = () =>
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const calibrateSpineTrack = () => {
      if (!timelineSpine || !firstStageNode || !endNode) return;
      const containerRect = timelineContainer.getBoundingClientRect();
      const firstNodeRect = firstStageNode.getBoundingClientRect();
      const endNodeRect = endNode.getBoundingClientRect();
      const startY = firstNodeRect.top + firstNodeRect.height / 2 - containerRect.top;
      const endY = endNodeRect.top + endNodeRect.height / 2 - containerRect.top;
      const totalSpineHeight = Math.max(0, endY - startY);

      timelineSpine.style.top = `${startY}px`;
      timelineSpine.style.height = `${totalSpineHeight}px`;
      timelineSpine.style.bottom = 'auto';
    };

    const setActiveStage = (index, triggerAnimation = true) => {
      if (index < 0 || index >= stageZones.length) return;
      if (activeIndex === index && stageZones[index].classList.contains('is-active')) return;
      activeIndex = index;

      stageZones.forEach((zone, idx) => {
        const marker = zone.querySelector('.timeline-node-checkpoint');
        if (idx === index) {
          zone.classList.add('is-active');
          if (marker) {
            marker.classList.add('is-active');
            marker.classList.remove('is-completed');
          }

          if (triggerAnimation && gsapInstance && !prefersReducedMotion()) {
            const isOdd = (idx + 1) % 2 !== 0;
            const textCard = zone.querySelector('.stage-text-card');
            const visualCard = zone.querySelector('.stage-visual-card');
            if (textCard && visualCard) {
              gsapInstance.fromTo(
                textCard,
                { x: isOdd ? -20 : 20, opacity: 0.7 },
                { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out', overwrite: 'auto' }
              );
              gsapInstance.fromTo(
                visualCard,
                { x: isOdd ? 20 : -20, scale: 0.98 },
                { x: 0, scale: 1, duration: 0.45, ease: 'back.out(1.2)', overwrite: 'auto' }
              );
            }
          }
        } else {
          zone.classList.remove('is-active');
          if (marker) {
            marker.classList.remove('is-active');
            if (idx < index) {
              marker.classList.add('is-completed');
            } else {
              marker.classList.remove('is-completed');
            }
          }
        }
      });
    };

    const updateTimelineOnScroll = () => {
      if (!timelineSpine) return;
      const timelineRect = timelineContainer.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const viewportCenter = viewportHeight * 0.48;

      if (timelineRect.bottom < -120 || timelineRect.top > viewportHeight + 120) {
        return;
      }

      if (!timelineSpine.style.height || timelineSpine.offsetHeight === 0) {
        calibrateSpineTrack();
      }

      const spineRect = timelineSpine.getBoundingClientRect();
      if (spineRect.height > 0 && progressBar) {
        const currentScrollPastSpine = viewportCenter - spineRect.top;
        const progressRatio = Math.min(1, Math.max(0, currentScrollPastSpine / spineRect.height));
        progressBar.style.height = `${(progressRatio * 100).toFixed(1)}%`;
      }

      if (isProgrammaticScroll) return;

      let closestIndex = 0;
      let minDistance = Infinity;
      stageZones.forEach((zone, idx) => {
        const rect = zone.getBoundingClientRect();
        const zoneCenter = rect.top + rect.height / 2;
        const distance = Math.abs(zoneCenter - viewportCenter);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = idx;
        }
      });

      if (closestIndex !== activeIndex) {
        setActiveStage(closestIndex, true);
      }
    };

    const onScroll = () => {
      if (!scrollTicking) {
        requestAnimationFrame(() => {
          updateTimelineOnScroll();
          scrollTicking = false;
        });
        scrollTicking = true;
      }
    };

    const onResize = () => {
      calibrateSpineTrack();
      updateTimelineOnScroll();
    };

    const zoneEnterHandlers = stageZones.map((zone, idx) => {
      const handler = () => setActiveStage(idx, true);
      zone.addEventListener('mouseenter', handler);
      return [zone, handler];
    });

    const markerClickHandlers = nodeMarkers.map((marker) => {
      const handler = (e) => {
        e.preventDefault();
        const targetStage = marker.getAttribute('data-target-stage');
        const targetIdx = parseInt(targetStage, 10) - 1;
        const targetZone = document.getElementById(`stage-zone-${targetStage}`);
        if (targetZone) {
          isProgrammaticScroll = true;
          setActiveStage(targetIdx, true);
          targetZone.scrollIntoView({ behavior: 'smooth', block: 'center' });
          clearTimeout(scrollResetTimer);
          scrollResetTimer = setTimeout(() => {
            isProgrammaticScroll = false;
            updateTimelineOnScroll();
          }, 800);
        }
      };
      marker.addEventListener('click', handler);
      return [marker, handler];
    });

    const imgLoadHandlers = [];
    timelineContainer.querySelectorAll('img').forEach((img) => {
      if (!img.complete) {
        const handler = () => {
          calibrateSpineTrack();
          updateTimelineOnScroll();
        };
        img.addEventListener('load', handler, { once: true });
        imgLoadHandlers.push([img, handler]);
      }
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    calibrateSpineTrack();
    setActiveStage(0, false);
    updateTimelineOnScroll();
    const t1 = setTimeout(onResize, 250);
    const t2 = setTimeout(onResize, 750);

    // Load GSAP for exact original scroll entrances
    loadGsap().then((loaded) => {
      if (cancelled || !loaded || prefersReducedMotion()) return;
      const { gsap, ScrollTrigger } = loaded;
      gsapInstance = gsap;

      ctx = gsap.context(() => {
        const currHead = document.querySelector('.curriculum-section-head');
        if (currHead) {
          ScrollTrigger.create({
            trigger: '.curriculum-section',
            start: 'top 75%',
            once: true,
            onEnter: () => {
              gsap.fromTo(
                currHead,
                { opacity: 0, y: 35 },
                { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out', clearProps: 'opacity,transform' }
              );
            }
          });
        }

        const heroItems = document.querySelectorAll(
          '.course-hero-left .hero-tag, .course-hero-title, .course-hero-subtitle, .course-hero-desc, .course-hero-cta-group, .hero-stats-row'
        );
        if (heroItems.length) {
          gsap.from(heroItems, {
            duration: 0.85,
            y: 24,
            opacity: 0,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'opacity,transform'
          });
        }

        const stickyHero = document.querySelector('.method-sticky-hero');
        const stackedCards = document.querySelectorAll('.stacked-card');
        if (stickyHero && document.querySelector('.learning-method-section')) {
          gsap.from(stickyHero, {
            scrollTrigger: {
              trigger: '.learning-method-section',
              start: 'top 82%',
              once: true
            },
            duration: 0.85,
            y: 28,
            opacity: 0,
            ease: 'power3.out',
            clearProps: 'opacity,transform'
          });
        }
        if (stackedCards.length && document.querySelector('.stacked-cards-column')) {
          gsap.from(stackedCards, {
            scrollTrigger: {
              trigger: '.stacked-cards-column',
              start: 'top 85%',
              once: true
            },
            duration: 0.75,
            y: 35,
            opacity: 0,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'opacity,transform'
          });
        }
      });
    });

    return () => {
      cancelled = true;
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(scrollResetTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      zoneEnterHandlers.forEach(([el, h]) => el.removeEventListener('mouseenter', h));
      markerClickHandlers.forEach(([el, h]) => el.removeEventListener('click', h));
      imgLoadHandlers.forEach(([el, h]) => el.removeEventListener('load', h));
      if (ctx) ctx.revert();
    };
  }, []);

  return null;
}
