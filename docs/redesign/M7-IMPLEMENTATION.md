# M7 · Mobile experience

M6 was committed as `12748a2 feat: redesign navigation and contact experience` on redesign/apple-cinematic. The working tree was clean immediately after that checkpoint. M7 is uncommitted.

## Audit and refinements

Reviewed rendered hero, projects, biography, education, credentials, capabilities and contact at five portrait sizes and in short landscape. At 320 × 568 the hero spent too much of its first screen on imagery. At tablet width the frontend specimen stretched across a single wide tile. Landscape navigation used six rows despite ample width.

- Adjusted phone portrait position, heading scale, spacing and maximum hero height. Kept the original image sources. Both hero actions fit in the 320 × 568 capture.
- Placed dashboard inspection below the image, allowed native panning within the dialog, bounded its height against the dynamic viewport and locked background scrolling. Coarse pointers receive the flat showcase.
- Enlarged the frontend specimen on phones, moved preview controls below it and restored a two-column bento at small tablet widths. After screenshot review, reduced the tablet specimen’s name size to give its portrait space. Original skill content and project relationships remain intact.
- Added safe-area-aware navigation, page gutters and footer padding. Short landscape menus use two columns in DOM order. Contact fields use at least 16px text and the viewport requests content resizing with a software keyboard in supporting browsers.

## Verified

Production build, lint and both TS projects passed. The existing Browserslist warning persists. Vite gzip estimates versus M6: entry JS 55.47 kB and deferred JS 1.49 kB unchanged. CSS 7.99 → 8.67 kB (+0.68). No dependencies added.

| Environment | Observations |
|---|---|
| Chrome, emulated touch | 320×568, 360×800, 390×844, 430×932, 768×1024, 844×390 and 568×320. No document overflow or unexpected console errors. Exercised menu selection, background lock/restoration, keyboard dismissal, native dashboard panning, bento controls, credential disclosure and empty-form validation. Separate checks covered fresh #education, rapid toggles, live breakpoint dismissal and reduced motion. Settled 300ms samples had zero new JS animation-frame requests. |
| Shortened Chrome viewport | At 390×475 the form remained operable and displayed success after two intercepted EmailJS requests. This simulates limited working height. The OS keyboard itself needs a phone. |
| Firefox 154, desktop headless | Narrow-window smoke test at 488 CSS px of usable width. Menu opened, compact specimen switched, scroll width equalled client width. |
| Linux WebKitGTK, native engine | Set WebView page zoom to 2.0. At 351 effective CSS px the page reflowed without document overflow, menu opened and compact preview switched. Physical iPhone Safari and VoiceOver remain unverified. |
| Contrast spot checks | Primary text on obsidian 17.02:1, muted on graphite 8.20:1, secondary frontend text on pearl tile 6.22:1. |

[Small phone](evidence/m7-320-hero.png) · [Phone portrait](evidence/m7-390-hero.png) · [Landscape navigation](evidence/m7-landscape-menu.png) · [Tablet capabilities](evidence/m7-tablet-capabilities.png)

## Physical iPhone acceptance

For local testing, connect the computer and phone to the same **trusted private Wi-Fi**. Find the computer’s Wi-Fi IPv4 address in network settings. From the repository run `npm run dev -- --host <Wi-Fi-IPv4> --port 5173 --strictPort`, replacing the placeholder with that specific address. On the phone open `http://<Wi-Fi-IPv4>:5173`. Other clients on that network can access the development server while it runs. End it with Ctrl+C. If Wi-Fi client isolation or a firewall blocks access, pause there. This milestone used only loopback and made no firewall or router changes.

- [ ] Rotate in both directions with Safari’s toolbar expanded and collapsed. Check portrait framing, CTAs, safe-area edges and footer clearance.
- [ ] Open the menu midway down the page. Dismiss, reopen quickly and select Education. Check scroll restoration, section position, focus and Safari Back.
- [ ] Pan the full-size dashboard. Close it and confirm the page stayed in place. Tap both layout previews, mobile text size, wireframe view and a credential.
- [ ] Set Safari Page Zoom to 200%, then enable Reduce Motion and navigate again. With VoiceOver, check link names, focus order and disclosure state.
- [ ] Open the software keyboard for each field. Check labels, focused field, validation and reachability of Send. Use an empty or invalid form for this manual check to avoid sending email.
- [ ] Record iPhone model, iOS/Safari version, orientation and any stutter. Physical frame rates have not been measured.

M8 should prioritize controlled production Lighthouse runs, accessibility testing with assistive technology, field-ready metadata and real-device scroll profiling. Desktop art-direction changes belong to M8.1.
