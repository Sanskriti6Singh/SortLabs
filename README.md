# SortLab — Algorithm Visualizer

An interactive sorting algorithm visualizer built with **React, TypeScript, and Vite**. Designed with clean, beginner-friendly code so you can both **watch** how sorting works and **read** how the app itself is built.

<!-- Demo GIF placeholder — replace demo.gif with your own screen recording! -->
![SortLab Demo](./docs/demo.gif)
> _Tip: Record a short clip of SortLab (or Race Mode!) as a GIF, save it to `docs/demo.gif`, and it will appear right here on GitHub._

---

## Features

- **5 Classic Sorting Algorithms:** Bubble, Selection, Insertion, Merge, and Quick Sort
- **Animated Bar Visualization:** Smooth transitions with clear colors for **Unsorted**, **Comparing**, **Swapping / Write**, and **Sorted** (plus a legend)
- **Interactive Controls:** Play, Pause/Replay, Step Forward, Step Back, Reset, clickable Progress scrubber, Speed slider, Array Size slider (`6`–`60`), and **New array** button
- **Live Code Highlighting:** Side panel with **Java** and **Python** tabs that highlight the exact logical line currently running
- **Complexity & Explanations:** Short plain-English description, stability badge, and Best / Average / Worst / Space complexity for every algorithm
- **Live Counters:** Real-time counts for comparisons and array writes/swaps
- **Race Mode:** Pit any two algorithms against each other on the **exact same starting array**, driven in lockstep with a **Winner / Tie** badge
- **Keyboard Shortcuts:** `Space` to play/pause, `←` / `→` to step backward/forward
- **Responsive & Accessible:** Dark grid theme, clear `:focus-visible` outlines, mobile-friendly stacking layout, and full `prefers-reduced-motion` support

---

## Architecture (Simple & Readable)

SortLab follows a simple three-part pattern — no backend required:

1. **Pure Step Generators (`src/algorithms/`):** Each algorithm takes `number[]`, copies it so it never mutates input, and returns a list of `SortStep` snapshots (`array`, `comparing`, `swapping`, `sorted`, `codeLine`, `comparisons`, `writes`).
2. **Playback Engine (`src/hooks/usePlayback.ts`):** Manages `stepIndex`, `isPlaying`, `speed`, and timer scheduling. It knows nothing about sorting — it just moves through any step array.
3. **Stateless UI (`src/components/`):** Draws only the active step (`steps[stepIndex]`), making step-back, reset, progress scrubbing, and Race Mode straightforward.

```text
src/
├── types.ts                  # Shared TypeScript interfaces
├── algorithms/
│   ├── index.ts              # Registry: explanations, complexity, Java & Python code
│   ├── bubbleSort.ts
│   ├── selectionSort.ts
│   ├── insertionSort.ts
│   ├── mergeSort.ts
│   └── quickSort.ts
├── hooks/
│   └── usePlayback.ts        # Timer loop & playback actions
├── components/
│   ├── Header.tsx            # Brand, algorithm switcher & Race Mode toggle
│   ├── BarChart.tsx          # Animated bars, counters, legend
│   ├── Controls.tsx          # Playback buttons, sliders & shortcuts hint
│   ├── CodePanel.tsx         # Java/Python tabs, highlighted code & complexity
│   └── RaceView.tsx          # Side-by-side comparison mode
├── utils/
│   └── array.ts              # Random array generator
├── App.tsx                   # Connects state, playback & keyboard shortcuts
└── index.css                 # Dark grid theme, responsive & motion styles
```

---

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `Space` | Play / Pause (or Replay when finished) |
| `→` (Right Arrow) | Step forward |
| `←` (Left Arrow) | Step back |

---

## Local Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Sanskriti6Singh/SortLabs.git
   cd SortLabs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the dev server**
   ```bash
   npm run dev
   ```
   Open the local URL printed in your terminal (usually `http://localhost:5173`).

4. **Build for production**
   ```bash
   npm run build
   npm run preview
   ```

---

## Deploy on Vercel

1. Push your latest code to GitHub.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New → Project** and import your **`SortLabs`** repository.
4. Vercel automatically detects **Vite**. Confirm the default settings:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
5. Click **Deploy**. In under a minute you'll have a live public URL that automatically redeploys whenever you push to `main`!

---

## Tech Stack

- [React 18](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- Plain CSS with custom properties (no UI framework required)
