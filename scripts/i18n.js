const LANG_KEY = 'safelight_lang_v1';

export const DICT = {
  zh: {
    pageTitle: 'Safelight 暗房',
    brandSub: '暗房',
    navReel: '电影胶卷',
    navGallery: '策展画廊',
    navDarkroom: '暗房生图',
    navStocks: '胶片配方',
    btnLoupe: '放大镜',
    btnSound: '快门声',
    btnApi: 'API 设置',
    btnEnterDarkroom: '进入暗房',
    heroTitleHtml: '光影落纸，<br />在暗房里显影。',
    heroLead: '用镜头焦段与胶片色阶生成静帧，在暗房里完成显影。',
    heroCtaPrimary: '开始创作',
    heroCtaSecondary: '浏览画廊',
    reelTitle: '35mm 分镜胶卷',
    reelSub: '点击任意画格载入暗房。',
    galleryTitle: '策展画廊',
    catAll: '全部母片',
    catCinema: '夜色电影',
    catArch: '建筑光影',
    catPortrait: '胶片人像',
    catMono: '黑白银盐',
    catObjects: '静物器物',
    viewContact: '接触印相',
    viewWall: '策展画廊',
    actDarkroom: '进暗房调色',
    actRecipe: '套用配方',
    darkroomTitle: '暗房工作台',
    btnModelSettings: '模型设置',
    btnImportPhoto: '导入照片',
    lblPrompt: '画面描述',
    btnRandomPrompt: '随机灵感',
    phPrompt: '描述你想拍摄的画面…',
    lblStock: '胶片乳剂 Film Stock',
    lblLens: '等效焦段 Focal Length',
    lblAperture: '光圈与画幅 Aperture & Format',
    lblCompiled: '提示词预览',
    btnCopy: '复制',
    btnGenerate: '生成影像',
    hintNoKey: '未配置 API 时将应用当前胶片预设。',
    hintWithKey: '当前模型：{model}',
    btnSplit: '分屏对比',
    btnGrid: '构图线',
    btnCompare: '对比原片',
    btnReset: '重置',
    tagRaw: 'RAW 原片',
    tagGraded: 'GRADED 显影',
    gradeTitle: '调色台',
    histCaption: 'RGB / 亮度直方图',
    btnApplyStock: '应用胶片预设',
    slExposure: '曝光补偿',
    slContrast: '光影反差',
    slWarmth: '钨丝色温',
    slMono: '银盐黑白',
    slGrain: '胶片颗粒',
    slVignette: '镜头暗角',
    chkBorder: '附带相纸白边与参数边印',
    btnExport: '导出 PNG',
    rollTitle: '底片卷',
    stocksTitle: '胶片配方',
    stockColTone: '影调',
    stockColScene: '适用场景',
    btnUseStock: '使用此卷',
    footerBrand: 'Safelight 暗房',
    footerShortcuts: 'G 暗房 · Alt 放大镜 · Esc 关闭',
    btnClose: '关闭',
    metaCamera: '相机与镜头',
    metaFilm: '胶片乳剂',
    metaExposure: '曝光参数',
    metaAspect: '原始画幅',
    lblLoupePrompt: '提示词',
    btnLoupeLoad: '在暗房打开',
    apiTitle: '生图 API 设置',
    apiNote: '密钥仅保存在当前浏览器本地。',
    apiProvider: '服务商',
    apiClear: '清除密钥',
    apiSave: '保存配置',
    toastLoaded: '已载入暗房',
    toastRecipe: '已套用配方',
    toastStockSwitched: '已切换至 {name}',
    toastStockApplied: '已应用 {name}',
    toastPresetApplied: '已应用 {name} 预设',
    toastConfigSaved: '配置已保存',
    toastKeyCleared: '已清除密钥',
    toastLoupeOn: '放大镜已开启',
    toastLoupeOff: '放大镜已关闭',
    toastSoundOn: '快门音已开启',
    toastSoundOff: '快门音已关闭',
    toastRandom: '已更换灵感',
    toastCopied: '已复制提示词',
    toastReset: '已重置调色',
    toastImported: '已导入 {name}',
    toastExported: '已导出 {name}',
    toastNewPrint: '新成片 {frame} 已加入画廊',
    toastGenFail: '显影失败：{err}',
    devPreview: '正在按 {name} 显影…',
    devExposing: '正在调用 {model} 生成…',
    localUploadStory: '本地导入照片',
    langSwitchLabel: 'EN',
  },
  en: {
    pageTitle: 'Safelight — Analog Darkroom',
    brandSub: 'Darkroom',
    navReel: 'Film Reel',
    navGallery: 'Gallery',
    navDarkroom: 'Darkroom',
    navStocks: 'Film Stocks',
    btnLoupe: 'Loupe',
    btnSound: 'Shutter',
    btnApi: 'API',
    btnEnterDarkroom: 'Darkroom',
    heroTitleHtml: 'Light on paper,<br />developed in the dark.',
    heroLead: 'Compose with focal length and film stock, then grade in a live browser darkroom.',
    heroCtaPrimary: 'Open Darkroom',
    heroCtaSecondary: 'View Gallery',
    reelTitle: '35mm Film Reel',
    reelSub: 'Click any frame to open in the darkroom.',
    galleryTitle: 'Exhibition',
    catAll: 'All Plates',
    catCinema: 'Cinema',
    catArch: 'Architecture',
    catPortrait: 'Portrait',
    catMono: 'Monochrome',
    catObjects: 'Still Life',
    viewContact: 'Contact Sheet',
    viewWall: 'Exhibition Wall',
    actDarkroom: 'Open Darkroom',
    actRecipe: 'Use Recipe',
    darkroomTitle: 'Darkroom',
    btnModelSettings: 'API Settings',
    btnImportPhoto: 'Import Photo',
    lblPrompt: 'Scene Prompt',
    btnRandomPrompt: 'Random',
    phPrompt: 'Describe the photograph you want to shoot…',
    lblStock: 'Film Stock',
    lblLens: 'Focal Length',
    lblAperture: 'Aperture & Format',
    lblCompiled: 'Compiled Prompt',
    btnCopy: 'Copy',
    btnGenerate: 'Expose Frame',
    hintNoKey: 'Applies the selected film preset when no API key is configured.',
    hintWithKey: 'Model: {model}',
    btnSplit: 'Split Curtain',
    btnGrid: 'Rule Grid',
    btnCompare: 'Hold Raw',
    btnReset: 'Reset',
    tagRaw: 'RAW',
    tagGraded: 'GRADED',
    gradeTitle: 'Grading',
    histCaption: 'RGB / Luma Histogram',
    btnApplyStock: 'Apply Stock',
    slExposure: 'Exposure',
    slContrast: 'Contrast',
    slWarmth: 'Warmth',
    slMono: 'Monochrome',
    slGrain: 'Grain',
    slVignette: 'Vignette',
    chkBorder: 'Baryta border & EXIF margin',
    btnExport: 'Export PNG',
    rollTitle: 'Film Roll',
    stocksTitle: 'Film Stocks',
    stockColTone: 'Tone',
    stockColScene: 'Subjects',
    btnUseStock: 'Load Stock',
    footerBrand: 'Safelight',
    footerShortcuts: 'G Darkroom · Alt Loupe · Esc Close',
    btnClose: 'Close',
    metaCamera: 'Camera & Lens',
    metaFilm: 'Film Stock',
    metaExposure: 'Exposure',
    metaAspect: 'Format',
    lblLoupePrompt: 'Prompt',
    btnLoupeLoad: 'Open in Darkroom',
    apiTitle: 'Image API Settings',
    apiNote: 'Keys are stored locally in your browser only.',
    apiProvider: 'Provider',
    apiClear: 'Clear Key',
    apiSave: 'Save',
    toastLoaded: 'Loaded in darkroom',
    toastRecipe: 'Recipe applied',
    toastStockSwitched: 'Switched to {name}',
    toastStockApplied: 'Applied {name}',
    toastPresetApplied: 'Applied {name} preset',
    toastConfigSaved: 'Settings saved',
    toastKeyCleared: 'API key cleared',
    toastLoupeOn: '2.5× loupe on',
    toastLoupeOff: 'Loupe off',
    toastSoundOn: 'Shutter sound on',
    toastSoundOff: 'Shutter sound muted',
    toastRandom: 'Prompt updated',
    toastCopied: 'Prompt copied',
    toastReset: 'Grading reset',
    toastImported: 'Imported {name}',
    toastExported: 'Exported {name}',
    toastNewPrint: 'Frame {frame} added to gallery',
    toastGenFail: 'Generation failed: {err}',
    devPreview: 'Developing with {name}…',
    devExposing: 'Generating with {model}…',
    localUploadStory: 'Imported from local disk.',
    langSwitchLabel: '中文',
  },
};

