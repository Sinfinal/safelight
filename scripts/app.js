import { CURATED_PLATES, FILM_STOCKS, RANDOM_PROMPTS } from './plates.js';
import { DEFAULT_GRADE, drawHistogram, exportArchivalPng, renderDarkroomCanvas } from './darkroom.js';
import { PROVIDER_PRESETS, generateImageViaApi, loadApiConfig, saveApiConfig } from './api.js';
import {
  animateFlip,
  bindGalleryParallax,
  initCinemaStoryboard,
  initHeroRangefinder,
  initMomentumStrip,
  initOpticalLoupe,
  initScrollTelemetry,
  observeDevelopingPlates,
  playShutterClick,
  registerMotionPlugins,
  scrambleText,
  toggleShutterSound,
  triggerShutterBlink,
} from './motion.js';

const state = {
  heroIdx: 0,
  filter: 'all',
  contactView: false,
  plates: [...CURATED_PLATES],
  activePlateId: CURATED_PLATES[0].id,
  activeImage: null,
  stockId: FILM_STOCKS[0].id,
  lens: '35mm',
  aperture: 'f/1.4',
  aspect: '16:9',
  grade: { ...FILM_STOCKS[0].grade },
  bypassGrade: false,
  splitEnabled: true,
  splitRatio: 0.48,
  showGrid: false,
  loupePlate: null,
  apiConfig: loadApiConfig(),
  customCounter: CURATED_PLATES.length,
};

const $ = (id) => document.getElementById(id);
let splitTween = null;

function showToast(msg) {
  const el = $('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 2400);
}

function getStock(id) {
  return FILM_STOCKS.find((s) => s.id === id) || FILM_STOCKS[0];
}

function getActivePlate() {
  return state.plates.find((p) => p.id === state.activePlateId) || state.plates[0];
}

/* ── Hero Section & Mechanical Shutter ── */
function renderHeroSwitcher() {
  const host = $('heroSwitcher');
  host.innerHTML = CURATED_PLATES.map(
    (p, idx) => `
      <button class="hero-thumb ${idx === state.heroIdx ? 'active' : ''}" data-idx="${idx}" type="button" title="${p.frame} · ${p.title}" aria-label="切换首屏至 ${p.title}">
        <img src="${p.src}" alt="${p.title}" loading="lazy" />
      </button>
    `
  ).join('');
  host.querySelectorAll('.hero-thumb').forEach((btn) => {
    btn.addEventListener('click', () => setHeroPlate(Number(btn.dataset.idx)));
  });
}

function setHeroPlate(idx) {
  if (idx === state.heroIdx) return;
  state.heroIdx = idx;
  const p = CURATED_PLATES[idx] || CURATED_PLATES[0];
  triggerShutterBlink($('shutterCurtain'));

  const img = $('heroImg');
  setTimeout(() => {
    img.src = p.src;
    img.alt = p.title;
  }, 55);

  scrambleText($('heroFrameNo'), `${p.frame} / 0${CURATED_PLATES.length}`, 260);
  $('heroPlateTitle').textContent = p.title;
  scrambleText($('heroCamera'), p.camera, 320);
  scrambleText($('heroFilm'), p.film, 260);
  scrambleText($('heroSettings'), p.settings, 300);
  document.querySelectorAll('.hero-thumb').forEach((el, i) => el.classList.toggle('active', i === idx));
}

/* ── 35mm Pinned Cinema Storyboard Reel ── */
function renderCinemaReel() {
  const track = $('reelTrack');
  if (!track) return;
  track.innerHTML = CURATED_PLATES.map(
    (p) => `
      <button class="reel-card" data-reel-id="${p.id}" type="button" aria-label="载入 ${p.frame} ${p.title} 到暗房">
        <div class="reel-card-media">
          <img src="${p.src}" alt="${p.title}" loading="lazy" />
        </div>
        <div class="reel-card-foot">
          <span class="reel-card-title"><span class="frame-no">${p.frame}</span><span>${p.title}</span></span>
          <span class="reel-card-spec">${p.film} · ${p.aspect}</span>
        </div>
      </button>
    `
  ).join('');

  track.querySelectorAll('[data-reel-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playShutterClick();
      loadPlateIntoDarkroom(btn.dataset.reelId, true);
      showToast('已从 35mm 分镜胶卷载入暗房工作台');
    });
  });
}

