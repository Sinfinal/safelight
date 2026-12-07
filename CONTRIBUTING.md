# Contributing to Safelight 暗房

Thank you for your interest in improving **Safelight 暗房**! This project is intentionally **zero-build, pure vanilla HTML/CSS/ES Modules**, designed around Leica/darkroom craft rather than generic dashboard templates.

## Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/Sinfinal/safelight.git
   cd safelight
   ```
2. Start the zero-dependency local server (requires Node.js 18+):
   ```bash
   node server.mjs
   ```
3. Open `http://127.0.0.1:4173` in your browser. No bundler or `npm install` step is needed.

## Design & Motion Guidelines

- **Keep it zero-build & static-root safe**: Use relative paths (`./plates/...`, `./styles/...`, `./scripts/...`, `./vendor/gsap/...`) so the site runs identically on `node server.mjs` and GitHub Pages.
- **Preserve the darkroom aesthetic**: Avoid neon cyan/purple gradients, decorative glowing cards, or cluttered dashboard chrome. Let photography and optical controls breathe.
- **Respect motion preferences**: Any new GSAP or CSS animation must remain inside `gsap.matchMedia()` or `@media (prefers-reduced-motion: reduce)` and animate composite-only properties (`transform`, `opacity`, `clip-path`).
- **Privacy first**: Never introduce telemetry, tracking scripts, or proxy backends for user API keys.

## Good First Contributions

- Additional authentic film stock curves & optical prompt presets in `scripts/plates.js`
- New BYOK OpenAI-compatible or local ComfyUI / A1111 endpoint presets in `scripts/api.js`
- Full i18n toggle (English / 简体中文 UI copy)
- Accessibility, keyboard navigation, and mobile gesture polish

## Pull Requests

1. Fork the repository and create a focused branch (`feat/...` or `fix/...`).
2. Test both desktop (`1440×900`) and mobile (`390×844`) viewports with zero console errors.
3. Open a pull request describing the visual or functional change (include a screenshot for UI edits).
