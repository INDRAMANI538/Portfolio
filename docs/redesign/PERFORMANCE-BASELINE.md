# Project Aura · Performance baseline

Measured December 1, 2026 on local main at 481feb3. Node 24.22.1, npm 11.19.1, Linux, headless Chrome 156.0.8078.79. Screenshots show the initial viewport of the production build.

[Desktop, 1440 × 900](evidence/desktop.png) · [Mobile, 390 × 844](evidence/mobile.png)

## Reproduction and command results

| Operation | Observed result |
|---|---|
| npm ci --no-audit --no-fund | Locked install succeeded, 281 packages. Initial sandbox attempt encountered registry DNS restriction. npm warned about esbuild install-script policy. |
| npm run build | Exit 0, 1.50 s, 1500 modules transformed. Browserslist data warning. |
| npm run lint | Exit 0, zero diagnostics. |
| node_modules/.bin/tsc -p tsconfig.app.json and -p tsconfig.node.json | Both exited 0. Run both directly because build runs Vite alone. |
| Automated suite | No test script, test files or runner configured. |
| npm run dev -- --host 127.0.0.1 --port 5173 --strictPort | Started and rendered at 1280 × 800. One development React unknown-DOM-prop console warning per run. The captured message did not resolve the substituted prop name. |
| npm run preview -- --host 127.0.0.1 --port 4173 --strictPort | Served built dist/ to desktop and emulated mobile. Zero observed console errors, page exceptions, failed requests or HTTP errors during the exercised paths. |

## Build weight and browser samples

Vite reported 166.90 kB main JS (53.60 kB gzip), 12.49 kB CSS (3.82 gzip), 3.61 kB deferred JS (1.49 gzip) and 1.20 kB HTML (0.59 gzip). Gzip sizes are build estimates. public/ occupies about 2.4 MiB on disk. Six active WebP variants total 124,266 bytes, with one portrait candidate selected per load.

Two runs used Playwright, a fresh browser context per viewport, DPR 1, localhost and no CPU/network throttling. Phone emulation enabled touch and mobile layout. PerformanceObserver collected buffered largest-contentful-paint and layout-shift entries during initial load. Read after h1 appeared plus 900 ms, before scrolling or interaction. FCP came from the paint timeline. CLS here sums initial non-input shift entries, a short-window diagnostic.

| Production page | FCP, runs 1 / 2 | LCP, runs 1 / 2 | Initial shift sum |
|---|---|---|---|
| Desktop | 84 / 72 ms | 84 / 72 ms | 0 / 0 |
| Mobile | 68 / 72 ms | 68 / 72 ms | 0 / 0 |

Both layouts fit their viewport width. Every internal fragment resolved. Scrolling each image into view and awaiting decode succeeded, opening the first credential produced one expanded disclosure, and the empty contact form failed native validation as expected. On mobile, opening the menu then pressing Escape reset aria-expanded to false. External destinations and live email delivery were outside these browser checks.

## Interpretation and next comparison

The tiny local paint times describe this machine and loopback transport. Production network latency, real phone CPU/GPU, field LCP/CLS/INP and animation FPS remain unmeasured. Lighthouse CLI was unavailable. No Lighthouse score was recorded. Candidate regressions include late hero media, pinned-section reflow, font swaps, continuous canvas rendering, oversized DPR and new synchronous JS.

For M1 onward, compare the same production-preview viewports, then run three cold Lighthouse mobile navigations with the same pinned tool/browser, default mobile throttling and idle host. Record all scores, median LCP and CLS, and the LCP element. Target Lighthouse performance ≥90, LCP ≤2.5 s and CLS ≤0.1. Profile scroll separately on real hardware with refresh rate, viewport, DPR and CPU settings attached. Verify that leaving the scene stops its frame callbacks. [Lighthouse scoring and variability](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)
