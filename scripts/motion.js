const prefersReducedMotion = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function getGsap() {
  return typeof window !== 'undefined' ? window.gsap : null;
}

export function registerMotionPlugins() {
  const gsap = getGsap();
  if (!gsap) return false;
  const plugins = [];
  if (window.ScrollTrigger) plugins.push(window.ScrollTrigger);
  if (window.Flip) plugins.push(window.Flip);
  if (plugins.length) gsap.registerPlugin(...plugins);
  gsap.defaults({ ease: 'power3.out', duration: 0.45 });
  return true;
}

/* ── Synthesized Leica M Cloth-Shutter Sound (Web Audio API, muted by default) ── */
let audioCtx = null;
let soundEnabled = false;

export function isSoundEnabled() {
  return soundEnabled;
}

export function toggleShutterSound() {
  soundEnabled = !soundEnabled;
  if (soundEnabled) playShutterClick();
  return soundEnabled;
}

export function playShutterClick() {
  if (!soundEnabled) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    [0, 0.022].forEach((offset, idx) => {
      const len = Math.floor(audioCtx.sampleRate * (idx === 0 ? 0.016 : 0.024));
      const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const env = Math.exp(-i / (len * 0.24));
        data[i] = (Math.random() * 2 - 1) * env;
      }
      const src = audioCtx.createBufferSource();
      src.buffer = buf;

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = idx === 0 ? 1850 : 1220;
      filter.Q.value = 1.6;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(idx === 0 ? 0.22 : 0.16, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.03);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(audioCtx.destination);
      src.start(now + offset);
    });
  } catch {}
}

/* ── Mechanical Focal-Plane Shutter Blink & EXIF Scramble ── */
export function triggerShutterBlink(curtainEl) {
  if (!curtainEl) return;
  playShutterClick();
  if (prefersReducedMotion()) return;
  curtainEl.classList.remove('snap');
  void curtainEl.offsetWidth;
  curtainEl.classList.add('snap');
}

export function scrambleText(el, finalText, durationMs = 260) {
  if (!el) return;
  if (prefersReducedMotion()) {
    el.textContent = finalText;
    return;
  }
  const charset = '0123456789ABCDEF/.·-';
  const start = performance.now();
  const len = finalText.length;

  const tick = (now) => {
    const p = Math.min(1, (now - start) / durationMs);
    const settled = Math.floor(p * len);
    let out = '';
    for (let i = 0; i < len; i++) {
      const ch = finalText[i];
      if (i < settled || ch === ' ' || ch === '·' || ch.charCodeAt(0) > 127) {
        out += ch;
      } else {
        out += charset[(Math.floor(now / 28) + i * 7) % charset.length];
      }
    }
    el.textContent = out;
    if (p < 1) requestAnimationFrame(tick);
    else el.textContent = finalText;
  };
  requestAnimationFrame(tick);
}

/* ── Master GSAP ScrollTrigger Cinema Storyboard & MatchMedia ── */
let masterMm = null;
let galleryTriggers = [];