/* ── Exhibition Wall with Official GSAP Flip & Scroll Parallax ── */
function renderExhibition(useFlip = false) {
  const grid = $('exhibitionGrid');
  const build = () => {
    grid.classList.toggle('contact-sheet', state.contactView);
    const items = state.filter === 'all' ? state.plates : state.plates.filter((p) => p.category === state.filter);

    grid.innerHTML = items
      .map(
        (p) => `
      <article class="plate-item ${p.span || 'tall'}" data-plate-id="${p.id}">
        <div class="plate-frame" data-open="${p.id}" tabindex="0" role="button" aria-label="放大检视 ${p.title}">
          <img src="${p.src}" alt="${p.title}" loading="lazy" />
          <div class="plate-overlay">
            <span class="frame-no">${p.frame}</span>
            <div class="plate-actions">
              <button class="plate-act-btn" data-darkroom="${p.id}" type="button">进暗房调色</button>
              <button class="plate-act-btn" data-recipe="${p.id}" type="button">套用配方</button>
            </div>
          </div>
        </div>
        <div class="plate-caption">
          <h3 class="plate-name"><span class="frame-no">${p.frame}</span><span>${p.title}</span></h3>
          <span class="plate-spec">${p.film} · ${p.aspect}</span>
        </div>
      </article>
    `
      )
      .join('');

    grid.querySelectorAll('[data-open]').forEach((el) => {
      const open = () => openLoupe(el.dataset.open);
      el.addEventListener('click', (e) => {
        if (e.target.closest('[data-darkroom]') || e.target.closest('[data-recipe]')) return;
        open();
      });
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    grid.querySelectorAll('[data-darkroom]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        loadPlateIntoDarkroom(btn.dataset.darkroom, true);
      });
    });

    grid.querySelectorAll('[data-recipe]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        loadPlateIntoDarkroom(btn.dataset.recipe, true);
        showToast('已将光学配方与提示词载入暗房工作台');
      });
    });

    observeDevelopingPlates(grid);
  };

  if (useFlip) {
    animateFlip(grid, build);
  } else {
    build();
    bindGalleryParallax(grid);
  }
}

/* ── Loupe Lightbox ── */
function openLoupe(plateId) {
  const p = state.plates.find((x) => x.id === plateId);
  if (!p) return;
  playShutterClick();
  state.loupePlate = p;
  $('loupeImg').src = p.src;
  $('loupeImg').alt = p.title;
  $('loupeFrame').textContent = p.frame;
  $('loupeTitle').textContent = p.title;
  $('loupeStory').textContent = p.story || '暗房实时生成的原创电影静帧。';
  $('loupeCamera').textContent = p.camera;
  $('loupeFilm').textContent = p.film;
  $('loupeSettings').textContent = p.settings;
  $('loupeAspect').textContent = p.aspect;
  $('loupePrompt').textContent = p.promptEn;
  $('loupeDialog').showModal();
  if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.gsap.fromTo(
      '#loupeDialog',
      { opacity: 0, scale: 0.96, y: 10 },
      { opacity: 1, scale: 1, y: 0, duration: 0.24, ease: 'power3.out', clearProps: 'transform' }
    );
  }
}

/* ── Sweeping Chemical Emulsion Wipe on Split Curtain ── */
function animateSplitSweep(targetRatio = 0.48) {
  if (!state.splitEnabled) return;
  if (splitTween) splitTween.kill();
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!window.gsap || reduce) {
    state.splitRatio = targetRatio;
    syncSplitUi();
    paintEasel();
    return;
  }
  const proxy = { r: 0.92 };
  state.splitRatio = proxy.r;
  syncSplitUi();
  paintEasel();
  splitTween = window.gsap.to(proxy, {
    r: targetRatio,
    duration: 0.56,
    ease: 'power3.out',
    onUpdate: () => {
      state.splitRatio = proxy.r;
      syncSplitUi();
      paintEasel();
    },
  });
}

