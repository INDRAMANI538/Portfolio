# M4 · Selected work

M3 checkpointed locally at `405dc48` on redesign/apple-cinematic. M4 is uncommitted. Projects.tsx retains the four project records and shares their action markup. showcase.css owns the new presentations. Obsolete card-grid styles were removed from index.css.

## Presentation and motion

Society Management Portal leads on a pale sage spread. A single native view timeline drives the dashboard from a tilted approach to a level overview. An enlarged crop separates the actual Quick Actions panel from the capture, then recedes as the resident and administrator explanations settle. Reversing the scroll reverses the composition. The copy distinguishes resident records and notices from the pictured administrator tools. Figures within the screenshot are product UI, never presented as portfolio achievements.

Phones receive a flat, full-width preview with the workflow explanations beneath. “Inspect dashboard” opens the original 1860 × 902 capture in a native dialog with keyboard-accessible overflow, Escape dismissal and focus return. Chat pairs a blue conversation surface with its messaging description. Calculator uses a compact tilted keypad opposite its copy. Portfolio closes with an archive-style panoramic image leading back into the identity chapter. Screenshot review prompted moving the flagship description and actions beside the desktop headline to bring the dashboard higher into the opening spread.

CSS view timelines synchronize three ranges on the same scroll axis. GSAP/ScrollTrigger would be useful for imperative control or scene callbacks, neither of which this choreography needs. Lenis would introduce another input and timing layer without improving alignment between the three native ranges. No dependencies added. Unsupported timelines and reduced motion retain the level dashboard, both workflow descriptions and every link. The implementation adds no frame loop or scroll listeners.

## Verification and evidence

- Production build, lint and both TypeScript configurations passed. Vite retained the existing Browserslist data warning.
- Production Chrome at 320, 390, 768, 1440 and 1920px showed zero horizontal overflow and zero observed console errors or exceptions. All hash destinations resolved. Four projects and eight demo/source links were present. Compared descriptions, tags and URLs against the M3 checkpoint. External service availability was not revalidated.
- The dashboard transform changed across scroll positions and returned to its earlier value after scrolling back. Live reduced-motion emulation produced zero project animations. A 300ms settled sample recorded zero additional JavaScript frame requests. The preview image decoded and Escape restored trigger focus.
- Native credential disclosure opened. Mocked contact submission issued both expected requests and reached the success state. No live email sent.
- Vite gzip estimates compared with M3: entry JS 53.93 → 54.56 kB (+0.63), CSS 5.40 → 6.47 kB (+1.07), deferred JS 1.49 kB (unchanged). No new production media files. Evidence is outside the production asset directory.

[Desktop spread](evidence/m4-1440-lead.png) · [Approach](evidence/m4-1440-approach.png) · [Detail](evidence/m4-1440-detail.png) · [Mobile spread](evidence/m4-390-lead.png) · [Mobile workflow](evidence/m4-390-workflow.png) · [Sampled scroll demonstration](evidence/m4-scroll.webp)

[Chat](evidence/m4-1440-chat.png) · [Calculator](evidence/m4-1440-calc.png) · [Portfolio](evidence/m4-1440-folio.png)

The animation demonstration uses 36 browser captures at successive scroll positions. Physical-device frame pacing and Safari/Firefox coverage remain unverified. M5 should connect the four existing capability groups to specific projects where their technologies overlap, using a responsive bento layout with keyboard and touch access.
