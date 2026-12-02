# Project Aura · M0 repository audit

Audited December 1, 2026. Both `pwd` and `git rev-parse --show-toplevel` returned `/home/indramani/Projects/Portfolio`. Fetch and push origin matched `https://github.com/INDRAMANI538/Portfolio.git`. Initial status was clean on main at 481feb33c3a5ff216994c168d929b7c38a81083d, aligned with the local origin/main tracking ref.

## Runtime and structure

`package-lock.json` v3 selects npm. Locked runtime versions are React and React DOM 18.3.1, Lucide React 0.344.0, EmailJS Browser 4.4.1, Framer Motion 12.12.2 and react-parallax-tilt 1.7.295. The latter two have no active imports. Vite 5.4.8 uses the React plugin 4.3.2 and excludes Lucide from development dependency optimization. TypeScript 5.6.3 has strict, no-emit app and Vite configs. ESLint 9.12.0 uses typescript-eslint 8.8.1, hooks and refresh rules. PostCSS 8.4.47 loads Tailwind 3.4.13 and Autoprefixer 10.4.20.

`index.html → src/main.tsx → src/App.tsx` mounts one client-rendered document under StrictMode. Nine mounted components live in `src/components/`. Navigation uses native fragments on /, with no router, backend or persistent application store. README advertises Netlify. The portfolio project card points to Vercel. Hosting settings, CI workflows, automated tests and provider-specific deployment configuration are absent from the tracked tree. Vite produces static dist/ output with root-relative asset URLs.

## Content and interaction inventory

| Source in src/components | Preservation contract |
|---|---|
| Navbar.tsx, Footer.tsx | Sticky navigation, brand and back-to-top target #home, Work/About/Skills/Education/Certificates and separate contact link. Mobile disclosure closes on navigation, Escape, outside focus/pointer and breakpoint change. Footer uses current year. |
| Hero.tsx, About.tsx | Indramani Singh, full-stack developer, Noida, India. Computer engineering at Noida International University. Web, Android, interface design, open-to-work label, real portrait, work CTA, Drive résumé, GitHub, LinkedIn and email. Treat availability and study status as owner-supplied copy. |
| Projects.tsx | Society Management Portal (resident/admin records, payments and notices), Global Chat App (sign-in, groups, media and WebSockets), Calculator App (history and export), Personal Portfolio. Preserve each screenshot, alt, tag list and both demo/source URLs. |
| Skills.tsx | Frontend, backend, mobile and design groups. Keep the listed technologies and distinctions, including Kotlin, Firebase, Socket.io and Figma. |
| Education.tsx | Diploma from 2023 to present, CBSE matriculation in 2023 and planned B.Tech. Preserve the planned status. |
| Certificates.tsx | Seven native disclosures, each with issuer, title, four learnings and proof link. Power BI, Google Play listing, Figma, modern CSS and three Forage simulations for EA, Accenture and AWS. Keep simulations identified as simulations. |
| Contact.tsx | Labelled required name/email/message, mailto and three social links including Instagram. Lazy EmailJS import, duplicate-submit guard, primary delivery then form reset, 1.1 s wait and confirmation delivery. Distinct pending, success, failure and partial-success announcements. |

## Visual system, assets and debt

- src/index.css defines the active system in 194 lines. Its warm graphite, orange accents, Georgia italics, grid backdrop and tilted portrait give the page an editorial identity. Inter and IBM Plex Mono resolve through local fallback stacks. There are no shipped font files. Tailwind config extends fonts and animations, but the stylesheet contains no Tailwind directives. A second token system would increase maintenance.
- Fluid type and a 73rem wrapper already work across a two-column hero and a stacked phone layout. Breakpoints at 56, 42 and 24rem govern disclosure, stacking and tight widths. Four similarly weighted project cards compress screenshots into fixed-height art panels. The repeated layout gives the society portal and calculator equal visual priority and little room to explain individual design decisions.
- public/images/ holds six WebPs, including two responsive portrait sizes with intrinsic dimensions and high fetch priority. Project images lazy-load inside reserved boxes. Reuse these before commissioning new media. public/monogram.svg supplies the favicon. Five screenshot PNGs, image.png and four issuer logos have no active page reference. They add to dist/ footprint, independently of page transfer. public/resume.pdf is 84 bytes of plain text and cannot serve as a PDF fallback.
- Active motion is native smooth scrolling and short control transitions under no-preference, hover feedback and a disclosure icon rotation. Cursor.tsx is disconnected. Mounting it would introduce a continuous animation loop, left/top writes and pointer hit testing. hooks/useScrollAnimation.tsx is also disconnected. It observes once and cleans up, but assumes IntersectionObserver support.
- Content lives beside presentation in section modules. Reuse their data and semantic markup. Move repeated identity/contact destinations into a single typed source during implementation. Contact orchestration needs regression coverage before visual changes.
- index.html supplies language, title, description, basic Open Graph fields, favicon and a noscript contact/GitHub fallback. Missing canonical URL, social preview image and full pre-rendered project content limit sharing and HTML-only discovery. Establish the authoritative domain before setting canonical metadata.
- Preserve skip-to-main, landmark and heading hierarchy, visible focus, sticky-header scroll padding, alt text, button names, native disclosures, status announcements and forced-colors rules. In Navbar.tsx the mobile disclosure precedes its trigger in DOM order. After opening with the keyboard, forward Tab can leave the header and close it before reaching the links. Include this path in M1 and M6 testing.

See [browser evidence and command results](PERFORMANCE-BASELINE.md), [design decisions](ARCHITECTURE.md) and [milestone gates](ROADMAP.md).
