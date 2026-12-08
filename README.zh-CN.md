<div align="center">

# Safelight 暗房

**胶片感 AI 摄影与在线 Canvas 暗房工作室**

零构建依赖 · 浏览器本地 BYOK · 自托管 GSAP

[![在线体验](https://img.shields.io/badge/在线体验-sinfinal.github.io%2Fsafelight-C83E2B?style=for-the-badge)](https://sinfinal.github.io/safelight/)
[![MIT 协议](https://img.shields.io/badge/License-MIT-1E1C1A?style=for-the-badge)](./LICENSE)
[![零构建](https://img.shields.io/badge/架构-原生_ESM_%2B_Canvas-D9913B?style=for-the-badge)](#快速开始)

[English](./README.md) · **简体中文**

<br />

<a href="https://sinfinal.github.io/safelight/">
  <img src="assets/screenshots/hero-viewfinder.png" alt="Safelight 暗房 — 徕卡取景框首屏" width="100%" />
</a>

</div>

---

## 简介

**Safelight 暗房**是一个使用原生 HTML、CSS、ES Modules、HTML5 `<canvas>` 和自托管 GSAP（`ScrollTrigger` + `Flip`）实现的单页摄影工作台。

它将镜头与胶片参数驱动的提示词编译器，和实时像素级 `<canvas>` 暗房结合在一起——支持实时 64 档 RGB / 亮度直方图、物理惯性分屏对比帘、本地照片导入与相纸白边 PNG 导出。无需构建工具，无需后端服务，打开网页即可使用。

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/screenshots/cinema-film-reel.png" alt="GSAP ScrollTrigger 35mm 电影分镜胶卷" width="100%" />
      <p align="center"><sub><b>35mm 分镜胶卷</b> — 桌面端 <code>ScrollTrigger</code> 钉屏横移与滚动惯性倾角。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="assets/screenshots/darkroom-split-histogram.png" alt="实时暗房分屏对比与 RGB 光学直方图" width="100%" />
      <p align="center"><sub><b>Canvas 暗房工作台</b> — 原片 / Ilford HP5 分屏对比、实时 RGB 直方图与白边 PNG 导出。</sub></p>
    </td>
  </tr>
</table>

---

## 主要功能

### 光学提示词编译 & 本地 BYOK 生图
- **摄影参数驱动**：将画面描述与焦段（`28mm / 35mm / 50mm / 85mm`）、光圈（`f/1.2`–`f/5.6`）、画幅比例及 6 款胶片配方自动组合为英文摄影提示词。
- **多接口直连**：内置 **OpenAI Images**（`gpt-image-1` / `dall-e-3`）、**硅基流动**（`FLUX.1-schnell` / Kolors）、**Google Gemini Imagen 3** 以及自定义 OpenAI 兼容接口（如本地 ComfyUI / A1111 网关）。
- **密钥仅存本地**：API Key 保存在当前浏览器 `localStorage` 中，由浏览器直连目标接口。
- **开箱即用**：不配置 API Key 也可浏览内置 6 张母片、测试胶片曲线，或导入本地照片调色导出。

### 实时 `<canvas>` 暗房
- **六维实时调色**：曝光补偿、光影反差、钨丝色温、银盐黑白、胶片颗粒、镜头暗角，全部在像素缓冲区实时计算。
- **64 档 RGB / 亮度直方图**：随滑块与分屏拉帘实时重绘三通道与明度曲线。
- **物理分屏对比帘**：拖动时 1:1 跟手、松手带速度惯性与边缘回弹，支持 `←`/`→` 方向键微调及双击复位居中。
- **本地导入与相纸边印导出**：支持导入任意本地图片，导出最高 `2048px` PNG，可选暖白相纸边框与 EXIF 参数边印。

### 六款经典胶片配方
| 胶片配方 | 感光度 | 影调特征 |
| :--- | :---: | :--- |
| **CineStill 800T** | ISO 800 | 暖琥珀高光 · 冷青暗部 |
| **Kodak Portra 400** | ISO 400 | 温润中性肤色 · 黄金时刻柔和过渡 |
| **Ilford HP5 Plus** | ISO 400 | 高反差银盐黑白 · 丝绒深黑 |
| **Kodak Vision3 500T** | ISO 500 | 35mm 电影宽容度 · 桃木暖调暗部 |
| **Fujichrome Provia 100F** | ISO 100 | 极细颗粒反转正片 · 冷静微反差 |
| **Leica M Monochrom** | ISO 1600 | 纯单色通透微反差 |

### 交互细节
- **35mm 钉屏胶卷**：桌面端 `ScrollTrigger` 水平推进底片、滚轮惯性倾角与内联 SVG 胶片齿孔。
- **GSAP Flip 画廊**：分类筛选与「策展画廊 / 接触印相」布局切换平滑过渡。
- **2.5× 光学放大镜**：按住 `Alt` 悬停任意母片（或点顶栏按钮）局部放大查看颗粒细节。
- **Web Audio 机械快门音**：零音频文件依赖，纯代码合成双帘快门声（默认静音）。
- **中英双语切换（`中文 / EN`）**：自动适配浏览器语言，支持顶栏一键切换及 `?lang=en` / `?lang=zh` 直链。
- **减弱动态效果适配**：全部动效位于 `gsap.matchMedia()` 内，遵循系统 `prefers-reduced-motion` 设置。

---

## 快速开始

### 在线体验
直接打开 **[https://sinfinal.github.io/safelight/](https://sinfinal.github.io/safelight/)**。

### 本地运行（需 Node.js 18+，无需 `npm install`）
```bash
git clone https://github.com/Sinfinal/safelight.git
cd safelight
node server.mjs
```
访问 `http://127.0.0.1:4173`（支持通过 `PORT=8080 node server.mjs` 自定义端口）。

---

## 快捷键

| 操作 | 功能 |
| :--- | :--- |
| `G` | 跳转至暗房工作台 |
| 按住 `Alt` + 悬停图片 | 2.5× 光学放大镜 |
| `←` / `→`（聚焦分屏手柄） | 微调分屏对比线 |
| 双击暗房画布 | 分屏线复位至 50% |
| `Esc` | 关闭看图器或 API 设置弹窗 |

---

## 目录结构

```text
safelight/
├── index.html                   # 单页工作台与 OpenGraph 信息
├── server.mjs                   # 零依赖 Node.js 静态服务
├── styles/safelight.css         # 排版、色彩变量、SVG 胶片齿孔与动效样式
├── scripts/
│   ├── app.js                   # 主交互状态、分屏手势物理与画廊逻辑
│   ├── api.js                   # 本地 BYOK 生图客户端（OpenAI / 硅基流动 / Gemini / 自定义）
│   ├── darkroom.js              # Canvas 调色、64 档 RGB 直方图与相纸白边 PNG 导出
│   ├── motion.js                # GSAP ScrollTrigger 35mm 胶卷、Flip 画廊、放大镜与快门音
│   └── plates.js                # 内置母片与 6 款胶片配方
├── plates/                      # 6 张高分辨率电影母片
├── vendor/gsap/                 # 自托管 GSAP、ScrollTrigger 与 Flip
└── assets/screenshots/          # 界面截图
```

---

## 开源协议

- **Safelight 源码**：[MIT License](./LICENSE)。
- **内置 GSAP 脚本**（`vendor/gsap/`）：遵循 [GSAP / Webflow 官方许可](https://gsap.com/licensing/)。