export const STOCK_EN = {
  'cinestill-800t': {
    sub: 'Tungsten Cinema Stock',
    tone: 'Warm amber highlights · Cool charcoal shadows · Red halation',
    scene: 'Rainy night alleys, tungsten interiors, late-night stations',
  },
  'portra-400': {
    sub: 'Color Negative',
    tone: 'Natural skin tones · Soft golden roll-off · Fine grain',
    scene: 'Golden-hour architecture, portraits, natural-light interiors',
  },
  'ilford-hp5': {
    sub: 'Silver-Gelatin B&W',
    tone: 'Luminous platinum highlights · Velvety blacks · Tactile grain',
    scene: 'Minimalist seascapes, geometric shadow play, street documentary',
  },
  'vision3-500t': {
    sub: '35mm Motion Picture',
    tone: 'Deep mahogany shadows · Cinema latitude · Warm tungsten pools',
    scene: 'Sleeper train corridors, wood-paneled studies, quiet cinema frames',
  },
  'provia-100f': {
    sub: 'Daylight Slide Film',
    tone: 'Ultra-fine grain · Crisp tonal fidelity · Architectural micro-contrast',
    scene: 'Slate tabletop still life, ceramics and metal, early morning light',
  },
  'leica-monochrom': {
    sub: 'Pure Monochrome Sensor',
    tone: 'High micro-contrast · Clean high ISO · Luminous tonal steps',
    scene: 'Low-light portraits, side-lit studios, minimalist silhouettes',
  },
};