/* ── Darkroom Studio Controls ── */
function renderStockPicker() {
  const host = $('stockPicker');
  host.innerHTML = FILM_STOCKS.map(
    (s) => `
      <button class="seg-btn ${s.id === state.stockId ? 'active' : ''}" data-stock="${s.id}" type="button">
        <span>${s.name}</span>
        <span style="width:10px;height:10px;border-radius:2px;background:${s.swatches[2]};flex-shrink:0;"></span>
      </button>
    `
  ).join('');
  host.querySelectorAll('[data-stock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playShutterClick();
      state.stockId = btn.dataset.stock;
      const stock = getStock(state.stockId);
      state.grade = { ...stock.grade };
      syncStockSelection();
      syncSlidersFromState();
      if (state.splitEnabled) animateSplitSweep(state.splitRatio < 0.25 ? 0.48 : state.splitRatio);
      else paintEasel();
    });
  });
}

function syncStockSelection() {
  const stock = getStock(state.stockId);
  $('selectedStockIso').textContent = stock.iso;
  document.querySelectorAll('#stockPicker .seg-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.stock === state.stockId);
  });
  updateCompiledPrompt();
}

function bindSegmentGroup(containerId, key) {
  const el = $(containerId);
  el.querySelectorAll('.seg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state[key] = btn.dataset.val;
      el.querySelectorAll('.seg-btn').forEach((b) => b.classList.toggle('active', b === btn));
      updateCompiledPrompt();
    });
  });
}

function updateCompiledPrompt() {
  const raw = ($('promptInput').value || '').trim() || CURATED_PLATES[0].promptZh;
  const stock = getStock(state.stockId);
  const compiled = `${raw}, captured on Leica M11 ${state.lens} lens at ${state.aperture}, ${stock.promptCue}, ${state.aspect} frame composition, museum exhibition print quality, natural chiaroscuro shadows, no artificial neon, no watermark`;
  $('compiledPrompt').textContent = compiled;
  updateEaselExif();
  return compiled;
}

function updateEaselExif() {
  const p = getActivePlate();
  const stock = getStock(state.stockId);
  $('easelExif').textContent = `FRAME ${p.frame} · ${state.lens.toUpperCase()} ${state.aperture} · ${stock.name.toUpperCase()} · ${state.aspect}`;
}

function loadImageOntoEasel(src) {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    state.activeImage = img;
    paintEasel();
  };
  img.src = src;
}

let paintQueued = false;
function paintEasel() {
  if (!state.activeImage) return;
  if (paintQueued) return;
  paintQueued = true;
  requestAnimationFrame(() => {
    paintQueued = false;
    const hist = renderDarkroomCanvas($('easelCanvas'), state.activeImage, state.grade, {
      bypass: state.bypassGrade,
      splitRatio: state.splitEnabled && !state.bypassGrade ? state.splitRatio : null,
    });
    drawHistogram($('histogramCanvas'), hist);
  });
}

function syncSplitUi() {
  const pct = Math.round(state.splitRatio * 100);
  $('splitCurtain').classList.toggle('visible', state.splitEnabled);
  $('btnSplitCurtain').classList.toggle('active', state.splitEnabled);
  const line = $('splitLine');
  line.style.left = `${pct}%`;
  line.setAttribute('aria-valuenow', String(pct));
}

