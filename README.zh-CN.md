<div align="center">

# Safelight 暗房

**电影胶片感 AI 视觉影像工作室与策展画廊**

零构建依赖 · 零后端中转 · 100% 浏览器本地 BYOK · 拒绝塑料感 AI 模板

[![在线体验](https://img.shields.io/badge/在线体验-sinfinal.github.io%2Fsafelight-C83E2B?style=for-the-badge)](https://sinfinal.github.io/safelight/)
[![MIT 协议](https://img.shields.io/badge/License-MIT-1E1C1A?style=for-the-badge)](./LICENSE)
[![零构建](https://img.shields.io/badge/架构-纯静态_原生_ESM-D9913B?style=for-the-badge)](#快速开始)
[![动效引擎](https://img.shields.io/badge/动效-GSAP_ScrollTrigger_%2B_Flip-2C2926?style=for-the-badge)](#动效与交互细节)

[English](./README.md) · **简体中文**

<br />

<a href="https://sinfinal.github.io/safelight/">
  <img src="assets/screenshots/hero-viewfinder.png" alt="Safelight 暗房 — 徕卡取景框首屏" width="100%" />
</a>

</div>

---

## 为什么做 Safelight 暗房？

市面上大多数 AI 生图界面千篇一律地堆砌紫蓝霓虹渐变与杂乱的卡片仪表盘。**Safelight 暗房**选择回归摄影与暗房本身：以徕卡测距取景器、35mm 电影胶片分镜、实时光学直方图与硫酸钡相纸为灵感，完全基于原生 HTML / CSS / ES Modules / HTML5 `<canvas>` 与本地自托管 GSAP 打造。

**无需 `npm install`、无需打包构建、无需后端代理服务器**，打开网页即可浏览策展母片、拖拉胶片调色、导出带徕卡参数边印的收藏级成片，或接入你自己的生图 API 直出电影静帧。

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/screenshots/cinema-film-reel.png" alt="GSAP ScrollTrigger 35mm 电影分镜胶卷" width="100%" />
      <p align="center"><sub><b>35mm 电影分镜胶卷</b> — 桌面端 <code>ScrollTrigger</code> 钉屏横移、滚轮速度惯性倾角与实时 FPS 读数。</sub></p>
    </td>
    <td width="50%" valign="top">
      <img src="assets/screenshots/darkroom-split-histogram.png" alt="实时暗房分屏对比与 RGB 光学直方图" width="100%" />
      <p align="center"><sub><b>实时暗房调色台</b> — 原片 / Ilford HP5 物理分屏对比帘、实时 64 档 RGB + 亮度直方图与硫酸钡边印导出。</sub></p>
    </td>
  </tr>
</table>

---

## 核心特性

### 1. 光学提示词编译器 & 本地 BYOK 多引擎生图
- **摄影参数驱动提示词**：自由组合画面描述、镜头焦段（`28mm / 35mm / 50mm / 85mm`）、光圈景深、画幅比例与 6 款经典胶片乳剂配方，自动编译为可直接出片的专业英文光学提示词。
- **自带密钥（BYOK）浏览器直连**：
  - **OpenAI Images**（`gpt-image-1` / `dall-e-3`）
  - **SiliconFlow 硅基流动**（`black-forest-labs/FLUX.1-schnell` / Kolors）
  - **Google Gemini Imagen 3**（`imagen-3.0-generate-002`）
  - **自定义 OpenAI 兼容网关**（Together AI、本地 ComfyUI / A1111 代理等）
- **免密钥即开即用**：不填 API Key 也能完整体验内置的 6 张定制电影母片、导入本地照片暗房精修与本地演练模式。
- **严格隐私优先**：API Key 仅存储在你当前浏览器的 `localStorage` 中，由浏览器直连目标接口，绝不经过任何中转服务器。

### 2. 实时 HTML5 `<canvas>` 胶片暗房放大机
- **六维实时光学调色**：曝光补偿、光影反差、钨丝色温、银盐黑白、有机胶片颗粒、镜头暗角，最高 60fps 实时渲染。
- **实时 64 档 RGB + 亮度直方图**：四分区曝光参考线，拖动任何滑块或分屏帘时实时重绘三通道与明度分布曲线。
- **两段式物理手势分屏对比帘**：拖动时严格 1:1 跟手零延迟，松手时承接指针速度平滑惯性停靠，边缘带有细腻橡皮筋回弹，且支持滑行中随时打断捕获、方向键微调与双击复位居中。
- **本地照片导入 & 硫酸钡相纸边印导出**：支持上传电脑里的任意照片进入暗房调色，一键导出最高 `2048px` 宽度的收藏级 PNG，可选附带暖象牙白硫酸钡相纸边框与徕卡风格 EXIF 参数边印。

### 3. 六款经典胶片与单色光学曲线
| 胶片配方 | 感光度 | 影调与颗粒特征 |
| :--- | :---: | :--- |
| **CineStill 800T** | ISO 800 | 暖琥珀高光 · 冷青暗部 · 钨丝灯轻微红晕光渗 |
| **Kodak Portra 400** | ISO 400 | 温润中性肤色 · 黄金时刻柔和过渡 · 细腻负片颗粒 |
| **Ilford HP5 Plus** | ISO 400 | 铂金亮部 · 丝绒深黑 · 高反差银盐黑白雕塑感 |
| **Kodak Vision3 500T** | ISO 500 | 好莱坞 35mm 电影宽容度 · 深沉桃木暗部 · 暖调光斑 |
| **Fujichrome Provia 100F** | ISO 100 | 极细颗粒反转正片 · 冷静精准色彩 · 器物与建筑微反差 |
| **Leica M Monochrom** | ISO 1600 | 无滤镜纯单色数字暗房 · 极致通透微反差 |

### 4. 动效与交互细节
- **GSAP ScrollTrigger 35mm 胶卷分镜**：桌面端进入胶卷展区自动钉屏（Pin）并随垂直滚动水平推进整卷底片，结合 `gsap.quickTo()` 根据滚动速度施加胶片惯性倾角，上下胶片齿孔采用 crisp 内联 SVG 绘制。
- **GSAP Flip 策展画廊编排**：筛选作品分类或在「策展墙视图 / 接触印相」之间切换时，卡片通过官方 `Flip` 插件平滑重排。
- **2.5× 光学放大镜与测距准星**：按住 `Alt` 键悬停在任意摄影母片上（或点击顶栏「放大镜」开关），即可像在看片台上一样 2.5 倍审视局部细节与暗房颗粒。
- **Web Audio 机械布帘快门声**：零音频文件依赖，纯代码合成双帘机械快门声效（默认静音，可在顶栏自由开启）。
- **无障碍动效降级**：所有 GSAP 动效均封装在 `gsap.matchMedia()` 中，完整响应系统 `prefers-reduced-motion` 设置。

---

## 快速开始

### 方式一：打开在线版本（零配置）
直接访问 **[https://sinfinal.github.io/safelight/](https://sinfinal.github.io/safelight/)**，打开浏览器即可使用。

### 方式二：10 秒本地运行
仅需 **Node.js 18+**（无需 `npm install`、无需任何打包工具）：

```bash
git clone https://github.com/Sinfinal/safelight.git
cd safelight
node server.mjs
```

启动后访问 `http://127.0.0.1:4173`（可通过 `PORT=8080 node server.mjs` 指定端口）。

---

## 快捷键与手势

| 操作 | 功能 |
| :--- | :--- |
| `G` | 平滑滚动直达暗房生图工作台 |
| 按住 `Alt` + 鼠标悬停图片 | 呼出 2.5× 实时光学放大镜 |
| `←` / `→`（聚焦分屏手柄时） | 精细微调原片 / 暗房成片分屏对比线 |
| 双击暗房画布 | 平滑复位分屏对比线至 50% |
| `Esc` | 关闭大图看片器或 API 配置弹窗 |

---

## 目录结构

```text
safelight/
├── index.html                   # 单页暗房工作台与 OpenGraph 社交预览元信息
├── server.mjs                   # 零依赖 Node.js 本地静态开发服务器
├── styles/
│   └── safelight.css            # 暗房排版体系、徕卡色彩变量、SVG 胶片齿孔与动效令牌
├── scripts/
│   ├── app.js                   # 主交互状态、两段式物理分屏帘与画廊逻辑
│   ├── api.js                   # 浏览器本地 BYOK 客户端（OpenAI / 硅基流动 / Gemini / 自定义）
│   ├── darkroom.js              # Canvas 实时胶片调色、64 档 RGB 直方图与硫酸钡边印导出
│   ├── motion.js                # GSAP ScrollTrigger 35mm 胶卷、Flip 画廊、放大镜与快门音效
│   └── plates.js                # 6 张定制电影母片与 6 款胶片乳剂配方库
├── plates/                      # 6 张高分辨率定制电影摄影母片
├── vendor/gsap/                 # 本地自托管 GSAP 核心、ScrollTrigger 与 Flip 脚本
└── assets/screenshots/          # 1440×900 实拍界面展示截图
```

---

## 开源协议与第三方声明

- **Safelight 项目源码**采用 [MIT License](./LICENSE) 开源。
- `vendor/gsap/` 目录下的第三方 GSAP 库文件（`gsap.min.js`、`ScrollTrigger.min.js`、`Flip.min.js`）遵循 [GSAP / Webflow 官方许可协议](https://gsap.com/licensing/)。

---

<div align="center">
  <sub>克制、光学、留白 · <a href="https://sinfinal.github.io/safelight/">在线暗房</a> · <a href="./CONTRIBUTING.md">参与贡献</a></sub>
</div>
