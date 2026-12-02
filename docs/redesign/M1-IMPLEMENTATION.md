# M1 · Design system and motion foundation

Branch `redesign/apple-cinematic`, based on 481feb3. M0 documentation and captures are preserved. No packages added.

| Changed files | Decision |
|---|---|
| src/styles/tokens.css, src/index.css | Centralize colors, fluid type, gutters, section spacing, width, elevation, layers and timing. Use system fonts, retain the editorial italic, simplify the portrait frame and remove the grid backdrop. |
| src/styles/motion.css, src/hooks/useScrollAnimation.tsx, src/components/Skills.tsx | Demonstrate a masked heading and staggered capability groups using a one-shot observer. Default HTML remains visible. CSS gates motion on the live OS preference. Press feedback uses interruptible spring-like easing. No per-frame JS. |
| src/components/Navbar.tsx | Place the trigger before the controlled links. Fade and translate the mobile disclosure in both directions. Preserve native anchors and Escape focus restoration. |
| src/components/Hero.tsx, public/monogram.svg, index.html | Align the name accent, favicon and browser theme color with the shared palette. |

## Verification

Production build, lint and both no-emit TypeScript configurations passed. Tooling reported stale Browserslist data and a TypeScript version outside the installed ESLint parser's official range. The production preview produced zero observed console errors or page exceptions in Chrome.

At 320, 390, 768 and 1440 CSS pixels document width matched viewport width. In each mobile-menu layout Enter opened the menu, Tab visited all five links in order, and Escape returned focus to the trigger. Skills revealed on intersection. After a live switch to reduced motion, its content was opaque and header/main had zero active animations after settling. The first credential expanded, all eight project links were present, and native validation rejected an empty contact form. No live email was sent. Text contrast on the lightest shared dark surface measured 14.36:1 for pearl, 8.20:1 for secondary text and 12.41:1 for accent text.

| Vite gzip estimate | M0 | M1 | Change |
|---|---:|---:|---:|
| Entry JavaScript | 53.60 kB | 53.76 kB | +0.16 kB |
| Deferred JavaScript | 1.49 kB | 1.49 kB | 0 |
| CSS | 3.82 kB | 4.06 kB | +0.24 kB |

Desktop at 1440 × 900: [M0](evidence/desktop.png) · [M1](evidence/m1-desktop.png).
Mobile at 390 × 844: [M0](evidence/mobile.png) · [M1](evidence/m1-mobile.png).

Physical-device frame pacing, Safari and Firefox remain unverified. For M2, compose the final hero around the original portrait, name and two primary actions. Establish the static and reduced-motion versions first, then profile one bounded interaction against the static composition before adding a graphics runtime.