export const PLATE_EN = {
  'plate-01': {
    title: 'After Hours Alley',
    story: 'A rain-slicked stone alleyway after midnight, lit by a lone warm paper lantern and distant crimson taillights.',
  },
  'plate-02': {
    title: 'Brutalist Solstice',
    story: 'A diagonal shaft of late-afternoon amber light slicing across board-formed concrete and a dark travertine stairwell.',
  },
  'plate-03': {
    title: 'Kiln Hands',
    story: 'Directional tungsten light grazing weathered hands shaping matte dark stoneware on a potter’s wheel.',
  },
  'plate-04': {
    title: 'Basalt Tide',
    story: 'Four-second dawn exposure turning North Atlantic swells into matte silver around solitary sea stacks.',
  },
  'plate-05': {
    title: 'Obsidian Pour',
    story: 'Backlit steam rising from a matte black ceramic carafe beside a smoked-glass espresso tumbler and brass stopwatch.',
  },
  'plate-06': {
    title: 'Sleeper 04',
    story: 'A quiet vintage European night train corridor with mahogany paneling, warm brass sconces, and rain-streaked glass.',
  },
};

export const RANDOM_PROMPTS_EN = [
  'Misty Kyoto wooden eaves at dawn, damp moss garden and cast-iron teapot with soft warm light glowing through shoji screens',
  'Quiet late-night gallery hall, lone visitor in a dark charcoal wool coat standing before a large silver-gelatin print under top light',
  'Nordic black-timber cabin windowsill with a cup of black coffee and an open architectural sketchbook overlooking winter sea fog',
  'Corner of a vintage vinyl record shop lit by a warm amber desk lamp across a walnut turntable and spinning stylus',
  'Rear car of a vintage night tram in rain, amber streetlights refracting across wet windows and empty leather seats',
];

let currentLang = detectInitialLang();

function detectInitialLang() {
  try {
    const urlLang = new URLSearchParams(window.location.search).get('lang');
    if (urlLang === 'en' || urlLang === 'zh') return urlLang;
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'en' || saved === 'zh') return saved;
  } catch {}
  const nav = (typeof navigator !== 'undefined' && navigator.language) || 'zh';
  return nav.toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  currentLang = lang === 'en' ? 'en' : 'zh';
  try {
    localStorage.setItem(LANG_KEY, currentLang);
  } catch {}
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';
  document.title = t('pageTitle');
  return currentLang;
}

export function t(key, vars = null) {
  const table = DICT[currentLang] || DICT.zh;
  let str = table[key] ?? DICT.zh[key] ?? key;
  if (vars) {
    for (const [k, v] of Object.entries(vars)) {
      str = str.replace(`{${k}}`, String(v));
    }
  }
  return str;
}

export function applyStaticI18n() {
  document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN';
  document.title = t('pageTitle');
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
}