/* ── Two-Phase Physical Gesture Split Curtain (1:1 Track + Velocity Release) ── */
function initSplitCurtainDrag() {
  const wrap = $('canvasFrameWrap');
  const line = $('splitLine');
  let dragging = false;
  let lastRatio = state.splitRatio;
  let lastT = 0;
  let ratioVel = 0; // ratio units per ms

  const updateFromClientX = (clientX) => {
    const canvasRect = $('easelCanvas').getBoundingClientRect();
    if (!canvasRect.width) return;
    const rawRatio = (clientX - canvasRect.left) / canvasRect.width;
    // Subtle rubber-band resistance near 5% / 95% edges
    let clamped = rawRatio;
    if (rawRatio < 0.05) clamped = 0.05 - (0.05 - rawRatio) * 0.18;
    else if (rawRatio > 0.95) clamped = 0.95 + (rawRatio - 0.95) * 0.18;
    clamped = Math.max(0.02, Math.min(0.98, clamped));

    const now = performance.now();
    const dt = Math.max(1, now - lastT);
    ratioVel = (clamped - lastRatio) / dt;
    lastRatio = clamped;
    lastT = now;

    // Track phase: strict 1:1 with pointer, zero easing
    state.splitRatio = clamped;
    syncSplitUi();
    paintEasel();
  };

  line.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (splitTween) splitTween.kill(); // Interruptible mid-flight!
    dragging = true;
    lastRatio = state.splitRatio;
    lastT = performance.now();
    ratioVel = 0;
    line.setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  });

  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    // Release phase: velocity-seeded physical settle + rubber-band rebound into [0.05, 0.95]
    const projected = Math.max(0.05, Math.min(0.95, state.splitRatio + ratioVel * 110));
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!window.gsap || reduce || Math.abs(projected - state.splitRatio) < 0.005) {
      state.splitRatio = Math.max(0.05, Math.min(0.95, state.splitRatio));
      syncSplitUi();
      paintEasel();
      return;
    }
    const proxy = { r: state.splitRatio };
    splitTween = window.gsap.to(proxy, {
      r: projected,
      duration: 0.34,
      ease: 'power3.out',
      onUpdate: () => {
        state.splitRatio = proxy.r;
        syncSplitUi();
        paintEasel();
      },
    });
  });

  line.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (splitTween) splitTween.kill();
      state.splitRatio = Math.max(0.05, state.splitRatio - 0.04);
      syncSplitUi();
      paintEasel();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (splitTween) splitTween.kill();
      state.splitRatio = Math.min(0.95, state.splitRatio + 0.04);
      syncSplitUi();
      paintEasel();
    }
  });

  wrap.addEventListener('dblclick', () => {
    if (!state.splitEnabled) return;
    if (splitTween) splitTween.kill();
    const proxy = { r: state.splitRatio };
    if (window.gsap && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      splitTween = window.gsap.to(proxy, {
        r: 0.5,
        duration: 0.36,
        ease: 'power3.out',
        onUpdate: () => {
          state.splitRatio = proxy.r;
          syncSplitUi();
          paintEasel();
        },
      });
    } else {
      state.splitRatio = 0.5;
      syncSplitUi();
      paintEasel();
    }
  });
}

function syncSlidersFromState() {
  $('slExposure').value = state.grade.exposure;
  $('valExposure').textContent = `${state.grade.exposure >= 0 ? '+' : ''}${(state.grade.exposure / 20).toFixed(1)} EV`;
  $('slContrast').value = state.grade.contrast;
  $('valContrast').textContent = String(state.grade.contrast);
  $('slWarmth').value = state.grade.warmth;
  $('valWarmth').textContent = String(state.grade.warmth);
  $('slMono').value = state.grade.mono;
  $('valMono').textContent = `${state.grade.mono}%`;
  $('slGrain').value = state.grade.grain;
  $('valGrain').textContent = String(state.grade.grain);
  $('slVignette').value = state.grade.vignette;
  $('valVignette').textContent = String(state.grade.vignette);
}

function bindSliders() {
  const map = [
    ['slExposure', 'exposure'],
    ['slContrast', 'contrast'],
    ['slWarmth', 'warmth'],
    ['slMono', 'mono'],
    ['slGrain', 'grain'],
    ['slVignette', 'vignette'],
  ];
  for (const [id, key] of map) {
    $(id).addEventListener('input', (e) => {
      state.grade[key] = Number(e.target.value);
      syncSlidersFromState();
      paintEasel();
    });
  }
}

