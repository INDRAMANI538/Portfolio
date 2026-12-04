# M8 implementation and verification

Started from clean `redesign/apple-cinematic` at `b65ad2c`. The production build reached median Lighthouse scores of 100 in all four categories on both profiles. Mobile LCP fell from 1.80 s to 1.35 s. Desktop Speed Index increased from 386 ms to 417 ms. The [performance report](PERFORMANCE-REPORT.md) includes all metric medians, resource weights, interaction costs and test conditions.

## Performance and visual review

The responsive HTML preload preserves the source portrait. The new dashboard and chat preview candidates reduce transferred image bytes, and intrinsic dimensions reserve space. The enlarged dashboard continues to use the original 1860 × 902 capture. The scroll emphasis in the identity section now uses opacity, clearing the compositor warning. No new runtime or animation dependency was introduced.

Captured the settled production hero before and after at 1440 × 900 and 390 × 844 under the same browser settings. Inspected the rendered images. Pixel comparison returned zero difference at both sizes. This comparison covers the captured first viewport. [Desktop](evidence/m8-1440.png) · [Phone](evidence/m8-390.png) · [Lighthouse runs](evidence/m8-lighthouse.json)

## Accessibility

| Area | Finding and action |
|---|---|
| Accessible names | The hero and capability controls used named generic containers. Applied group semantics so their accessible names have a supported role. The keyboard-focusable dashboard scroll area now exposes a named region. |
| Focus and dialogs | Added an explicit light focus indicator inside the dark dashboard dialog. The menu and image inspector use native modal dialogs and labelled close buttons. Escape restored focus to the opener in Chromium. |
| Reading and keyboard order | Reviewed the skip link, header, navigation, main and footer, single page heading, section and project headings, native links, buttons and credential summaries. The direct Education fragment resolves after React mounts. The credential opened with Enter. |
| Motion, contrast and targets | Exercised the reduced-motion page and modal controls. The static layout retains content and actions. Reviewed existing focus-visible and touch styles. M7 reference contrast checks were 17.02:1 for primary text, 8.20:1 for muted text on graphite and 6.22:1 for secondary text on the pearl tile. These apply to the documented color pairs. |
| Images and forms | Portrait and project alternative text identify their subjects. The decorative duplicate dashboard layer is hidden from assistive technology. Contact fields have native labels and validation. The existing status region announces submission feedback. |
| Automated coverage | Ran axe-core on the production page at desktop and phone widths, with the project inspector open at each width and the mobile menu open on phone. The final checks reported zero violations in the tested WCAG A/AA rule sets. Automated and source review leave assistive-technology behavior and full WCAG 2.2 AA conformance unverified. |

## Search and sharing

The document title and description identify the developer and portfolio content. Open Graph metadata, a large social card with an original-portrait image, the existing monogram favicon, a 180 px touch icon and Person structured data use existing identity and profile links. Descriptive metadata and JSON-LD are present in the initial HTML. Most site content still needs JavaScript to render.

The production build now emits a valid crawlable `robots.txt`. The old URL returned the application HTML. When the owner confirms the public domain, set `PUBLIC_SITE_ORIGIN` to its HTTPS origin **at build time**. The build will add a canonical, absolute sharing image and Open Graph page URL, and emit a one-page sitemap referenced by robots. Section fragments share one document. Checked default output and a separate local build with a reserved test hostname. No production domain is configured. Live indexing and social previews remain unverified.

## Regression checks

| Environment | Result |
|---|---|
| Production toolchain | Vite production build, ESLint and both TypeScript projects passed. Existing Browserslist data warning persists. Build-time Node type declarations are the only direct dependency addition. |
| Chromium 156, desktop and touch emulation | Direct anchor, menu, Escape/focus restoration, preview, compact capability control, keyboard credential disclosure, empty-form validation and mocked submission passed on applicable layouts. No unexpected console errors or page exceptions in the exercised paths. |
| Firefox 161, narrow headless window | Reduced-motion preference enabled. Programmatic smoke checks passed for deep linking, menu and preview open/close, capability switching, credential disclosure, reflow and mocked delivery. |
| WebKitGTK 2.52, Linux | At native WebView page zoom 200% (351 effective CSS px), content reflowed within the viewport. The same anchor, modal, controls, disclosure and mocked delivery checks passed. |
| Contact transport | Both delivery requests were intercepted during the browser checks. The form reached its sent state without contacting the mail service. |

Physical iPhone Safari, VoiceOver, live social-crawler rendering and real-device frame pacing remain outstanding. Use the [M7 physical iPhone checklist](M7-IMPLEMENTATION.md#physical-iphone-acceptance) before release. The [motion strategy](MOTION-STRATEGY.md) specifies the M8.1 prototype, fallbacks, comparison and release gates.

## Files

- Document head and production indexing build — `index.html`, `vite.config.ts`, `package.json`, `package-lock.json`.
- Accessibility, image delivery and scroll emphasis — `src/components/Hero.tsx`, `Projects.tsx` and `Skills.tsx` in the same directory, `src/styles/identity.css` and `src/styles/showcase.css`.
- Assets — `public/apple-touch-icon.png`, `public/portfolio-share.jpg`, `public/images/chat-520.webp` and `public/images/shubh-villa-640.webp`.
- Reports and evidence — this report, `PERFORMANCE-REPORT.md`, `MOTION-STRATEGY.md`, `evidence/m8-lighthouse.json`, `evidence/m8-1440.png` and `evidence/m8-390.png`.