export function initCinemaStoryboard({ platesCount }) {
  const gsap = getGsap();
  if (!gsap || !window.ScrollTrigger) return;
  if (masterMm) masterMm.revert();
  masterMm = gsap.matchMedia();

  // 1. Reduced-motion respectful path: opacity-only, zero spatial scroll pinning
  masterMm.add('(prefers-reduced-motion: reduce)', () => {
    gsap.from('.hero-copy', { opacity: 0.7, duration: 0.25, ease: 'power1.out' });
  });

  // 2. Full-motion Hero Choreography + Scroll Parallax + Film Stock Batch
  masterMm.add('(prefers-reduced-motion: no-preference)', () => {
    // Focal Hero Entrance (Lead -> Support -> Decoration, < 680ms, zero interaction blocking)
    const tl = gsap.timeline({ defaults: { clearProps: 'clipPath,transform' } });
    tl.from('.hero-title', {
      y: 24,
      opacity: 0,
      clipPath: 'inset(0 0 100% 0)',
      duration: 0.62,
      ease: 'power4.out',
    })
      .from(
        ['.hero-lead', '.hero-cta-row'],
        {
          y: 14,
          opacity: 0,
          duration: 0.46,
          stagger: 0.06,
          ease: 'power3.out',
        },
        '-=0.44'
      )
      .from(
        ['.hero-frame-tag', '.frameline'],
        {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.out',
        },
        '-=0.42'
      );

    // Hero Scroll-Scrubbed Parallax Depth
    gsap.to('#heroImg', {
      yPercent: 14,
      scale: 1.09,
      ease: 'none',
      scrollTrigger: {
        trigger: '#heroSection',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.65,
      },
    });

    gsap.to('.hero-copy', {
      y: -44,
      opacity: 0.18,
      ease: 'none',
      scrollTrigger: {
        trigger: '#heroSection',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
      },
    });

    // Film Stock Ledger batched reveal (ScrollTrigger.batch)
    const stockRows = gsap.utils.toArray('.stock-row');
    if (stockRows.length) {
      gsap.set(stockRows, { y: 18, opacity: 0.15 });
      window.ScrollTrigger.batch(stockRows, {
        interval: 0.08,
        batchMax: 3,
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.44,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform',
          }),
      });
    }
  });

  // 3. Desktop-Only Pinned Horizontal 35mm Cinema Film Reel (ScrollTrigger pin + scrub + velocity skew!)
  masterMm.add('(min-width: 1025px) and (prefers-reduced-motion: no-preference)', () => {
    const track = document.getElementById('reelTrack');
    const stage = document.getElementById('reelStage');
    const counterEl = document.getElementById('reelCounter');
    const velEl = document.getElementById('reelVelocity');
    if (!track || !stage) return;

    const cards = gsap.utils.toArray('.reel-card');
    const skewTo = gsap.quickTo(cards, 'skewX', { duration: 0.32, ease: 'power3.out' });
    let settleTimer = null;

    const getScrollDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);

    gsap.to(track, {
      x: () => -getScrollDist(),
      ease: 'none',
      scrollTrigger: {
        trigger: stage,
        start: 'top 58px',
        end: () => `+=${Math.max(900, Math.round(getScrollDist() * 1.05))}`,
        pin: true,
        scrub: 0.85,
        invalidateOnRefresh: true,
        anticipatePin: 1,
        onUpdate: (self) => {
          const idx = Math.min(platesCount - 1, Math.floor(self.progress * platesCount));
          const frameNo = `${String(idx + 1).padStart(2, '0')}A`;
          if (counterEl) {
            counterEl.textContent = `FRAME ${frameNo} / ${String(platesCount).padStart(2, '0')}`;
          }
          const rawVel = self.getVelocity();
          const fps = Math.min(48, Math.abs(rawVel) / 85);
          if (velEl) velEl.textContent = `${fps.toFixed(1)} FPS`;

          const clampedSkew = Math.max(-4.5, Math.min(4.5, rawVel / -480));
          skewTo(clampedSkew);
          clearTimeout(settleTimer);
          settleTimer = setTimeout(() => {
            skewTo(0);
            if (velEl) velEl.textContent = '0.0 FPS';
          }, 120);
        },
      },
    });
  });
}

/* ── Exhibition Wall Inner-Image Optical Window Parallax (rebuilt after FLIP) ── */
export function bindGalleryParallax(container) {
  galleryTriggers.forEach((t) => t.kill());
  galleryTriggers = [];
  const gsap = getGsap();
  if (!gsap || !window.ScrollTrigger || prefersReducedMotion() || !container) return;

  container.querySelectorAll('.plate-frame').forEach((frame) => {
    const img = frame.querySelector('img');
    if (!img) return;
    gsap.set(img, { scale: 1.09, yPercent: -4.5 });
    const tw = gsap.to(img, {
      yPercent: 4.5,
      ease: 'none',
      scrollTrigger: {
        trigger: frame,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 0.55,
      },
    });
    if (tw.scrollTrigger) galleryTriggers.push(tw.scrollTrigger);
  });
}