function loadPlateIntoDarkroom(plateId, scrollToStudio = false) {
  const p = state.plates.find((x) => x.id === plateId);
  if (!p) return;
  state.activePlateId = p.id;
  $('promptInput').value = p.promptZh || p.promptEn;
  state.stockId = p.filmId || FILM_STOCKS[0].id;
  state.lens = p.lens || '35mm';
  state.aperture = p.aperture || 'f/1.4';
  state.aspect = p.aspect === '3:4' ? '4:5' : p.aspect;
  state.grade = { ...getStock(state.stockId).grade };

  document.querySelectorAll('#lensPicker .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.val === state.lens));
  document.querySelectorAll('#aperturePicker .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.val === state.aperture));
  document.querySelectorAll('#aspectPicker .seg-btn').forEach((b) => b.classList.toggle('active', b.dataset.val === state.aspect));

  syncStockSelection();
  syncSlidersFromState();
  syncSplitUi();
  loadImageOntoEasel(p.src);
  renderFilmRoll();

  if (scrollToStudio) {
    $('darkroom').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function renderFilmRoll() {
  const strip = $('rollStrip');
  $('rollCount').textContent = `${String(state.plates.length).padStart(2, '0')} FRAMES`;
  strip.innerHTML = state.plates
    .map(
      (p) => `
      <button class="roll-frame ${p.id === state.activePlateId ? 'active' : ''}" data-roll="${p.id}" type="button">
        <img src="${p.src}" alt="${p.title}" loading="lazy" draggable="false" />
        <span class="roll-frame-meta"><span>${p.frame}</span><span>${p.aspect}</span></span>
      </button>
    `
    )
    .join('');

  strip.querySelectorAll('[data-roll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playShutterClick();
      loadPlateIntoDarkroom(btn.dataset.roll, false);
    });
  });
}

/* ── Film Stock Ledger ── */
function renderStockLedger() {
  const host = $('stockLedger');
  host.innerHTML = FILM_STOCKS.map(
    (s) => `
      <div class="stock-row">
        <div>
          <div class="stock-name">${s.name}</div>
          <div class="stock-zh">${s.zh} · ${s.iso}</div>
        </div>
        <div class="stock-swatches" aria-label="${s.name} 色阶参考">
          ${s.swatches.map((hex) => `<span class="swatch-bar" style="background:${hex};" title="${hex}"></span>`).join('')}
        </div>
        <div class="stock-col"><span>色彩与颗粒特性</span>${s.tone}</div>
        <div class="stock-col"><span>推荐光影题材</span>${s.scene}</div>
        <button class="btn-ghost" data-use-stock="${s.id}" type="button">装入此卷胶片</button>
      </div>
    `
  ).join('');

  host.querySelectorAll('[data-use-stock]').forEach((btn) => {
    btn.addEventListener('click', () => {
      playShutterClick();
      const stock = getStock(btn.dataset.useStock);
      state.stockId = stock.id;
      state.grade = { ...stock.grade };
      syncStockSelection();
      syncSlidersFromState();
      $('darkroom').scrollIntoView({ behavior: 'smooth', block: 'start' });
      animateSplitSweep(0.45);
      showToast(`已装入 ${stock.name} 胶片与对应暗房曲线`);
    });
  });
}

/* ── API Config & Live AI Generation ── */
function syncApiBadge() {
  const hasKey = Boolean(state.apiConfig.apiKey && state.apiConfig.apiKey.trim());
  $('apiDot').classList.toggle('live', hasKey);
  $('apiStatusLabel').textContent = hasKey ? `${state.apiConfig.model.split('/').pop()} 已就绪` : '接入生图 API';
  $('shutterHint').textContent = hasKey
    ? `已就绪：${state.apiConfig.model}（直连 ${new URL(state.apiConfig.endpoint).host}），按下快门即可实时生成并加入底片卷。`
    : '未配置 API Key 时点击将执行本地胶片配方校准演示；点右上角填入 OpenAI / 硅基流动 FLUX / Gemini Key 即可实时 AI 生图。';
}

function initApiModal() {
  const sel = $('apiProvider');
  sel.innerHTML = Object.entries(PROVIDER_PRESETS)
    .map(([k, v]) => `<option value="${k}">${v.label}</option>`)
    .join('');

  const fillFields = (cfg) => {
    sel.value = cfg.provider || 'openai';
    $('apiEndpoint').value = cfg.endpoint || PROVIDER_PRESETS.openai.endpoint;
    $('apiModel').value = cfg.model || PROVIDER_PRESETS.openai.model;
    $('apiKey').value = cfg.apiKey || '';
  };

  sel.addEventListener('change', () => {
    const preset = PROVIDER_PRESETS[sel.value] || PROVIDER_PRESETS.custom;
    $('apiEndpoint').value = preset.endpoint;
    $('apiModel').value = preset.model;
  });

  const openModal = () => {
    fillFields(state.apiConfig);
    $('apiDialog').showModal();
  };
  $('btnApiStatus').addEventListener('click', openModal);
  $('btnOpenApi2').addEventListener('click', openModal);
  $('btnCloseApi').addEventListener('click', () => $('apiDialog').close());

  $('btnClearApi').addEventListener('click', () => {
    state.apiConfig = { ...state.apiConfig, apiKey: '' };
    saveApiConfig(state.apiConfig);
    fillFields(state.apiConfig);
    syncApiBadge();
    showToast('已清除本地 API 密钥');
  });

  $('apiForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.apiConfig = {
      provider: sel.value,
      endpoint: $('apiEndpoint').value.trim(),
      model: $('apiModel').value.trim(),
      apiKey: $('apiKey').value.trim(),
    };
    saveApiConfig(state.apiConfig);
    syncApiBadge();
    $('apiDialog').close();
    showToast(state.apiConfig.apiKey ? 'API 配置已保存至本机浏览器' : '已切换为本地配方模式');
  });
}

