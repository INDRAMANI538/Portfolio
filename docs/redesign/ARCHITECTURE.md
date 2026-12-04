# Project Aura · Redesign architecture

## Page and content ownership

Keep the existing Vite entry and App section composition. Preserve all seven section IDs and #main. Extract project, credential and education records into src/content/ as their screens change. Type each record around existing fields, including image description, destinations and planned education status. Share identity and contact links between Hero, Navbar and Contact. Keep menu state local. Keep delivery logic behind Contact, with a mockable sender for regression tests.

## Design system

Begin with a small tokens stylesheet imported by src/index.css. Semantic names for canvas, surface, body text, secondary text, border and focus should map to obsidian (#101112), graphite (#202225), pearl (#F4F3EF) and titanium (#B7BAC0). Validate actual text and focus pairings before use. Define a 4px spacing unit, fluid section spacing from 48–128px, a 72rem content limit, 4/8/12-column layouts and fluid gutters from 20–64px. Let content wrapping determine breakpoints. Reuse the current wrapper, button semantics and focus styles.

Use one system sans stack initially, with tightly set display type scaling from 3rem on phones toward 7rem on desktop. Body text starts at 1rem with 1.55 line height and a 60–68ch reading measure. Test the actual name and longest credential at 320px and 200% zoom. If a distinctive variable face earns its byte cost, subset and self-host one licensed WOFF2 with metric-compatible fallback. Keep project imagery as the main source of color.

## Section direction

- Hero opens with the name, role, original lab portrait and work/résumé links already visible. Frame the photograph with an original abstract folded titanium form whose edge responds gently to pointer movement. A static composition carries the same visual hierarchy on touch and reduced motion.
- About, education and credentials form a personal narrative using existing statements and dates. On wide screens a sticky portrait can accompany ordinary text flow. Release sticky positioning on short screens. Each section remains directly addressable.
- Give the society portal the lead spread. Pair its dashboard with the existing resident/admin description. Follow with messaging, calculator and portfolio chapters, each with a readable screenshot, evidenced capability, technologies and two visible destinations. Avoid invented outcomes.
- Group capabilities by the existing four disciplines. Use a wider frontend tile alongside supporting groups, with optional focusable disclosure for details. Keep every skill readable with touch or keyboard. Preserve native credential disclosures.
- Retain a sticky compact header, native anchors and a mobile disclosure with trigger before links in keyboard order. Preserve direct email, social and résumé paths. Keep EmailJS off the initial execution path and distinguish primary delivery from confirmation failure.

## Motion decisions

| Option | Decision and implementation cost |
|---|---|
| CSS and native scroll | Default with zero added dependencies. Use sticky layouts plus feature-detected CSS view timelines for bounded scroll progress. Static content is the default when unsupported. Use transform/opacity for short entrances and 120–200ms press/focus feedback. Limit promoted layers to active elements. [CSS performance](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS) |
| Springs | For a single interruptible spring, trial the already locked Framer Motion behind a lazy boundary. CSS easing suffices for button feedback. Measure bundle delta before enabling the runtime. Avoid a separate tilt or spring package. |
| GSAP + ScrollTrigger | A candidate for one complex synchronized project sequence if native timing fails the prototype. Import the plugin from gsap only in that section. Scope timelines and triggers to the mounted section and revert on breakpoint changes/unmount. Pinning needs hash, focus and resize tests. Choose one owner per animated property. [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [matchMedia](https://gsap.com/docs/v3/GSAP/gsap.matchMedia%28%29/) |
| Lenis | Defer. Smoothing adds input handling, anchor coordination and frame scheduling. Native document scrolling already supports touch, keyboard, browser find and history. If a measured interaction later requires Lenis, synchronize it to one clock and destroy it on exit. [Lenis integration](https://github.com/darkroomengineering/lenis) |
| Three.js / React Three Fiber | Optional, after the static hero ships. One original mesh can use lazy Three.js directly. R3F earns its renderer cost for several reusable interactive scene components. React 18 requires Fiber v8. Recheck peer ranges before selecting Three. [Fiber compatibility](https://r3f.docs.pmnd.rs/next/) · [on-demand rendering](https://r3f.docs.pmnd.rs/advanced/scaling-performance) |

Implement only shared primitives that have callers in src/motion/ (preference subscription, viewport activation and section-scoped cleanup). Time movement from elapsed frame timestamps. Update transforms outside React state during scrubbing. Batch geometry reads on resize, avoid layout reads after writes and remove temporary will-change hints at rest. Reduced motion presents the final composition immediately, disables scrub, parallax and springs, and retains all actions. Listen for live preference changes. [Frame timing](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) · [motion preferences](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion)

## Rendering and measurement

Load the hero image first and reserve its dimensions. Only request scene code after the hero is visible and the poster has painted. Start with one mesh, one material, DPR capped at 1.5, and no post-processing. Lower DPR toward 1 when sustained frame intervals exceed the display budget. Use the poster for reduced motion, data-saving preference, initialization failure, sustained slow rendering or context loss. Treat the canvas as decorative and pointer-transparent except for intentional input.

Request frames only on visible input, scroll or settling. Stop on intersection exit and document hide. On unmount, cancel frames, disconnect observers, remove listeners, dispose geometries, materials, textures, render targets and renderer. Check repeated mounts under StrictMode and compare memory after ten enter/exit cycles. [Three.js cleanup](https://threejs.org/manual/pages/cleanup.html)

Track initial JS/CSS gzip, selected portrait size, LCP element and layout-shift sources per milestone. Record production-preview traces on a capable 60Hz device and a high-refresh device when available. Aim for 16.7ms frames at 60Hz and 8.3ms at 120Hz. Use repeatable mobile Lighthouse conditions and field p75 when available. Budgets and test gates appear in [the roadmap](ROADMAP.md).
