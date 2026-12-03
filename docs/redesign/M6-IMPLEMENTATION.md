# M6 · Navigation and contact

Started on clean redesign/apple-cinematic at 6a2bfbc. M6 is uncommitted.

Navbar.tsx and styles/navigation.css pair a typographic signature with the hero, then contract the navigation into a dark pill inside a fixed-height sticky header. Native fragment links retain browser history. A passive scroll listener schedules at most one frame per update to locate the current section. It also handles the bottom-of-page contact state. Fresh fragment loads position their target after React mounts. Mobile uses a full-screen native dialog, focus containment, Escape dismissal, document scroll locking and destination focus on link selection. Shared easing and finite CSS transitions handle indicators, menu entry and control feedback. No new dependencies.

Contact.tsx and styles/contact.css frame the existing form with an oversized closing headline and underlined email link. Retained native validation, field disabling, duplicate-submit protection, the EmailJS two-send sequence and status announcements. Footer.tsx gathers the existing social destinations alongside copyright and back-to-top. Removed superseded header/footer styles from index.css and motion.css.

## Verification

- Build, ESLint and both TypeScript configurations passed. Existing Browserslist data warning persists.
- Production Chrome at 320, 390, 768, 1440 and 1920px. No measured horizontal overflow. All six section indicators followed their destinations. Project preview and credential disclosure opened. Mobile touch, keyboard navigation, Escape focus return, scroll unlocking, rapid reopen and desktop-breakpoint dismissal exercised. Direct education fragment load verified.
- Empty form rejected. Intercepted EmailJS requests verified pending/disabled fields, success (two deliveries), primary failure (one attempt) and confirmation-only failure (two attempts). Two deliberately aborted requests produced expected browser network diagnostics. No unexpected production errors. No email sent.
- Reduced-motion menu had zero active animations. A 300ms settled sample had zero new JS frame requests. Physical-device frame pacing, Safari, Firefox and screen-reader announcements remain unmeasured.
- Vite gzip estimates against M5: entry JS 55.01 → 55.47 kB (+0.46), CSS 7.40 → 7.99 kB (+0.59), deferred JS steady at 1.49 kB.

[Hero navigation](evidence/m6-hero-nav.png) · [Compact navigation and contact](evidence/m6-1440-contact.png) · [Mobile menu](evidence/m6-mobile-menu.png) · [Mobile contact](evidence/m6-390-contact.png) · [Mocked success](evidence/m6-confirmation.png)

M7 should cover real touch devices, short landscape screens, dynamic browser chrome, safe-area insets, 200% zoom and form access with the software keyboard open.