async function handleGenerateClick() {
  const compiled = updateCompiledPrompt();
  const stock = getStock(state.stockId);
  const dev = $('devOverlay');
  const btn = $('btnGenerate');

  playShutterClick();
  btn.disabled = true;
  dev.classList.add('active');

  if (!state.apiConfig.apiKey || !state.apiConfig.apiKey.trim()) {
    $('devLabel').textContent = `OPTICAL PREVIEW · 正在按 ${stock.name} 曲线显影…`;
    await new Promise((r) => setTimeout(r, 760));
    state.grade = { ...stock.grade };
    syncSlidersFromState();
    dev.classList.remove('active');
    btn.disabled = false;
    animateSplitSweep(0.45);
    showToast(`已按 ${stock.name} 显影并扫过分屏拉帘（配置 API Key 可实时生成新画面）`);
    return;
  }

  try {
    $('devLabel').textContent = `SAFELIGHT EXPOSING · 正在调用 ${state.apiConfig.model} 显影…`;
    const imgUrl = await generateImageViaApi({
      prompt: compiled,
      aspect: state.aspect,
      config: state.apiConfig,
    });

    state.customCounter += 1;
    const frameNo = `${String(state.customCounter).padStart(2, '0')}A`;
    const rawTitle = ($('promptInput').value || '暗房显影').trim().slice(0, 14);
    const newPlate = {
      id: `gen-${Date.now()}`,
      frame: frameNo,
      title: `${rawTitle} · AI Print`,
      category: 'cinema',
      categoryLabel: '暗房新作',
      aspect: state.aspect === '4:5' ? '3:4' : state.aspect,
      span: state.aspect === '4:5' ? 'tall' : 'wide',
      src: imgUrl,
      camera: `Safelight · ${state.lens} ${state.aperture}`,
      filmId: stock.id,
      film: stock.name,
      settings: `${state.aperture} · ${stock.iso}`,
      lens: state.lens,
      aperture: state.aperture,
      story: `由 ${state.apiConfig.model} 结合 ${stock.name} 光学配方于本机实时显影生成。`,
      promptZh: $('promptInput').value.trim(),
      promptEn: compiled,
    };

    state.plates.unshift(newPlate);
    state.activePlateId = newPlate.id;
    state.grade = { ...DEFAULT_GRADE };
    syncSlidersFromState();
    renderExhibition(true);
    renderFilmRoll();
    loadImageOntoEasel(imgUrl);
    showToast(`新成片 ${frameNo} 已显影完成并收入画廊`);
  } catch (err) {
    showToast(`显影失败：${err.message || err}`);
  } finally {
    dev.classList.remove('active');
    btn.disabled = false;
  }
}

