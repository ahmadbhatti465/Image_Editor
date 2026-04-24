<div align="center">

# 🎨 Image Editor

**A lightweight, browser-based image editing tool — no installs, no dependencies, no server required.**

[![Status](https://img.shields.io/badge/Status-Active-brightgreen.svg)](.)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-JS-f7df1e.svg?logo=javascript)](.)
[![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas-E34F26.svg?logo=html5)](.)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

</div>

---

## 📖 Overview

**Image Editor** is a fully client-side image editing application built with plain HTML, CSS, and JavaScript — no frameworks, no build tools, no backend. It uses the HTML5 `<canvas>` API and CSS filter functions to apply real-time image adjustments directly in the browser.

The interface is dark-themed, responsive, and designed around a two-column layout: image preview on the left, filter controls on the right.

---

## ✨ Features

| Feature | Description |
|---|---|
| 📁 **Image Upload** | Load any image from your local device |
| ☀️ **Brightness & Contrast** | Adjust luminance and tonal range |
| 📸 **Exposure** | Control overall lightness of the image |
| 🌈 **Saturation & Hue Rotation** | Shift colour intensity and hue angle |
| 💧 **Blur** | Apply Gaussian blur in real time |
| 🌑 **Grayscale & Sepia** | Classic monochrome and warm-tone effects |
| 👁️ **Opacity** | Control overall image transparency |
| 💾 **Download** | Export the edited result as a PNG with one click |
| 🔄 **Reset** | Restore all sliders and the original image instantly |

---

## 🛠️ Technologies

| Technology | Role |
|---|---|
| HTML5 + `<canvas>` | Document structure and pixel-level image rendering |
| CSS3 + Custom Properties | Layout, dark theme, and design token system |
| JavaScript (ES6+) | Filter state management, dynamic UI generation, canvas operations |
| Remix Icons | Scalable vector icon set |

> No npm, no bundler, no runtime dependencies. Everything runs natively in a modern browser.

---

## 🚀 Getting Started

### Prerequisites

A modern web browser is all that is required:

- Google Chrome (recommended)
- Mozilla Firefox
- Microsoft Edge
- Apple Safari

### Running Locally

1. **Clone the repository**

   ```bash
   git clone https://github.com/your-username/image-editor.git
   cd image-editor
   ```

2. **Open `index.html` in your browser**

   ```bash
   # macOS
   open index.html

   # Linux
   xdg-open index.html

   # Windows
   start index.html
   ```

   Alternatively, if you use VS Code, install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension and click **Go Live** for hot-reloading during development.

No build step, package installation, or server configuration is needed.

---

## 📁 Project Structure

```
image-editor/
├── index.html    # Application shell — structure and UI markup
├── script.js     # Core logic — filters, canvas rendering, event handling
├── style.css     # Layout and component styles
├── theme.css     # CSS custom properties — colour palette and spacing tokens
└── README.md     # Project documentation
```

---

## 🧠 Technical Overview

### Filter State Management

All editable properties are stored in a single `filters` object, where each key maps to its current value, unit, and min/max bounds:

```js
const filters = {
  brightness: { value: 100, unit: "%",  min: 0,  max: 200 },
  blur:        { value: 0,   unit: "px", min: 0,  max: 20  },
  // ...
};
```

This centralised state makes it straightforward to read, reset, or extend any filter property.

### Dynamic UI Generation

Rather than hard-coding slider elements in HTML, `createFilterElement()` iterates over the `filters` object at runtime to programmatically generate `<input type="range">` controls. This keeps `index.html` clean and ensures the UI stays in sync with the filter configuration automatically.

### Canvas Rendering Pipeline

```
User moves slider
       │
       ▼
filters[key].value updated
       │
       ▼
applyFilters() builds CSS filter string
e.g. "brightness(120%) blur(2px) saturate(110%)"
       │
       ▼
canvasCtx.filter = filterString
       │
       ▼
canvasCtx.drawImage() redraws image onto canvas
       │
       ▼
All effects applied simultaneously in a single render pass
```

Setting `canvasCtx.filter` before `drawImage()` ensures all active filters are composited in one pass rather than sequentially, avoiding quality degradation from multiple re-renders.

### Export

The download handler calls `canvas.toDataURL("image/png")`, injects the result as the `href` of a temporary `<a>` element, and programmatically triggers a click — producing a clean `edited-image.png` download without any server round-trip.

---

## 🤝 Contributing

Contributions, bug reports, and feature requests are welcome.

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "feat: describe your change"`
4. Push to your fork: `git push origin feature/your-feature-name`
5. Open a Pull Request against `main`

Please open an [issue](../../issues) first if you plan a significant change, so it can be discussed before implementation.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

<div align="center">
  <sub>Built with vanilla web technologies — HTML, CSS, and JavaScript.</sub>
</div>