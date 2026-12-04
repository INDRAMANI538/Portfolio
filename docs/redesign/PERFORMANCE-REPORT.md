# Performance report

Cold navigations on the unchanged M7 checkpoint and final M8 production bundle, served by the same loopback Vite preview. These are laboratory measurements. No production field p75 or real-device FPS was collected.

## Median of three navigations per cell

| Measurement | Mobile M7 | Mobile M8 | Desktop M7 | Desktop M8 |
|---|---:|---:|---:|---:|
| performance | 100 | 100 | 100 | 100 |
| accessibility | 100 | 100 | 100 | 100 |
| best-practices | 100 | 100 | 100 | 100 |
| seo | 92 | 100 | 92 | 100 |
| FCP (ms) | 752.79 | 753.02 | 202.28 | 202.97 |
| LCP (ms) | 1,804.19 | 1,353.02 | 423.41 | 322.97 |
| CLS | 0 | 0 | 0 | 0 |
| TBT (ms) | 30.5 | 31 | 0 | 0 |
| SI (ms) | 1,192.32 | 1,174.64 | 385.79 | 417.45 |
| Main thread (ms) | 646.1 | 622.83 | 155.31 | 181.2 |
| scriptEvaluation (ms) | 87.79 | 87.28 | 20.41 | 20.84 |
| styleLayout (ms) | 217.66 | 207.19 | 54.96 | 57.53 |
| paintCompositeRender (ms) | 52.89 | 51.84 | 10.51 | 12.2 |
| image transfer (bytes) | 90,988 | 76,356 | 90,988 | 87,902 |
| font transfer (bytes) | 0 | 0 | 0 | 0 |
| total transfer (bytes) | 157,273 | 143,138 | 157,273 | 154,684 |
| Flagged non-composited animations | 1 | 0 | 1 | 0 |

## Method and evidence

Linux x86-64, Chrome 156.0.8078.79, Node 24.22.1, Lighthouse 13.7.0 installed outside the repository. Built with npm run build and served with npm run preview -- --host 127.0.0.1 --port 4173 --strictPort. Each CLI invocation launched a fresh headless Chrome process with --headless --no-sandbox --disable-dev-shm-usage. Three alternating mobile/desktop pairs per build. Standard simulated mobile defaults and --preset=desktop. Resources are actual local response transfer sizes including protocol overhead, while timing metrics use Lighthouse simulation. Main-thread and rendering rows come from its trace breakdown.

- Mobile used 412 × 823, DPR 1.75, simulated RTT 150 ms, 1638.4 Kbps and 4× CPU.
- Desktop used 1350 × 940, DPR 1, simulated RTT 40 ms, 10240 Kbps and 1× CPU.

Per-run scores, timings, category transfers, request sizes and settings are in [the Lighthouse evidence](evidence/m8-lighthouse.json). The M0 localhost paint probe used different conditions and no Lighthouse scoring. Compare its build estimates only.

| Vite gzip estimate | M0 | M7 | M8 |
|---|---:|---:|---:|
| Entry JavaScript (kB) | 53.60 | 55.47 | 55.60 |
| Deferred EmailJS (kB) | 1.49 | 1.49 | 1.49 |
| Stylesheet (kB) | 3.82 | 8.67 | 8.68 |
| HTML (kB) | 0.59 | 0.61 | 0.96 |

## What changed the load

- Lighthouse identified the original hero portrait as LCP. The responsive preload in `index.html` exposes the correct candidate before React mounts. Lighthouse now reports initial-document discovery, high priority and eager loading. Both original WebP variants retain their dimensions and quality. Median mobile LCP improved by 451 ms (25%) and desktop by 100 ms (24%).
- Smaller WebP candidates for the dashboard and messaging previews let the browser match the rendered slot. The full-size inspection image is still available. Measured image transfers fell by 14,632 bytes on mobile and 3,086 on desktop. These are navigation totals, not the cost of inspecting every project.
- The identity text now animates opacity on scroll. The non-composited animation count fell from one to zero. Both builds used local system fonts and recorded zero font bytes and zero initial CLS.
- The shared stylesheet remains render-blocking. It supplies the above-the-fold typography, layout and focus treatments in one request. Lighthouse estimated about 20 kB of unused entry JavaScript on first navigation, with zero estimated FCP/LCP saving in the sampled run. Initial coverage excludes subsequent interactions. EmailJS already loads on demand, and the declared Framer Motion and tilt packages have no application imports. These observations did not justify more chunks or critical-CSS duplication.
- The changes were measured together. The before/after medians cannot isolate the contribution of each edit. Mobile main-thread time fell by 23 ms. Desktop main-thread time rose by 26 ms and desktop Speed Index rose by 32 ms. Three navigations per cell are insufficient to attribute either increase to a particular task. All four category scores and all specified LCP, CLS and TBT thresholds met their targets in the final median profiles.

## Interaction sample

Separate unthrottled CDP sample on the same production preview, DPR 1. Waited 1.7 s for the entrance, sampled 400 ms at rest, moved the desktop pointer once and allowed 750 ms to settle, then scrolled 24 increments of 50 CSS pixels, 18 ms apart. Values are cumulative browser task durations across the sample. The phone context used touch emulation.

| Browser activity | 1440 × 900 M7 → M8 | 390 × 844 M7 → M8 |
|---|---:|---:|
| New page-requested animation frames during idle window | 0 → 0 | 0 → 0 |
| Script execution (ms) | 8.34 → 7.61 | 3.78 → 3.87 |
| Layout (ms) | 2.06 → 2.36 | 1.99 → 2.24 |
| Style recalculation (ms) | 26.58 → 29.22 | 2.60 → 2.66 |

The navigation reads seven section positions together in a frame scheduled by scroll or resize. The hero pointer loop settles and its handlers check visibility. This sample gives no basis for replacing either system. End-of-sample JS heap was about 2.81 MiB desktop and 2.65 MiB mobile. The headless layer probe yielded no usable GPU layer or memory inventory. GPU memory, compositor frame pacing, sustained thermal behavior, field INP and real-device FPS remain unmeasured.
