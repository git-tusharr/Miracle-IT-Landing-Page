/* ==========================================================================
   Miracle IT Career Academy | Data Analytics Course
   Plain JavaScript, zero dependencies.
   ========================================================================== */
(() => {
  'use strict';

  const CONFIG = {
    leadEndpoint: 'https://script.google.com/macros/s/AKfycbyMkZtOwDdkUDARaL16YADv4DocQMN3WG-K0-2qD20_q467nGbqIjfwht9414gjDJhh/exec',          // Google Apps Script Web App URL or CRM webhook
    metaPixelId: '1000423829425342', // Meta Pixel ID

    phone: '+917880003127',
    whatsapp: '917880003127',
    whatsappText: 'Hi Miracle IT, I want to book a free counselling & demo class for the Data Analytics course.',
    course: 'Data Analytics Course'
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Meta Pixel (loads only when an ID is set) ---------- */
  function loadPixel(id) {
    if (!id || window.fbq) return;
    /* eslint-disable */
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
    document,'script','https://connect.facebook.net/en_US/fbevents.js');
    /* eslint-enable */
    window.fbq('init', id);
    window.fbq('track', 'PageView');
  }
  const track = (name, data, opts) => {
    if (typeof window.fbq === 'function') window.fbq('track', name, data || {}, opts || {});
  };
  loadPixel(CONFIG.metaPixelId);

  /* ---------- Campaign attribution (UTMs, fbclid, Meta cookies) ---------- */
  const ATTR_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'fbclid'];
  const cookie = (n) => (document.cookie.match('(?:^|; )' + n + '=([^;]*)') || [])[1] || '';

  function captureAttribution() {
    try {
      const q = new URLSearchParams(location.search);
      ATTR_KEYS.forEach(k => { const v = q.get(k); if (v) sessionStorage.setItem('mi_' + k, v); });
      if (!sessionStorage.getItem('mi_landing')) {
        sessionStorage.setItem('mi_landing', location.href);
        sessionStorage.setItem('mi_referrer', document.referrer || 'direct');
      }
    } catch (_) { /* storage fallback */ }
  }
  function getAttribution() {
    const out = {};
    try {
      ATTR_KEYS.forEach(k => { out[k] = sessionStorage.getItem('mi_' + k) || ''; });
      out.landing_url = sessionStorage.getItem('mi_landing') || location.href;
      out.referrer = sessionStorage.getItem('mi_referrer') || document.referrer || 'direct';
    } catch (_) { out.landing_url = location.href; }
    out.fbp = cookie('_fbp');
    out.fbc = cookie('_fbc') || (out.fbclid ? 'fb.1.' + Date.now() + '.' + out.fbclid : '');
    return out;
  }
  captureAttribution();

  /* ---------- WhatsApp & Call Link Handling ---------- */
  const waLink = (name) => {
    let text = CONFIG.whatsappText;
    if (name) text += ' My name is ' + name + '.';
    return 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text);
  };
  $$('[data-wa]').forEach(a => {
    a.href = waLink();
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-phone], a[data-wa]');
    if (!a) return;
    track('Contact', { content_name: a.hasAttribute('data-wa') ? 'WhatsApp' : 'Call', content_category: CONFIG.course });
  });

  /* ---------- Mobile Drawer Navigation ---------- */
  const menuToggle = $('#menuToggle');
  const mobileDrawer = $('#mobileDrawer');
  const drawerClose = $('#drawerClose');
  const drawerBackdrop = $('#drawerBackdrop');

  function openDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    if (menuToggle) {
      menuToggle.classList.add('is-active');
      menuToggle.setAttribute('aria-expanded', 'true');
      menuToggle.setAttribute('aria-label', 'Close menu');
    }
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('is-open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    if (menuToggle) {
      menuToggle.classList.remove('is-active');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
    }
    document.body.classList.remove('drawer-open');
  }

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer && mobileDrawer.classList.contains('is-open');
      if (isOpen) closeDrawer();
      else openDrawer();
    });
  }
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);

  $$('.drawer-link').forEach(link => {
    link.addEventListener('click', () => {
      closeDrawer();
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* ---------- "Book free seat" smooth scroll to form ---------- */
  const card = $('#lead-form');
  const nameInput = $('#f-name');
  $$('[data-book]').forEach(b => b.addEventListener('click', (e) => {
    e.preventDefault();
    closeDrawer();
    if (card) {
      card.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      setTimeout(() => { if (nameInput) nameInput.focus({ preventScroll: true }); }, reduceMotion ? 0 : 450);
    }
  }));

  /* ---------- Header Shadow & Sticky Dock Visibility ---------- */
  const header = $('.site-header');
  const dock = $('#dock');
  window.addEventListener('scroll', () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 20);
    }
  }, { passive: true });

  if (dock && card && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      // Hide dock when form card is in view
      dock.classList.toggle('is-hidden', entry.isIntersecting);
    }, { threshold: 0.25 });
    observer.observe(card);
  }

  /* ---------- Lead Form Validation & Submission ---------- */
  const form = $('#leadForm');
  const submitBtn = $('#submitBtn');
  const formBody = $('#formBody');
  const formDone = $('#formDone');

  const normalisePhone = (v) => {
    let d = v.replace(/\D/g, '');
    if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
    if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
    return d;
  };

  const rules = {
    name:   (v) => (v.trim().length >= 2 && /[A-Za-z\u0900-\u097F]/.test(v)) ? '' : 'Please enter your full name.',
    phone:  (v) => /^[6-9]\d{9}$/.test(normalisePhone(v)) ? '' : 'Please enter a valid 10-digit mobile number.',
    email:  (v) => (!v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) ? '' : 'Please enter a valid email address.',
    status: (v) => v ? '' : 'Please choose your current background.'
  };

  const fieldOf = (el) => el.closest('.form-field') || el.parentElement;
  const errOf = (key) => $('#e-' + key);

  function setError(key, msg) {
    const input = form.elements[key];
    if (!input) return;
    const box = errOf(key);
    const parent = fieldOf(input);
    if (parent) parent.classList.toggle('has-error', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (box) {
      box.textContent = msg;
      box.hidden = !msg;
    }
  }

  const check = (key) => {
    if (!rules[key] || !form.elements[key]) return true;
    const msg = rules[key](form.elements[key].value);
    setError(key, msg);
    return !msg;
  };

  if (form) {
    Object.keys(rules).forEach(key => {
      const el = form.elements[key];
      if (!el) return;
      el.addEventListener('blur', () => { if (el.value) check(key); });
      el.addEventListener('input', () => {
        const parent = fieldOf(el);
        if (parent && parent.classList.contains('has-error')) check(key);
      });
      el.addEventListener('change', () => { if (key === 'status') check(key); });
    });

    if (form.elements.phone) {
      form.elements.phone.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/[^\d\s]/g, '');
      });
    }

    async function sendLead(payload) {
      const endpoint = CONFIG.leadEndpoint || 'https://script.google.com/macros/s/AKfycbyMkZtOwDdkUDARaL16YADv4DocQMN3WG-K0-2qD20_q467nGbqIjfwht9414gjDJhh/exec';
      const bodyPayload = {
        sheet_id: '1jy2KDHKzhQgPWjUD90pHB5GJnV1fP8yVAhnMug7soRU',
        ...payload
      };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(bodyPayload)
      });

      if (!res.ok) {
        throw new Error('Google Sheets HTTP error: ' + res.status);
      }

      const text = (await res.text()).trim();
      if (text !== 'ok' && !text.toLowerCase().includes('success')) {
        throw new Error('Backend verification failed: ' + text);
      }

      return true;
    }

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Honey pot anti-bot check
      if (form.elements.company_site && form.elements.company_site.value) return;

      const keys = ['name', 'phone', 'status'];
      if (form.elements.email && form.elements.email.value.trim()) keys.push('email');
      const ok = keys.map(check).every(Boolean);
      if (!ok) {
        const firstBad = keys.find(k => !check(k));
        if (firstBad && form.elements[firstBad]) form.elements[firstBad].focus();
        return;
      }

      if (!submitBtn.dataset.origHtml) {
        submitBtn.dataset.origHtml = submitBtn.innerHTML;
      }
      submitBtn.disabled = true;
      submitBtn.classList.add('is-busy');
      submitBtn.innerHTML = `
        <span class="btn-loader-wrap" style="display:inline-flex;align-items:center;justify-content:center;gap:0.55rem;width:100%;">
          <svg class="btn-spinner" viewBox="0 0 24 24" width="20" height="20" fill="none" style="animation:mitSpin 0.75s linear infinite;flex-shrink:0;" aria-hidden="true">
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="2.5" opacity="0.25"></circle>
            <path d="M12 2.5a9.5 9.5 0 0 1 9.5 9.5" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"></path>
          </svg>
          <span>Securing Your Free Seat...</span>
        </span>
      `;

      const formErr = $('#e-form');
      if (formErr) formErr.hidden = true;

      const nameVal = form.elements.name.value.trim();
      const phoneVal = normalisePhone(form.elements.phone.value);
      const emailVal = form.elements.email ? form.elements.email.value.trim() : '';
      const statusVal = form.elements.status.value;
      const batchVal = form.elements.batch ? form.elements.batch.value : 'Flexible';

      const payload = {
        name: nameVal,
        phone: phoneVal ? `+91 ${phoneVal}` : '',
        raw_phone: phoneVal,
        email: emailVal,
        status: statusVal,
        batch: batchVal,
        course: CONFIG.course,
        submitted_at: new Date().toISOString(),
        ...getAttribution()
      };

      try {
        await sendLead(payload);

        // Track Meta Pixel Lead event ONLY after verified submission
        track('Lead', {
          content_name: CONFIG.course,
          status: statusVal,
          currency: 'INR',
          value: 0
        });

        // Store for thank-you personalization
        try {
          sessionStorage.setItem('mi_last_lead', JSON.stringify(payload));
        } catch (_) {}

        // Construct redirect URL to dedicated thank-you page
        const tyParams = new URLSearchParams();
        tyParams.set('name', nameVal);
        tyParams.set('course', CONFIG.course);
        tyParams.set('phone', phoneVal);
        ATTR_KEYS.forEach(k => {
          if (payload[k]) tyParams.set(k, payload[k]);
        });

        // Redirect after short tick (loader remains active until page changes)
        setTimeout(() => {
          window.location.href = '/thank-you/?' + tyParams.toString();
        }, 200);

      } catch (err) {
        console.error('[Lead Form Error]:', err);
        if (formErr) {
          formErr.textContent = 'Could not record your booking in Google Sheets. Please call or WhatsApp us directly.';
          formErr.hidden = false;
        }
        submitBtn.disabled = false;
        submitBtn.classList.remove('is-busy');
        if (submitBtn.dataset.origHtml) {
          submitBtn.innerHTML = submitBtn.dataset.origHtml;
        }
      }
    });
  }

  /* ==========================================================================
     ALIVE INTERACTIONS: Scroll Progress, Track Switcher, Career Path Ladder
     ========================================================================== */
  const htmlEl = document.documentElement;
  if (!reduceMotion) {
    htmlEl.classList.add('motion-ready');
  }

  const scrollProgressBar = $('#scrollProgressBar');
  const monthTimeline = $('#monthTimeline');
  const monthRailFill = $('#monthRailFill');
  const careerLadderWrap = $('#careerPathSection');
  const careerRailFill = $('#careerRailFill');
  const careerRailHead = $('#careerRailHead');
  const careerStageCounter = $('#careerStageCounter');
  const careerSteps = $$('.career-step', careerLadderWrap || document);
  const roadmapPath = $('#roadmapPath');
  const roadmapSteps = roadmapPath ? $$('.path-step', roadmapPath) : [];
  const classBar = $('#classBar');

  /* ---------- Interactive 3-Track Curriculum Switcher ---------- */
  const trackMeta = {
    '5': {
      pill: '5 Months Total',
      text: 'Includes Months 1\u20134 shared core + Power BI & Tableau business dashboards.'
    },
    '7': {
      pill: '7 Months Total',
      text: 'Includes Months 1\u20134 shared core, Python visualization, Power BI & Tableau + ETL, Gen AI & Capstone.'
    },
    '9': {
      pill: '9 Months Total',
      text: 'Includes Months 1\u20134 shared core, Python visualization, Power BI & Tableau, ETL pipelines, Gen AI & Agentic AI capstone.'
    }
  };

  const trackBtns = $$('[data-track-btn]');
  const trackDurationPill = $('#trackDurationPill');
  const trackSummaryText = $('#trackSummaryText');
  const trackDots = $$('.tm-dot');
  const monthCards = monthTimeline ? $$('.month-card', monthTimeline) : [];

  function selectTrack(trackId) {
    const id = String(trackId);
    const maxMonths = Number(id);

    trackBtns.forEach(btn => {
      const isMatch = btn.dataset.trackBtn === id;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-selected', isMatch ? 'true' : 'false');
    });

    if (trackMeta[id]) {
      if (trackDurationPill) trackDurationPill.textContent = trackMeta[id].pill;
      if (trackSummaryText) trackSummaryText.textContent = trackMeta[id].text;
    }

    trackDots.forEach(dot => {
      dot.classList.toggle('is-on', Number(dot.dataset.m) <= maxMonths);
    });

    let visibleIdx = 0;
    monthCards.forEach(cardEl => {
      const tracks = (cardEl.dataset.tracks || '').split(',').map(s => s.trim());
      const show = tracks.includes(id);
      cardEl.hidden = !show;
      if (show) {
        cardEl.style.animation = 'none';
        void cardEl.offsetWidth; // replay smooth pop-in
        cardEl.style.animation = '';
        cardEl.style.animationDelay = (visibleIdx * 55) + 'ms';
        visibleIdx++;
      }
    });

    updateScrollAnimations();
  }

  trackBtns.forEach(btn => {
    btn.addEventListener('click', () => selectTrack(btn.dataset.trackBtn));
  });

  /* ---------- Progressive Scroll Reveal Observer ---------- */
  const revealTargets = $$(
    '.path-step, .project, .step3, .tool-group, .role, .faq-item, .visit'
  );
  revealTargets.forEach((el, idx) => {
    el.setAttribute('data-reveal', '');
    const siblingIdx = el.parentElement
      ? Array.from(el.parentElement.children).indexOf(el)
      : idx;
    el.style.setProperty('--reveal-delay', Math.min(siblingIdx * 70, 350) + 'ms');
  });

  if (!reduceMotion && 'IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-revealed');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(el => revealObs.observe(el));

    if (classBar) {
      const barObs = new IntersectionObserver(([entry], obs) => {
        if (!entry.isIntersecting) return;
        classBar.classList.add('is-grown');
        obs.unobserve(classBar);
      }, { threshold: 0.35 });
      barObs.observe(classBar);
    }
  } else {
    revealTargets.forEach(el => el.classList.add('is-revealed'));
    if (classBar) classBar.classList.add('is-grown');
  }

  /* ---------- Scroll-Driven Progress Tracks (Live!) ---------- */
  let rafPending = false;
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  function updateScrollAnimations() {
    rafPending = false;
    const vh = window.innerHeight || 800;

    // 1. Top reading progress bar
    if (scrollProgressBar) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const pct = clamp((window.scrollY / maxScroll) * 100, 0, 100);
      scrollProgressBar.style.width = pct.toFixed(2) + '%';
    }

    // 2. Roadmap step illumination on scroll
    if (roadmapSteps.length) {
      roadmapSteps.forEach(step => {
        const r = step.getBoundingClientRect();
        step.classList.toggle('is-lit', r.top < vh * 0.82);
      });
    }

    // 3. Month-by-month vertical rail fill + active node glow
    if (monthTimeline && monthRailFill) {
      const rect = monthTimeline.getBoundingClientRect();
      const triggerY = vh * 0.72;
      const progress = clamp((triggerY - rect.top) / Math.max(1, rect.height), 0, 1);
      monthRailFill.style.height = (progress * 100).toFixed(1) + '%';

      const visibleCards = monthCards.filter(c => !c.hidden);
      visibleCards.forEach(cardEl => {
        const cr = cardEl.getBoundingClientRect();
        cardEl.classList.toggle('is-active', cr.top < vh * 0.74);
      });
    }

    // 4. Career Path & Salary Ranges scroll-driven horizontal/vertical rail
    if (careerLadderWrap && careerRailFill && careerSteps.length) {
      const rect = careerLadderWrap.getBoundingClientRect();
      const isDesktop = window.innerWidth >= 1024;
      const start = vh * 0.88;
      const end = vh * 0.22;
      const rawProgress = clamp((start - rect.top) / Math.max(1, start - end + rect.height * 0.15), 0, 1);
      const pct = (rawProgress * 100).toFixed(1) + '%';

      if (isDesktop) {
        careerRailFill.style.width = pct;
        careerRailFill.style.height = '100%';
        if (careerRailHead) {
          careerRailHead.style.left = pct;
          careerRailHead.style.top = '50%';
        }
      } else {
        careerRailFill.style.height = pct;
        careerRailFill.style.width = '100%';
        if (careerRailHead) {
          careerRailHead.style.top = pct;
          careerRailHead.style.left = '50%';
        }
      }

      const thresholds = [0.02, 0.24, 0.46, 0.68, 0.88];
      let activeStage = 1;
      careerSteps.forEach((step, idx) => {
        const isLit = rawProgress >= thresholds[idx];
        step.classList.toggle('is-active', isLit);
        if (isLit) activeStage = idx + 1;
      });

      if (careerStageCounter) {
        const activeEl = careerSteps[activeStage - 1];
        const sal = activeEl ? activeEl.dataset.salLabel : '\u20B93 \u2013 5 LPA';
        careerStageCounter.innerHTML = 'Stage <strong>' + activeStage + '</strong> / 5 &middot; <span>' + sal + '</span>';
      }
    }
  }

  function requestScrollUpdate() {
    if (rafPending) return;
    rafPending = true;
    window.requestAnimationFrame(updateScrollAnimations);
  }

  if (!reduceMotion) {
    window.addEventListener('scroll', requestScrollUpdate, { passive: true });
    window.addEventListener('resize', requestScrollUpdate, { passive: true });
    updateScrollAnimations();
  } else {
    careerSteps.forEach(s => s.classList.add('is-active'));
    monthCards.forEach(c => c.classList.add('is-active'));
    if (careerRailFill) {
      careerRailFill.style.width = window.innerWidth >= 1024 ? '100%' : '100%';
      careerRailFill.style.height = '100%';
    }
    if (monthRailFill) monthRailFill.style.height = '100%';
    if (careerStageCounter) {
      careerStageCounter.innerHTML = 'Stage <strong>5</strong> / 5 &middot; <span>\u20B925+ LPA</span>';
    }
  }

})();
