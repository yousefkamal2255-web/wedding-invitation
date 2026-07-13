/* ==========================================================================
   محمد & بسملة — Luxury Wedding Invitation
   Vanilla JS interactions
   ========================================================================== */
(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
     1. LOADING SCREEN
     ------------------------------------------------------------------ */
  const loader = document.getElementById('loader');

  window.addEventListener('load', () => {
    const minTime = new Promise(res => setTimeout(res, 2800));
    minTime.then(() => {
      loader.classList.add('is-hidden');
      loader.addEventListener('transitionend', () => loader.remove(), { once: true });
    });
  });

  /* ------------------------------------------------------------------
     2. WHATSAPP RSVP LINK (built safely with encodeURIComponent)
     ------------------------------------------------------------------ */
  const whatsappBtn = document.getElementById('whatsappBtn');
  if (whatsappBtn) {
    const phone = '201019616390';
    const message = 'السلام عليكم، أؤكد حضوري لحفل زفاف محمد البهنسي وبسملة أحمد يوم 17/07/2026';
    whatsappBtn.href = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
  }

  /* ------------------------------------------------------------------
     3. BACKGROUND MUSIC + MUTE TOGGLE
     ------------------------------------------------------------------ */
  const bgMusic = document.getElementById('bgMusic');
  const muteBtn = document.getElementById('muteBtn');
  let musicStarted = false;

  function startMusic() {
    if (musicStarted || !bgMusic) return;
    musicStarted = true;
    bgMusic.volume = 0.55;
    bgMusic.play().catch(() => {
      /* Autoplay may be blocked until a user gesture — the envelope click
         itself is a gesture, so this should normally succeed. If a music
         file hasn't been added yet, this silently no-ops. */
    });
    muteBtn.setAttribute('aria-pressed', 'true');
  }

  muteBtn.addEventListener('click', () => {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      bgMusic.play().catch(() => {});
      muteBtn.setAttribute('aria-pressed', 'true');
    } else {
      bgMusic.pause();
      muteBtn.setAttribute('aria-pressed', 'false');
    }
  });

  /* ------------------------------------------------------------------
     4. AMBIENT PARTICLE / PETAL SYSTEMS
     ------------------------------------------------------------------ */
  const particleField = document.getElementById('particleField');
  const petalField = document.getElementById('petalField');
  const confettiField = document.getElementById('confettiField');

  function spawnSpark() {
    const el = document.createElement('div');
    el.className = 'spark';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.top = 60 + Math.random() * 35 + 'vh';
    el.style.animationDuration = 2.5 + Math.random() * 2 + 's';
    particleField.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  function spawnPetal() {
    const el = document.createElement('div');
    el.className = 'petal';
    const size = 10 + Math.random() * 10;
    el.style.width = size + 'px';
    el.style.height = size + 'px';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.setProperty('--drift', (Math.random() * 160 - 80) + 'px');
    el.style.animationDuration = 6 + Math.random() * 5 + 's';
    el.style.opacity = 0.6 + Math.random() * 0.4;
    petalField.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  function spawnConfetti() {
    const colors = ['#c9a24b', '#efdca6', '#fbf7ef', '#8a6a26'];
    const el = document.createElement('div');
    el.className = 'confetto';
    el.style.left = Math.random() * 100 + 'vw';
    el.style.background = colors[Math.floor(Math.random() * colors.length)];
    el.style.setProperty('--drift', (Math.random() * 200 - 100) + 'px');
    el.style.animationDuration = 2.2 + Math.random() * 1.6 + 's';
    confettiField.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }

  let ambientInterval = null;
  function startAmbientLoop() {
    if (prefersReducedMotion || ambientInterval) return;
    ambientInterval = setInterval(() => {
      spawnSpark();
      if (Math.random() > 0.55) spawnPetal();
    }, 420);
  }

  function burstConfetti(count = 60) {
    if (prefersReducedMotion) return;
    for (let i = 0; i < count; i++) {
      setTimeout(spawnConfetti, i * 25);
    }
  }

  /* ------------------------------------------------------------------
     5. ENVELOPE OPEN SEQUENCE
     ------------------------------------------------------------------ */
  const envelope = document.getElementById('envelope');
  const envelopeStage = document.getElementById('envelopeStage');
  const stageHint = document.getElementById('stageHint');
  const siteMain = document.getElementById('siteMain');
  let opened = false;

  function openEnvelope() {
    if (opened) return;
    opened = true;

    envelope.classList.add('is-open');
    stageHint.classList.add('is-hidden');
    startMusic();
    startAmbientLoop();
    burstConfetti(70);

    // Reveal the full site behind the stage once the card has slid out
    setTimeout(() => {
      siteMain.hidden = false;
      requestAnimationFrame(() => {
        envelopeStage.classList.add('is-leaving');
        document.body.style.overflow = '';
        initScrollFeatures();
      });
    }, 2100);
  }

  envelope.addEventListener('click', openEnvelope);
  envelope.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openEnvelope();
    }
  });

  // Lock scroll while on the envelope stage
  document.body.style.overflow = 'hidden';

  /* ------------------------------------------------------------------
     6. SCROLL CUE
     ------------------------------------------------------------------ */
  const scrollCue = document.getElementById('scrollCue');
  if (scrollCue) {
    scrollCue.addEventListener('click', () => {
      const invitation = document.getElementById('invitation');
      if (invitation) invitation.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------
     7. COUNTDOWN TIMER — Friday 17 July 2026, 8:00 PM (Cairo time, UTC+3)
     ------------------------------------------------------------------ */
  const WEDDING_DATE = new Date('2026-07-17T20:00:00+03:00').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  function pad(n) { return String(n).padStart(2, '0'); }

  function updateCountdown() {
    const now = Date.now();
    let diff = WEDDING_DATE - now;
    if (diff < 0) diff = 0;

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);

    if (cdDays) cdDays.textContent = pad(days);
    if (cdHours) cdHours.textContent = pad(hours);
    if (cdMinutes) cdMinutes.textContent = pad(minutes);
    if (cdSeconds) cdSeconds.textContent = pad(seconds);
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ------------------------------------------------------------------
     8. SCROLL REVEAL + PARALLAX (initialized once site is revealed)
     ------------------------------------------------------------------ */
  let scrollFeaturesInitialized = false;

  function initScrollFeatures() {
    if (scrollFeaturesInitialized) return;
    scrollFeaturesInitialized = true;

    // Reveal-on-scroll
    const revealEls = document.querySelectorAll('[data-reveal]');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      revealEls.forEach(el => io.observe(el));
    } else {
      revealEls.forEach(el => el.classList.add('is-visible'));
    }

    // Parallax on scroll (hero background + gallery items)
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    let ticking = false;

    function updateParallax() {
      const scrollY = window.scrollY;
      parallaxEls.forEach(el => {
        const speed = parseFloat(el.dataset.parallax) || 0.1;
        const rect = el.getBoundingClientRect();
        const offset = (rect.top + scrollY) * speed * -0.15;
        el.style.transform = `translateY(${offset}px)`;
      });
      ticking = false;
    }

    if (!prefersReducedMotion) {
      window.addEventListener('scroll', () => {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      }, { passive: true });
      updateParallax();
    }

    // Subtle mouse parallax on the hero heading for a premium feel
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
      document.querySelector('.hero-section')?.addEventListener('mousemove', (e) => {
        const x = (e.clientX / window.innerWidth - 0.5) * 10;
        const y = (e.clientY / window.innerHeight - 0.5) * 10;
        heroContent.style.transform = `translate(${x}px, ${y}px)`;
      });
    }
  }
})();