/* ── Official GSAP Flip Layout Transition for Exhibition Wall ── */
let refreshTimer = null;
export function animateFlip(container, mutateFn) {
  const gsap = getGsap();
  if (!container || prefersReducedMotion() || !gsap || !window.Flip) {
    mutateFn();
    return;
  }

  const state = window.Flip.getState(container.querySelectorAll('[data-plate-id]'));
  mutateFn();

  window.Flip.from(state, {
    targets: container.querySelectorAll('[data-plate-id]'),
    duration: 0.56,
    ease: 'power3.out',
    stagger: { amount: 0.14, from: 'start' },
    scale: true,
    absolute: true,
    onEnter: (els) =>
      gsap.fromTo(
        els,
        { opacity: 0, scale: 0.94, y: 12 },
        { opacity: 1, scale: 1, y: 0, duration: 0.38, ease: 'power3.out' }
      ),
    onComplete: () => {
      bindGalleryParallax(container);
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => window.ScrollTrigger?.refresh(), 120);
    },
  });
}

/* ── Hero Optical Rangefinder Reticle via gsap.quickTo() (Zero per-frame allocation) ── */
export function initHeroRangefinder({ heroEl, imgEl, reticleEl, coordsEl }) {
  if (!heroEl || !imgEl || !reticleEl) return;
  const gsap = getGsap();

  if (gsap) {
    const rxTo = gsap.quickTo(reticleEl, 'x', { duration: 0.22, ease: 'power3.out' });
    const ryTo = gsap.quickTo(reticleEl, 'y', { duration: 0.22, ease: 'power3.out' });
    const imgXTo = gsap.quickTo(imgEl, 'x', { duration: 0.55, ease: 'power3.out' });

    heroEl.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const rect = heroEl.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      reticleEl.classList.add('visible');
      rxTo(e.clientX - rect.left);
      ryTo(e.clientY - rect.top);
      if (!prefersReducedMotion()) {
        imgXTo((0.5 - nx) * 20);
      }
      if (coordsEl) {
        const ev = ((0.5 - ny) * 1.4).toFixed(1);
        coordsEl.textContent = `X ${nx.toFixed(2)} · Y ${ny.toFixed(2)} · ${Number(ev) >= 0 ? '+' : ''}${ev} EV`;
      }
    });

    heroEl.addEventListener('pointerleave', () => {
      reticleEl.classList.remove('visible');
      if (!prefersReducedMotion()) imgXTo(0);
    });
  }
}

/* ── Scroll Exposure Progress Bar & Section Spy ── */
export function initScrollTelemetry({ progressEl, navLinks, filmMeterEl }) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docH > 0 ? Math.max(0, Math.min(1, window.scrollY / docH)) : 0;
    if (progressEl) {
      progressEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    if (filmMeterEl) {
      const frame = (1 + ratio * 35).toFixed(1).padStart(4, '0');
      filmMeterEl.textContent = `35MM · ${frame} / 36`;
    }
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true }
  );
  update();

  const sections = Array.from(navLinks)
    .map((a) => ({ link: a, el: document.querySelector(a.getAttribute('href')) }))
    .filter((x) => x.el);

  if (sections.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === id));
          }
        });
      },
      { rootMargin: '-28% 0px -54% 0px' }
    );
    sections.forEach((s) => io.observe(s.el));
  }
}

