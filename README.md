# is-TensorFlow

Web navigation demo using hand gestures, with no keyboard or mouse.

It uses the device camera to detect the hand position in real time with
**TensorFlow.js + MediaPipe Hands** and translates the gestures into native
browser actions.

---

## Project status

The **demo base** (this landing page) is already built: slider, category carousel,
blog, newsletter and a visual interaction-feedback system (see _Demo_ below).
**Hand-gesture** control is the goal of the project and will be implemented on top
of this base.

## Planned gestures

| Gesture | Action | Description |
|---|---|---|
| ✋ Open palm + vertical movement | Scroll | Moving the hand up/down scrolls the page |
| 👆 Extended index finger + quick drop | Click | Point at a button or link and lower the finger to activate it |
| 🤏 Pinch (index + thumb) | Zoom | Spreading or closing the fingers zooms the content in or out |

---

## Demo

To get a visual reference of each interaction, **every click on a button or link
shows a toast** indicating the triggered element. This serves as a base to later
validate that gestures fire the correct actions.

---

## Stack

- **Vite 8** — development environment and build
- **Tailwind CSS v4** — styles via `@apply` in `src/style.css`
- **jQuery 3.7 + Slick Carousel** — hero slider and category carousel (with drag and arrows)
- **TensorFlow.js 4.22** — in-browser inference _(gestures, coming soon)_
- **MediaPipe Hands 0.4** — 21-keypoint-per-hand detection model _(gestures, coming soon)_
- **`@tensorflow-models/hand-pose-detection` 2.0** — high-level API over the model _(gestures, coming soon)_

---

## Structure

```
is-TensorFlow/
├── index.html          # Demo page with all sections
├── src/
│   ├── main.js         # Slick (slider + carousel) + newsletter + demo feedback
│   └── style.css       # Tailwind v4 with @theme and @apply
├── vite.config.js
└── package.json
```

---

## Run locally

```bash
npm install
npm run dev
```

Requires a **camera** and a browser with WebGL support (Chrome or Edge recommended).

---

## How detection works

```
Camera → <video> → MediaPipe Hands → 21 3D keypoints per hand
                                            ↓
                              Gesture logic (src/gestures.js)
                                            ↓
                     scroll / synthetic click / CSS zoom
```

MediaPipe returns the normalized `[0,1]` coordinates of 21 landmarks per hand.
Gestures are computed by measuring distances and velocities between key points
(index fingertip, thumb, wrist).

---

## Browser requirements

| Feature | Minimum support |
|---|---|
| `getUserMedia` | Chrome 53+, Firefox 36+, Safari 11+ |
| WebGL 2 | Chrome 56+, Firefox 51+, Safari 15+ |
| WebAssembly | Chrome 57+, Firefox 52+, Safari 11+ |
