<div align="center">

# Safelight 暗房

**Analog Darkroom & Film-Inspired AI Photography Studio**

Zero build step · Browser-local BYOK · Real-time Canvas grading · GSAP 35mm reel

[![Live Studio](https://img.shields.io/badge/Live_Studio-sinfinal.github.io%2Fsafelight-C83E2B?style=for-the-badge)](https://sinfinal.github.io/safelight/)
[![License: MIT](https://img.shields.io/badge/License-MIT-1E1C1A?style=for-the-badge)](./LICENSE)
[![Zero Build](https://img.shields.io/badge/Zero_Build-Vanilla_ESM-D9913B?style=for-the-badge)](#quick-start)

**English** · [简体中文](./README.zh-CN.md)

<br />

<a href="https://sinfinal.github.io/safelight/?lang=en">
  <img src="assets/screenshots/hero-en.png" alt="Safelight Darkroom opening viewport" width="100%" />
</a>

</div>

---

## Overview

**Safelight** is a static, browser-local AI photography studio and darkroom built with vanilla HTML, CSS, ES Modules, HTML5 `<canvas>`, and self-hosted GSAP.

Compose prompts using real focal lengths, apertures, and film stocks; connect your own image model key directly from the browser; or drop in local photos to grade exposure, tungsten warmth, silver-gelatin contrast, grain, and vignette in real time with a live RGB/luminance histogram.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/screenshots/cinema-film-reel.png" alt="35mm film storyboard reel" width="100%" />
      <p align="center"><sub><b>35mm Storyboard Reel</b> — Pinned <code>ScrollTrigger</code> horizontal strip with scroll-velocity skew.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="assets/screenshots/darkroom-split-histogram.png" alt="Real-time Canvas darkroom split curtain and RGB histogram" width="100%" />
      <p align="center"><sub><b>Canvas Darkroom</b> — Draggable RAW / Graded split curtain, 64-bin RGB + luminance histogram, and bordered PNG export.</sub></p>
    </td>
  </tr>
</table>

---

## Features

- **Optical Prompt Builder & Local BYOK**: Assemble prompts by focal length (`28mm`–`85mm`), aperture (`f/1.2`–`f/5.6`), aspect ratio, and 6 film emulsions. Connects directly from your browser (`localStorage` only, no proxy server) to **OpenAI** (`gpt-image-1`, `dall-e-3`), **SiliconFlow** (`FLUX.1-schnell`, Kolors), **Google Gemini Imagen 3**, or any custom **OpenAI-compatible / local ComfyUI** endpoint. Works without a key using 6 built-in plates or local photo uploads.
- **Real-Time HTML5 `<canvas>` Darkroom**: Six live pixel-level controls (Exposure, Contrast, Tungsten Warmth, Monochrome, Grain, Vignette), a 64-bin RGB + luminance histogram, a velocity-aware Before/After split curtain, and high-res PNG export (up to `2048px` wide) with optional warm paper border and EXIF margin print.
- **6 Film Emulsion Presets**: `CineStill 800T`, `Kodak Portra 400`, `Ilford HP5 Plus`, `Kodak Vision3 500T`, `Fujichrome Provia 100F`, and `Leica M Monochrom`.
- **GSAP Choreography & Optical Tools**: Self-hosted `GSAP`, `ScrollTrigger`, and `Flip` inside `gsap.matchMedia()` (full `prefers-reduced-motion` support) — pinned 35mm horizontal film reel, FLIP gallery filtering & contact-sheet toggle, hold-`Alt` 2.5× magnifying loupe, rangefinder reticle, and opt-in Web Audio cloth-shutter click.
- **Instant Bilingual UI (`EN / 中文`)**: Automatically matches your browser language, with a one-click toggle in the top bar and direct links via `?lang=en` or `?lang=zh`.

---

## Quick Start

Try it directly at **[https://sinfinal.github.io/safelight/](https://sinfinal.github.io/safelight/)**, or run locally with Node.js 18+ (no `npm install` required):

```bash
git clone https://github.com/Sinfinal/safelight.git
cd safelight
node server.mjs
```

Open `http://127.0.0.1:4173` (custom port: `PORT=8080 node server.mjs`).

---

## Shortcuts

| Input | Action |
| :--- | :--- |
| `G` | Scroll to the Darkroom Studio |
| Hold `Alt` + Hover | 2.5× magnifying loupe over any plate |
| `←` / `→` (on split handle) | Nudge Before / After split curtain |
| Double-click canvas | Re-center split curtain to 50% |
| `Esc` | Close lightbox or API modal |

---

## Structure

```text
safelight/
├── index.html           # Single-page darkroom app & OpenGraph metadata
├── server.mjs           # Zero-dependency Node.js local static server
├── styles/safelight.css # Darkroom palette, typography, sprocket SVG & motion tokens
├── scripts/
│   ├── app.js           # State, split-curtain physics, exhibition & darkroom UI
│   ├── i18n.js          # Auto-detect EN/ZH dictionary & instant language switch
│   ├── api.js           # Direct BYOK clients (OpenAI, SiliconFlow, Gemini, Custom)
│   ├── darkroom.js      # Pixel-level Canvas grading, 64-bin histogram & PNG export
│   ├── motion.js        # GSAP ScrollTrigger reel, Flip gallery, loupe & Web Audio shutter
│   └── plates.js        # 6 curated cinema plates & 6 film emulsion profiles
├── plates/              # High-resolution built-in plates
└── vendor/gsap/         # Self-hosted GSAP core, ScrollTrigger, and Flip
```

---

## License

- Safelight source code: [MIT License](./LICENSE).
- Bundled vendor files under `vendor/gsap/`: governed by the standard [GSAP / Webflow license](https://gsap.com/licensing/).
