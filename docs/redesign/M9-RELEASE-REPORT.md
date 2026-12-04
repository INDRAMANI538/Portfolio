# M9 production release candidate

The approved M8.2 revision was `5e8deea` on `redesign/apple-cinematic`. Fetch and remote reference checks showed zero divergence from GitHub. Production `main` at `481feb3` is its ancestor, ten milestone commits behind. This report covers local release verification. Production promotion requires separate owner approval.

## Changes and hosting

The previous portfolio demo returned HTTP 404. Its replacement is the existing official Netlify portfolio, which returned HTTP 200, the expected page title and a Netlify server header. The public Netlify project record identified the published deploy as ready, branch `main`, commit `481feb33c3a5ff216994c168d929b7c38a81083d`, deploy ID `6b054c00555f3d183db6ff3c`. The owner confirmed that pushes to main automatically publish to production. [Production site](https://indramaniportfolio.netlify.app)

`netlify.toml` supplies `PUBLIC_SITE_ORIGIN` in the production build context. A local production build using the same value generated the HTTPS canonical, Open Graph page and absolute preview image, one-entry sitemap and matching robots directive. Reviewed the title, description, Open Graph dimensions and alternative text, Twitter card, Person structured data, SVG favicon and touch icon. Existing site settings govern the build command and publish directory. The production output is the root of `dist/`. Actual crawler previews and post-release headers still require live verification.

## Build and security

- Refreshed the development dependency lock within existing manifest ranges. Vite moved from 5.4.8 to 5.4.21. Production package versions and the manifest are unchanged. Clean locked installation, production build, ESLint and both TypeScript projects passed on Linux with Node 24.22.1. ESLint 9 emits an end-of-support notice.
- Full npm audit went from 21 findings (1 critical, 12 high, 6 moderate, 2 low) to two development-tool entries (1 high, 1 moderate). These affect Vite development-server/editor paths and esbuild's development server. Only the generated static output is served by Netlify. The full audit still exits nonzero. The owner explicitly accepted these residual findings for this static candidate and its local checkpoint. Production-only npm audit reports zero. Use trusted source and local-only development servers pending a separately tested toolchain upgrade.
- Scanned additions and removals in reachable Git history for common token, secret assignment and private-key signatures, and filenames for environment or private-key material. No matches in those scans. The EmailJS browser public key and routing identifiers are client-visible by design. Double-submit protection, required fields, valid email checking, submission state and primary/confirmation error paths were reviewed. EmailJS account-side origin restrictions, rate limits and real mailbox delivery require account access or an authorized live test.
- The build reads a scoped public site-origin setting. The app source contains no generic environment export, dangerous HTML insertion, or camera, microphone, location or notification permission request in the patterns inspected. External links opening a new tab passed the opener protection check. HTTPS and HSTS were observed on the existing domain.

## Functional and browser verification

- Chromium production checks exercised entrance keyframes and hero exit transforms, forward/reverse scroll on all four project figures, final-frame reading under reduced motion, keyboard dashboard dismissal and restored focus. The Society dashboard uses its static phone path. Sampled settled figures requested zero new page animation frames in 400 ms and all showcase tracks were released offscreen. Project images decoded. These checks do not measure physical display cadence.
- Verified all four capability controls, all seven keyboard-operated credential disclosures, eight project destinations and every local fragment target. Rejected an empty form and observed disabled loading, primary failure, confirmation-only failure and successful submission through intercepted EmailJS requests on both desktop and emulated phone. Zero unexpected console errors or page exceptions in the exercised Chromium flows.
- Inspected settled screenshots at 320×568, 390×844, 768×1024, 844×390, 1440×900 and 1920×1080. All fit the layout width. On short landscape the lower hero actions require scrolling. The mobile menu supported touch and Escape. Axe WCAG A/AA rule checks returned zero violations on the desktop and phone page in reduced-motion mode. Physical assistive technology and full WCAG conformance remain unverified. [Desktop](evidence/m9/1440.jpg) · [Phone](evidence/m9/390.jpg)
- Firefox 161 and WebKitGTK 2.52 desktop checks confirmed forward and reverse progress on all four projects, dashboard modal opening, compact capability selection and no horizontal overflow. Chromium covered the full contact suite. WebKitGTK is a Linux engine check.
- All four external project demos responded after replacing the dead Vercel URL and allowing a longer timeout for both Render sites. Project repositories, GitHub profile, résumé viewer, Instagram and seven certificate destinations returned HTTP 200. LinkedIn returned HTTP 999 to the automated profile request. The profile still needs a human browser check. HTTP status checks establish reachability only.
- The diagnostic that assigns a hash immediately after a synthetic touch fling reproduced an offset of about 2,556 px. Removing smooth scrolling alone did not resolve it. A test-only hash listener also missed the intended position. Ordinary capability link activation and cold Education deep linking passed. Back-to-back programmatic navigations during scrolling can likewise interrupt each other. Native fragment behavior was retained. Test actual taps during deceleration on iPhone before promotion.

## Performance

Three cold Lighthouse 13.7.0 navigations per profile, alternating mobile defaults and desktop preset on the loopback production preview. Medians are compared with committed M8.2 evidence. Build gzip estimates were 57.15 kB entry JS, 10.82 kB CSS and 1.49 kB deferred EmailJS, matching M8.2 at the reported precision. [Run data](evidence/m9/lighthouse.json)

| Median | Mobile M8.2 → M9 | Desktop M8.2 → M9 |
|---|---:|---:|
| Performance | 100 → 100 | 100 → 100 |
| Accessibility | 100 → 100 | 100 → 100 |
| Best Practices | 100 → 100 | 100 → 100 |
| SEO | 100 → 100 | 100 → 100 |
| FCP (ms) | 752 → 752 | 202 → 202 |
| LCP (ms) | 1352 → 1352 | 322 → 322 |
| CLS | 0 → 0 | 0 → 0 |
| TBT (ms) | 32 → 32 | 0 → 0 |
| Speed Index (ms) | 1245 → 1260 | 402 → 405 |
| Main thread (ms) | 729 → 757 | 163 → 181 |

Median main-thread time rose 28 ms on mobile and 18 ms on desktop. The mobile samples were 730–849 ms versus 678–736 ms in M8.2. Desktop ranges overlapped. Entry weight, hero assets, LCP, TBT, CLS and sampled idle behavior remained stable. The three-run lab comparison cannot attribute the difference to a particular change. Keyboard desktop and touch menu activation landed all six destinations 84 CSS pixels below the viewport top. The Linux WebKit harness emitted an allocator diagnostic at shutdown after returning all expected page results.

## Physical iPhone acceptance

Use the local release build on trusted Wi-Fi as described in the [M7 checklist](M7-IMPLEMENTATION.md#physical-iphone-acceptance). Record phone model, iOS version and orientation.

- Check portrait framing and both hero actions with Safari chrome expanded and collapsed. Rotate to short landscape and try 200% page zoom.
- Fling through Work, interrupt with a real tap, open the menu and jump to Education. Repeat with a Skills project link and Safari Back. Confirm the destination clears the sticky header and the screen stays put after deceleration.
- Pan and dismiss the dashboard inspector. With VoiceOver and Reduce Motion enabled, read a project, operate a capability control, expand a credential and inspect focus after closing the menu.
- Open the software keyboard for each form field and trigger empty-form validation. Check the LinkedIn profile in a normal browser. Record visible stutter or thermal slowdown separately from measured device frame intervals.

## Approval, promotion and rollback

**Release status:** local candidate checks passed with the owner's documented development-tool audit exception. The synthetic momentum limitation, human LinkedIn check, physical Safari/VoiceOver and real-device pacing are open. A production email delivery test requires separate authorization. Production approval is pending.

1. Immediately before promotion, fetch origin and compare the reviewed release SHA, redesign tip and `origin/main`. Record the actual currently published Netlify deploy ID, commit and immutable URL. The pre-M9 rollback permalink returned HTTP 200 during verification. [Verified pre-release deploy](https://6b054c00555f3d183db6ff3c--indramaniportfolio.netlify.app/)
2. After explicit release approval, push the reviewed M9 checkpoint to the redesign branch, then merge into current main using a merge commit with main as first parent. For a local release, fast-forward local main to `origin/main`, verify it is still an ancestor of the approved candidate, then run `git merge --no-ff redesign/apple-cinematic`. Check the merged tree matches the reviewed candidate. If main has diverged, review the integration and rerun the affected checks before promotion.
3. Pushing that merge to main triggers production on the existing Netlify project. Verify the deploy commit, successful locked dependency installation, build command `npm run build`, publish directory `dist`, production origin and published status. Smoke-test the live origin, hero images, direct anchors, project controls, contact validation, canonical, robots and sitemap. Confirm response types and actual social preview.
4. If production smoke fails, select the previously successful deploy in Netlify and use **Publish Deploy**. Lock that published deploy while investigating so a subsequent build cannot replace it. Confirm the domain serves the restored version. Reconcile Git with a new `git revert -m 1 <release-merge-sha>` on main through the normal reviewed release process. Validate the resulting deploy before unlocking auto-publishing. This procedure preserves the milestone history. [Netlify rollback and locking instructions](https://docs.netlify.com/deploy/manage-deploys/manage-deploys-overview/#rollbacks)
