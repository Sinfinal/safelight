export const DEFAULT_GRADE = {
  exposure: 0,
  contrast: 0,
  warmth: 0,
  mono: 0,
  grain: 18,
  vignette: 16,
};

function clampByte(v) {
  return v < 0 ? 0 : v > 255 ? 255 : v;
}

/**
 * Renders an optical darkroom grade onto `canvas`, optionally splitting raw original on the left
 * and graded print on the right (`splitRatio` between 0 and 1), and returns live RGB/Luminance
 * histogram buckets (64 bins) computed from the graded pixels.
 */
export function renderDarkroomCanvas(
  canvas,
  img,
  grade,
  { bypass = false, splitRatio = null, maxWidth = 1400 } = {}
) {
  if (!img || !img.naturalWidth) return null;
  const scale = Math.min(1, maxWidth / img.naturalWidth);
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(img, 0, 0, w, h);

  const histR = new Uint32Array(64);
  const histG = new Uint32Array(64);
  const histB = new Uint32Array(64);
  const histL = new Uint32Array(64);

  const imgData = ctx.getImageData(0, 0, w, h);
  const d = imgData.data;

  const splitX = splitRatio !== null ? Math.round(w * Math.max(0, Math.min(1, splitRatio))) : -1;

  const expMul = Math.pow(2, (grade.exposure || 0) / 35);
  const cVal = (grade.contrast || 0) * 1.4;
  const cFactor = (259 * (cVal + 255)) / (255 * (259 - cVal));
  const warm = (grade.warmth || 0) * 0.55;
  const monoMix = Math.max(0, Math.min(1, (grade.mono || 0) / 100));
  const grainAmp = (grade.grain || 0) * 0.42;

  let seed = 133791;
  for (let y = 0; y < h; y++) {
    const rowOff = y * w * 4;
    for (let x = 0; x < w; x++) {
      const i = rowOff + x * 4;
      const inRawSide = bypass || (splitX >= 0 && x < splitX);
      let r = d[i];
      let g = d[i + 1];
      let b = d[i + 2];

      if (!inRawSide) {
        r *= expMul;
        g *= expMul;
        b *= expMul;

        r = cFactor * (r - 128) + 128 + warm;
        g = cFactor * (g - 128) + 128 + warm * 0.2;
        b = cFactor * (b - 128) + 128 - warm * 0.85;

        if (monoMix > 0) {
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          r = r * (1 - monoMix) + lum * monoMix;
          g = g * (1 - monoMix) + lum * monoMix;
          b = b * (1 - monoMix) + lum * monoMix;
        }

        if (grainAmp > 0.5) {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          const noise = ((seed & 0xff) / 255 - 0.5) * grainAmp;
          r += noise;
          g += noise;
          b += noise;
        }

        r = clampByte(r);
        g = clampByte(g);
        b = clampByte(b);
        d[i] = r;
        d[i + 1] = g;
        d[i + 2] = b;
      }

      // Sample every 4th pixel for blazing-fast 60fps histogram updates
      if ((x & 1) === 0 && (y & 1) === 0) {
        const lum = clampByte(0.299 * r + 0.587 * g + 0.114 * b);
        histR[r >> 2]++;
        histG[g >> 2]++;
        histB[b >> 2]++;
        histL[lum >> 2]++;
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);

  if (!bypass && grade.vignette > 0) {
    ctx.save();
    if (splitX >= 0) {
      ctx.beginPath();
      ctx.rect(splitX, 0, w - splitX, h);
      ctx.clip();
    }
    const vig = ctx.createRadialGradient(
      w * 0.5,
      h * 0.5,
      Math.min(w, h) * 0.28,
      w * 0.5,
      h * 0.5,
      Math.max(w, h) * 0.72
    );
    const alpha = Math.min(0.75, (grade.vignette / 100) * 0.72);
    vig.addColorStop(0, 'rgba(10, 9, 8, 0)');
    vig.addColorStop(1, `rgba(10, 9, 8, ${alpha.toFixed(3)})`);
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  }

  return { histR, histG, histB, histL };
}

/**
 * Draws a precision Leica/Lightroom-style optical tonal histogram onto `histCanvas`.
 */
export function drawHistogram(histCanvas, hist) {
  if (!histCanvas || !hist) return;
  const ctx = histCanvas.getContext('2d');
  const w = histCanvas.width;
  const h = histCanvas.height;
  ctx.clearRect(0, 0, w, h);

  // Subtle 4-zone exposure guide hairlines
  ctx.strokeStyle = 'rgba(242, 239, 233, 0.08)';
  ctx.lineWidth = 1;
  for (let i = 1; i < 4; i++) {
    const gx = Math.round((w * i) / 4) + 0.5;
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, h);
    ctx.stroke();
  }

  let peak = 1;
  for (let i = 2; i < 62; i++) {
    if (hist.histL[i] > peak) peak = hist.histL[i];
  }
  peak *= 1.08;

  const drawCurve = (bins, stroke, fill) => {
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let i = 0; i < 64; i++) {
      const x = (i / 63) * w;
      const y = h - Math.min(1, bins[i] / peak) * (h - 6);
      ctx.lineTo(x, y);
    }
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1.1;
    ctx.stroke();
  };

  drawCurve(hist.histR, 'rgba(200, 62, 43, 0.72)', 'rgba(200, 62, 43, 0.14)');
  drawCurve(hist.histG, 'rgba(130, 178, 146, 0.6)', 'rgba(130, 178, 146, 0.11)');
  drawCurve(hist.histB, 'rgba(126, 162, 198, 0.65)', 'rgba(126, 162, 198, 0.12)');
  drawCurve(hist.histL, 'rgba(242, 239, 233, 0.82)', 'rgba(242, 239, 233, 0.14)');
}

export function exportArchivalPng(
  img,
  grade,
  { archivalBorder = true, frameLabel = '01A', exifLine = 'SAFELIGHT · 35MM F/1.4 · CINESTILL 800T' } = {}
) {
  const work = document.createElement('canvas');
  renderDarkroomCanvas(work, img, grade, { bypass: false, maxWidth: 2048 });

  if (!archivalBorder) {
    return work.toDataURL('image/png');
  }

  const padX = Math.round(work.width * 0.055);
  const padTop = Math.round(work.width * 0.055);
  const padBot = Math.round(work.width * 0.115);

  const out = document.createElement('canvas');
  out.width = work.width + padX * 2;
  out.height = work.height + padTop + padBot;
  const ctx = out.getContext('2d');

  ctx.fillStyle = '#f4f1ea';
  ctx.fillRect(0, 0, out.width, out.height);

  ctx.strokeStyle = 'rgba(24, 22, 20, 0.14)';
  ctx.lineWidth = 2;
  ctx.strokeRect(padX - 1, padTop - 1, work.width + 2, work.height + 2);
  ctx.drawImage(work, padX, padTop);

  const fontSize = Math.max(14, Math.round(out.width * 0.013));
  ctx.font = `500 ${fontSize}px "Azeret Mono", monospace`;
  ctx.textBaseline = 'middle';
  const textY = padTop + work.height + Math.round(padBot * 0.52);

  ctx.fillStyle = '#c83e2b';
  ctx.beginPath();
  ctx.arc(padX + 6, textY, Math.max(4, Math.round(fontSize * 0.28)), 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#181614';
  ctx.fillText(`SAFELIGHT  ${frameLabel}`, padX + Math.round(fontSize * 1.15), textY);

  ctx.fillStyle = '#6b655c';
  ctx.textAlign = 'right';
  ctx.fillText(exifLine, out.width - padX, textY);

  return out.toDataURL('image/png');
}
