# M2 · Cinematic hero

The M0/M1 checkpoint is local commit `ea1fcfe` on `redesign/apple-cinematic`. M2 is an uncommitted working-tree change.

## Composition and motion

Hero.tsx reuses the original portrait WebPs. A feathered monochrome crop carries the laboratory scene to the edge of the screen. On phones it opens the page above the name. The italic surname gives the two-line title a personal signature against the restrained sans-serif first name. Availability, location and social links share a quiet footer. Removing the technology strip brings selected work directly after the hero. The skills section retains the technologies.

styles/hero.css coordinates light, portrait, masked type, introduction and controls over 1.41 seconds. A native view timeline scales, translates and dims the portrait during exit where supported. Ordinary document scrolling provides the fallback. hooks/useHeroDepth.ts uses elapsed-time exponential smoothing to shift the portrait and its light field in opposite directions. It requests frames only while settling and releases listeners and frames on cleanup. Touch-only and reduced-motion modes use the static composition. A live preference change resets pointer offsets. Superseded hero styles were removed from src/index.css.

## Evidence

| View | M1 | M2 |
|---|---|---|
| Desktop 1440 × 900 | [Before](evidence/m1-desktop.png) | [After](evidence/m2-1440.png) |
| Desktop 1920 × 1080 | — | [After](evidence/m2-1920.png) |
| Mobile 390 × 844 | [Before](evidence/m1-mobile.png) | [After](evidence/m2-390.png) |

[Entrance stage](evidence/m2-entrance.png) · [Scroll exit](evidence/m2-exit.png)

Reviewed the rendered compositions and widened the desktop portrait's edge fade to preserve separation behind the name. Browser checks used the production preview in headless Chrome.

- Build, lint and both TypeScript checks passed. Build retained its existing Browserslist data warning.
- Zero horizontal overflow or observed production console errors at 320, 390, 768, 1440 and 1920px. At the smaller touch-emulated sizes pointer motion produced no depth offset. Live reduced-motion emulation cleared offsets and left zero hero animations.
- Fine-pointer offsets settled. An instrumented desktop run recorded zero new JavaScript animation-frame requests during a 500ms idle sample. Scrolling to contact set the offscreen pause state. The exit capture showed an interpolated portrait transform.
- Work CTA reached #projects. Keyboard menu activation, forward Tab, Escape focus restoration, native disclosure and empty-form validation passed. A mocked successful contact submission issued both expected deliveries and displayed the success status. Live email delivery was not exercised.
- Drive résumé and GitHub profile returned HTTP 200 to HEAD. LinkedIn returned 999 to automation. The LinkedIn and email destinations match M1.
- No new dependencies. Vite gzip estimates moved from 53.76 to 53.80 kB for entry JS (+0.04), from 4.06 to 4.66 kB for CSS (+0.60), and stayed at 1.49 kB for deferred JS. Existing responsive WebPs remain the only hero image assets.

Physical-device FPS and Safari/Firefox behavior remain unmeasured. The portrait source tops out at 594px wide, which limits fine detail on the largest displays. For M3, connect the existing biography, education and credentials in a scroll-led narrative with direct anchors and a static reading order.
