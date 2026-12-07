const CFG_KEY = 'safelight_api_config_v1';

export const PROVIDER_PRESETS = {
  openai: {
    label: 'OpenAI Images (gpt-image-1 / dall-e-3)',
    endpoint: 'https://api.openai.com/v1/images/generations',
    model: 'gpt-image-1',
    kind: 'openai',
  },
  siliconflow: {
    label: 'SiliconFlow 硅基流动 (FLUX.1-schnell / Kolors)',
    endpoint: 'https://api.siliconflow.cn/v1/images/generations',
    model: 'black-forest-labs/FLUX.1-schnell',
    kind: 'openai',
  },
  gemini: {
    label: 'Google Gemini Imagen 3 (REST)',
    endpoint: 'https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict',
    model: 'imagen-3.0-generate-002',
    kind: 'gemini',
  },
  custom: {
    label: '自定义 OpenAI 兼容接口 (Together / 本地 ComfyUI / A1111 网关)',
    endpoint: 'http://127.0.0.1:8000/v1/images/generations',
    model: 'flux-dev',
    kind: 'openai',
  },
};

export function loadApiConfig() {
  try {
    const raw = localStorage.getItem(CFG_KEY);
    if (!raw) return { provider: 'openai', endpoint: PROVIDER_PRESETS.openai.endpoint, model: PROVIDER_PRESETS.openai.model, apiKey: '' };
    return { ...PROVIDER_PRESETS.openai, ...JSON.parse(raw) };
  } catch {
    return { provider: 'openai', endpoint: PROVIDER_PRESETS.openai.endpoint, model: PROVIDER_PRESETS.openai.model, apiKey: '' };
  }
}

export function saveApiConfig(cfg) {
  try {
    localStorage.setItem(CFG_KEY, JSON.stringify(cfg));
  } catch {}
}

function aspectToOpenAiSize(aspect) {
  if (aspect === '16:9' || aspect === '3:2') return '1536x1024';
  if (aspect === '4:5') return '1024x1536';
  return '1024x1024';
}

function aspectToDalleSize(aspect) {
  if (aspect === '16:9' || aspect === '3:2') return '1792x1024';
  if (aspect === '4:5') return '1024x1792';
  return '1024x1024';
}

export async function generateImageViaApi({ prompt, aspect, config }) {
  if (!config.apiKey || !config.apiKey.trim()) {
    throw new Error('NO_API_KEY');
  }

  const preset = PROVIDER_PRESETS[config.provider] || PROVIDER_PRESETS.custom;
  const endpoint = (config.endpoint || preset.endpoint).trim();
  const model = (config.model || preset.model).trim();

  if (preset.kind === 'gemini' || endpoint.includes('generativelanguage.googleapis.com')) {
    const url = endpoint.includes('key=') ? endpoint : `${endpoint}?key=${encodeURIComponent(config.apiKey.trim())}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        instances: [{ prompt }],
        parameters: { sampleCount: 1, aspectRatio: aspect === '4:5' ? '3:4' : aspect },
      }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error?.message || `HTTP ${res.status}`);
    const b64 = data.predictions?.[0]?.bytesBase64Encoded;
    if (!b64) throw new Error('API 返回中未包含图像数据');
    return `data:image/png;base64,${b64}`;
  }

  const size = model.includes('dall-e') ? aspectToDalleSize(aspect) : aspectToOpenAiSize(aspect);
  const body = { model, prompt, n: 1, size };
  if (model.includes('dall-e')) body.response_format = 'b64_json';

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey.trim()}`,
    },
    body: JSON.stringify(body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error?.message || data.message || `HTTP ${res.status}`);

  const item = data.data?.[0] || data.images?.[0];
  if (!item) throw new Error('接口返回成功但未包含图片字段');
  if (item.b64_json) return `data:image/png;base64,${item.b64_json}`;
  if (item.url) return item.url;
  throw new Error('无法解析返回的图片地址');
}
