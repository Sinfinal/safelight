<div align="center">

# Safelight 暗房

**Analog Darkroom Cinema AI Photography Studio & Generative Gallery**

Zero build step · Zero backend proxy · 100% browser-local BYOK · Anti-AI-slop Leica craft

[![Live Demo](https://img.shields.io/badge/Live_Demo-sinfinal.github.io%2Fsafelight-C83E2B?style=for-the-badge)](https://sinfinal.github.io/safelight/)
[![License: MIT](https://img.shields.io/badge/License-MIT-1E1C1A?style=for-the-badge)](./LICENSE)
[![Zero Build](https://img.shields.io/badge/Build-Zero_Dependency_ESM-D9913B?style=for-the-badge)](#quick-start)
[![Motion](https://img.shields.io/badge/Motion-GSAP_ScrollTrigger_%2B_Flip-2C2926?style=for-the-badge)](#motion--tactile-craft)

**English** · [简体中文](./README.zh-CN.md)

<br />

<a href="https://sinfinal.github.io/safelight/">
  <img src="assets/screenshots/hero-viewfinder.png" alt="Safelight Darkroom — Full-bleed Leica viewfinder opening viewport" width="100%" />
</a>

</div>

---

## Why Safelight?

Most AI image UIs look like generic dark-mode dashboards drowned in purple-cyan neon gradients. **Safelight 暗房** takes the opposite direction: an analog darkroom and Leica rangefinder workbench built with pure HTML, CSS, ES Modules, HTML5 `<canvas>`, and self-hosted GSAP.

Every interaction is grounded in real photographic craft — focal lengths, aperture falloff, classic film emulsion curves, live RGB/luminance metering, and archival baryta prints — with **zero build tools, zero tracking, and zero server relaying your API keys**.

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/screenshots/cinema-film-reel.png" alt="Pinned GSAP ScrollTrigger 35mm cinema film reel" width="100%" />
      <p align="center"><sub><b>35mm Cinema Storyboard Reel</b> — Pinned <code>ScrollTrigger</code> horizontal strip with scroll-velocity skew and live FPS telemetry.</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="assets/screenshots/darkroom-split-histogram.png" alt="Real-time Canvas darkroom split curtain and 64-bin RGB histogram" width="100%" />
      <p align="center"><sub><b>Live Canvas Darkroom</b> — Two-phase physical split curtain (RAW vs. Ilford HP5), live 64-bin RGB + Luminance histogram, and archival PNG export.</sub></p>
    </td>
  </tr>
</table>

---

## Key Features

### 1. Optical Prompt Compiler & 100% Browser-Local BYOK Generation
- **Camera-first prompt assembly**: Combine your scene description with optical focal lengths, aperture stops, aspect ratios, and 6 authentic film stock cues into a structured exhibition-grade prompt.
- **Bring Your Own Key (BYOK) — Direct Browser Fetch**:
  - **OpenAI Images** (`gpt-image-1`, `dall-e-3`)
  - **SiliconFlow** (`black-forest-labs/FLUX.1-schnell`, Kolors)
  - **Google Gemini Imagen 3** (`imagen-3.0-generate-002`)
  - **Custom OpenAI-compatible Endpoint** (Together AI, local ComfyUI / A1111 API gateways)
- **Zero-key Rehearsal Mode**: Works out of the box with 6 curated cinema plates and local photo uploads even before configuring an API key.
- **Strict Privacy**: API keys live exclusively in your browser's `localStorage` and are sent directly from your browser to your chosen provider.

### 2. Real-Time HTML5 `<canvas>` Analog Darkroom
- **6 Live Optical Controls**: Exposure, Contrast, Tungsten Warmth, Silver-Gelatin Monochrome, Organic Film Grain, and Lens Vignette — rendered in real time at up to 60fps.
- **Live 64-Bin RGB + Luminance Histogram**: Leica/Lightroom-style four-zone tonal meter updated dynamically on every slider adjustment or curtain sweep.
- **Two-Phase Physical Split Curtain**: Drag the RAW vs. Graded split divider with strict 1:1 pointer tracking, velocity-seeded release deceleration, subtle edge rubber-banding, interruptible mid-flight catch, arrow-key nudging, and double-click snap-to-center.
- **Local Photo Upload & Archival Baryta PNG Export**: Import any photo from your computer into the darkroom and export up to `2048px` wide PNGs with optional warm-ivory baryta paper borders and Leica-style EXIF margin engraving.

### 3. Six Classic Film Emulsion Profiles
| Film Stock | ISO | Character |
| :--- | :---: | :--- |
| **CineStill 800T** | 800 | Warm amber tungsten highlights, subtle red halation, cool charcoal shadows |
| **Kodak Portra 400** | 400 | Natural skin tones, golden-hour highlight roll-off, refined analog grain |
| **Ilford HP5 Plus** | 400 | Fine-art silver-gelatin B&W, luminous platinum highlights, velvety blacks |
| **Kodak Vision3 500T** | 500 | 35mm anamorphic cinema latitude, mahogany shadows, warm tungsten pools |
| **Fujichrome Provia 100F** | 100 | Ultra-fine grain slide film, restrained architectural micro-contrast |
| **Leica M Monochrom** | 1600 | Pure monochrome clarity, razor-thin focus micro-contrast |

### 4. Motion & Tactile Craft
- **Pinned 35mm Cinema Film Reel**: Desktop `GSAP ScrollTrigger` horizontal storyboard scrub with `gsap.quickTo()` velocity-driven inertia skew and SVG-authored sprocket perforations.
- **GSAP Flip Exhibition Choreography**: Smoothly switch gallery filters and toggle between Exhibition Wall and Contact Sheet layouts with FLIP reflow transitions.
- **2.5× Optical Magnifying Loupe**: Hold `Alt` while hovering any photograph (or toggle the toolbar loupe) for a real-time high-magnification reticle inspection.
- **Opt-In Leica Cloth-Shutter Audio**: Pure Web Audio API dual-curtain mechanical shutter synthesis (muted by default; zero audio asset downloads).
- **Accessible by Design**: Wrapped in `gsap.matchMedia()` with full `prefers-reduced-motion` degradation (disables pinning/parallax and keeps clean opacity transitions).

---

## Quick Start

### Option 1 — Try It Instantly Online
Open **[https://sinfinal.github.io/safelight/](https://sinfinal.github.io/safelight/)** directly in any modern browser. No login, no install.

### Option 2 — Run Locally in 10 Seconds
Requires **Node.js 18+** (or any static file server — zero `npm install` needed):

```bash
git clone https://github.com/Sinfinal/safelight.git
cd safelight
node server.mjs
```

Then open `http://127.0.0.1:4173`. You can also set a custom port via `PORT=8080 node server.mjs`.

---

## Keyboard Shortcuts & Controls

| Input | Action |
| :--- | :--- |
| `G` | Smooth-scroll directly to the Darkroom Studio |
| Hold `Alt` + Hover | Activate live 2.5× optical magnifying loupe over any plate |
| `←` / `→` (on split handle) | Precision-nudge the Before / After split curtain |
| Double-click canvas | Smoothly re-center the split curtain to 50% |
| `Esc` | Close the Loupe Lightbox or API Configuration dialog |

---

## Project Structure

```text
safelight/
├── index.html                   # Semantic single-page darkroom studio & OpenGraph tags
├── server.mjs                   # Zero-dependency Node.js local static server
├── styles/
│   └── safelight.css            # Darkroom typography, Leica palette, sprocket SVG & motion tokens
├── scripts/
│   ├── app.js                   # State, split-curtain physics, exhibition & darkroom wiring
│   ├── api.js                   # Browser-local BYOK clients (OpenAI, SiliconFlow, Gemini, Custom)
│   ├── darkroom.js              # Real-time Canvas grading, 64-bin RGB histogram & Baryta PNG export
│   ├── motion.js                # GSAP ScrollTrigger 35mm reel, Flip gallery, loupe & Web Audio shutter
│   └── plates.js                # 6 curated cinema plates & 6 classic film emulsion profiles
├── plates/                      # 6 bespoke high-resolution cinema plates
├── vendor/gsap/                 # Self-hosted GSAP core, ScrollTrigger, and Flip bundles
└── assets/screenshots/          # Live 1440×900 showcase screenshots & social preview
```

---

## License & Third-Party Notice

- **Safelight source code** is released under the [MIT License](./LICENSE).
- **Bundled GSAP files** in `vendor/gsap/` (`gsap.min.js`, `ScrollTrigger.min.js`, `Flip.min.js`) are governed by the standard [GSAP / Webflow license](https://gsap.com/licensing/).

---

<div align="center">
  <sub>Crafted with restraint · <a href="https://sinfinal.github.io/safelight/">Live Studio</a> · <a href="./CONTRIBUTING.md">Contributing</a></sub>
</div>