/* ── Boot & Event Binding ── */
function boot() {
  registerMotionPlugins();
  renderHeroSwitcher();
  renderCinemaReel();
  renderExhibition(false);
  renderStockPicker();
  renderStockLedger();
  bindSegmentGroup('lensPicker', 'lens');
  bindSegmentGroup('aperturePicker', 'aperture');
  bindSegmentGroup('aspectPicker', 'aspect');
  bindSliders();
  initSplitCurtainDrag();
  initMomentumStrip($('rollStrip'));
  initApiModal();
  syncApiBadge();

  // Initialize official GSAP ScrollTrigger Cinema Storyboard & optical interactions
  initCinemaStoryboard({ platesCount: CURATED_PLATES.length });
  initHeroRangefinder({
    heroEl: $('heroSection'),
    imgEl: $('heroImg'),
    reticleEl: $('heroReticle'),
    coordsEl: $('reticleCoords'),
  });
  initScrollTelemetry({
    progressEl: $('scrollMeter'),
    navLinks: document.querySelectorAll('.topnav a'),
    filmMeterEl: $('filmMeter'),
  });
  const loupe = initOpticalLoupe($('opticalLoupe'));

  $('btnLoupeTool').addEventListener('click', () => {
    const next = !loupe.isEnabled();
    loupe.setEnabled(next);
    $('btnLoupeTool').classList.toggle('active', next);
    $('btnLoupeTool').setAttribute('aria-pressed', String(next));
    showToast(next ? '已开启 2.5× 光学放大镜（移至任意摄影画面即可检视颗粒）' : '已关闭光学放大镜');
  });

  $('btnSound').addEventListener('click', () => {
    const on = toggleShutterSound();
    $('btnSound').classList.toggle('active', on);
    $('btnSound').setAttribute('aria-pressed', String(on));
    showToast(on ? '已开启机械布帘快门音效' : '已静音快门音效');
  });

  loadPlateIntoDarkroom(CURATED_PLATES[0].id, false);

  // Filter buttons with official GSAP Flip animation
  $('filterBar').querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.cat;
      $('filterBar').querySelectorAll('[data-cat]').forEach((b) => b.classList.toggle('active', b === btn));
      renderExhibition(true);
    });
  });

  $('btnViewMode').addEventListener('click', () => {
    state.contactView = !state.contactView;
    $('btnViewMode').classList.toggle('active', state.contactView);
    $('btnViewMode').textContent = state.contactView ? '策展墙视图' : '接触印相';
    renderExhibition(true);
  });

  // Prompt & Random inspiration
  $('promptInput').addEventListener('input', updateCompiledPrompt);
  $('btnRandomPrompt').addEventListener('click', () => {
    const pick = RANDOM_PROMPTS[Math.floor(Math.random() * RANDOM_PROMPTS.length)];
    $('promptInput').value = pick;
    updateCompiledPrompt();
    showToast('已填入新的胶片画面灵感');
  });

  $('btnCopyCompiled').addEventListener('click', () => {
    navigator.clipboard.writeText($('compiledPrompt').textContent).then(() => showToast('已复制完整光学提示词'));
  });

  $('btnGenerate').addEventListener('click', handleGenerateClick);

  // Darkroom easel tools
  $('btnSplitCurtain').addEventListener('click', () => {
    state.splitEnabled = !state.splitEnabled;
    syncSplitUi();
    paintEasel();
  });

  $('btnRuleGrid').addEventListener('click', () => {
    state.showGrid = !state.showGrid;
    $('btnRuleGrid').classList.toggle('active', state.showGrid);
    $('gridOverlay').classList.toggle('visible', state.showGrid);
  });

  const startCompare = () => { state.bypassGrade = true; $('btnCompare').classList.add('active'); paintEasel(); };
  const stopCompare = () => { state.bypassGrade = false; $('btnCompare').classList.remove('active'); paintEasel(); };
  $('btnCompare').addEventListener('mousedown', startCompare);
  $('btnCompare').addEventListener('mouseup', stopCompare);
  $('btnCompare').addEventListener('mouseleave', stopCompare);
  $('btnCompare').addEventListener('touchstart', startCompare, { passive: true });
  $('btnCompare').addEventListener('touchend', stopCompare);

  $('btnResetGrade').addEventListener('click', () => {
    state.grade = { ...DEFAULT_GRADE };
    syncSlidersFromState();
    paintEasel();
    showToast('已重置暗房光学滑块');
  });

  $('btnApplyStockGrade').addEventListener('click', () => {
    const stock = getStock(state.stockId);
    state.grade = { ...stock.grade };
    syncSlidersFromState();
    animateSplitSweep(0.46);
    showToast(`已套用 ${stock.name} 胶片曝光曲线`);
  });

  // Local photo upload into darkroom
  $('fileUpload').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    state.customCounter += 1;
    const frameNo = `${String(state.customCounter).padStart(2, '0')}A`;
    const uploaded = {
      id: `local-${Date.now()}`,
      frame: frameNo,
      title: file.name.replace(/\.[^.]+$/, ''),
      category: 'objects',
      categoryLabel: '本地导入',
      aspect: '3:2',
      span: 'wide',
      src: url,
      camera: 'Local Upload · Darkroom',
      filmId: state.stockId,
      film: getStock(state.stockId).name,
      settings: 'Original File',
      lens: state.lens,
      aperture: state.aperture,
      story: '从本机导入暗房进行实时胶片调色与硫酸钡相纸边印导出。',
      promptZh: $('promptInput').value,
      promptEn: updateCompiledPrompt(),
    };
    state.plates.unshift(uploaded);
    state.activePlateId = uploaded.id;
    renderFilmRoll();
    loadImageOntoEasel(url);
    showToast(`已导入 ${file.name} 至暗房画布`);
  });

  // Archival PNG export
  $('btnExportPng').addEventListener('click', () => {
    if (!state.activeImage) return;
    playShutterClick();
    const p = getActivePlate();
    const stock = getStock(state.stockId);
    const dataUrl = exportArchivalPng(state.activeImage, state.grade, {
      archivalBorder: $('chkArchivalBorder').checked,
      frameLabel: p.frame,
      exifLine: `${state.lens.toUpperCase()} ${state.aperture} · ${stock.name.toUpperCase()} · ${stock.iso}`,
    });
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = `safelight-${p.frame.toLowerCase()}.png`;
    a.click();
    showToast(`已导出收藏级成片 safelight-${p.frame.toLowerCase()}.png`);
  });

  // Loupe modal controls
  $('btnCloseLoupe').addEventListener('click', () => $('loupeDialog').close());
  $('loupeDialog').addEventListener('click', (e) => {
    if (e.target === $('loupeDialog')) $('loupeDialog').close();
  });
  $('btnLoupeCopy').addEventListener('click', () => {
    if (!state.loupePlate) return;
    navigator.clipboard.writeText(state.loupePlate.promptEn).then(() => showToast('已复制该母片英文生图配方'));
  });
  $('btnLoupeLoad').addEventListener('click', () => {
    if (!state.loupePlate) return;
    const id = state.loupePlate.id;
    $('loupeDialog').close();
    loadPlateIntoDarkroom(id, true);
  });
  $('btnLoupeDownload').addEventListener('click', () => {
    if (!state.loupePlate) return;
    const p = state.loupePlate;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const url = exportArchivalPng(img, DEFAULT_GRADE, {
        archivalBorder: true,
        frameLabel: p.frame,
        exifLine: `${p.camera.toUpperCase()} · ${p.film.toUpperCase()}`,
      });
      const a = document.createElement('a');
      a.href = url;
      a.download = `safelight-${p.frame.toLowerCase()}-print.png`;
      a.click();
      showToast(`已导出带边印成片 ${p.frame}`);
    };
    img.src = p.src;
  });

  // Global keyboard shortcuts (no entrance animation on high-frequency shortcut per Emil!)
  window.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select')) return;
    if (e.key.toLowerCase() === 'g') {
      $('darkroom').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

boot();