/* ── Physical Grab-and-Fling Momentum Drag for Horizontal Film Roll Strip (gestures/SKILL.md) ── */
export function initMomentumStrip(stripEl) {
  if (!stripEl) return;
  let down = false;
  let startX = 0;
  let startScroll = 0;
  let lastX = 0;
  let lastT = 0;
  let velocity = 0;
  let moved = false;
  let coastRaf = null;

  const stopCoast = () => {
    if (coastRaf) {
      cancelAnimationFrame(coastRaf);
      coastRaf = null;
    }
  };

  stripEl.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    stopCoast();
    down = true;
    moved = false;
    startX = lastX = e.clientX;
    startScroll = stripEl.scrollLeft;
    lastT = performance.now();
    velocity = 0;
    stripEl.classList.add('dragging');
  });

  window.addEventListener('pointermove', (e) => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 5) moved = true;
    // Phase 1 — TRACK: strict 1:1 with pointer, zero easing
    stripEl.scrollLeft = startScroll - dx;
    const now = performance.now();
    const dt = Math.max(1, now - lastT);
    velocity = (e.clientX - lastX) / dt; // px/ms
    lastX = e.clientX;
    lastT = now;
  });

  window.addEventListener('pointerup', () => {
    if (!down) return;
    down = false;
    stripEl.classList.remove('dragging');
    if (prefersReducedMotion() || Math.abs(velocity) < 0.08) return;

    // Phase 2 — RELEASE: velocity-seeded physical momentum decay
    let v = velocity * 16; // px per 16ms frame
    const coast = () => {
      stripEl.scrollLeft -= v;
      v *= 0.92;
      if (Math.abs(v) > 0.35) {
        coastRaf = requestAnimationFrame(coast);
      } else {
        coastRaf = null;
      }
    };
    coastRaf = requestAnimationFrame(coast);
  });

  // Prevent accidental frame selection immediately after dragging
  stripEl.addEventListener(
    'click',
    (e) => {
      if (moved) {
        e.preventDefault();
        e.stopPropagation();
        moved = false;
      }
    },
    true
  );
}

/* ── Chemical Print-Developing Scroll Settle (Always visible by default) ── */
export function observeDevelopingPlates(container) {
  if (!container || prefersReducedMotion() || !('IntersectionObserver' in window)) return;
  const frames = container.querySelectorAll('.plate-frame');
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('developed');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  frames.forEach((f) => io.observe(f));
}

/* ── Optical 2.5x Magnifying Loupe via gsap.quickTo() ── */
export function initOpticalLoupe(loupeEl) {
  if (!loupeEl) return { setEnabled: () => {}, isEnabled: () => false };
  const gsap = getGsap();
  let enabled = false;
  let altHeld = false;
  const zoom = 2.5;
  const size = 168;

  const xTo = gsap ? gsap.quickTo(loupeEl, 'x', { duration: 0.09, ease: 'power2.out' }) : null;
  const yTo = gsap ? gsap.quickTo(loupeEl, 'y', { duration: 0.09, ease: 'power2.out' }) : null;

  const isActive = () => enabled || altHeld;
  const hide = () => loupeEl.classList.remove('active');

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Alt') altHeld = true;
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'Alt') {
      altHeld = false;
      if (!enabled) hide();
    }
  });

  document.addEventListener('pointermove', (e) => {
    if (!isActive() || e.pointerType !== 'mouse') {
      hide();
      return;
    }
    const targetImg = e.target.closest('.plate-frame img, .loupe-stage img, .reel-card-media img');
    const targetCanvas = e.target.closest('#easelCanvas');
    if (!targetImg && !targetCanvas) {
      hide();
      return;
    }

    const host = targetImg || targetCanvas;
    const rect = host.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    if (rx < 0 || rx > 1 || ry < 0 || ry > 1) {
      hide();
      return;
    }

    const bgUrl = targetCanvas ? targetCanvas.toDataURL('image/png') : targetImg.currentSrc || targetImg.src;
    loupeEl.style.backgroundImage = `url("${bgUrl}")`;
    loupeEl.style.backgroundSize = `${rect.width * zoom}px ${rect.height * zoom}px`;
    const bgX = -(rx * rect.width * zoom - size / 2);
    const bgY = -(ry * rect.height * zoom - size / 2);
    loupeEl.style.backgroundPosition = `${bgX.toFixed(1)}px ${bgY.toFixed(1)}px`;

    const lx = e.clientX - size / 2;
    const ly = e.clientY - size / 2;
    if (xTo && yTo) {
      xTo(lx);
      yTo(ly);
    } else {
      loupeEl.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
    }
    loupeEl.classList.add('active');
  });

  return {
    setEnabled(val) {
      enabled = Boolean(val);
      if (!enabled) hide();
    },
    isEnabled: () => enabled,
  };
}
