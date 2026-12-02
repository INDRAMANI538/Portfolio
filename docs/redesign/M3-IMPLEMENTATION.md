# M3 · Identity and scroll storytelling

M2 checkpointed locally at `8b65366` on redesign/apple-cinematic. M3 remains uncommitted.

After selected work, “From wireframe to interface” connects the original biography to a CSS illustration of an interface surface separating from its construction grid. The headline and illustration share the upper spread on desktop. Phones receive a vertical sequence of headline, illustration and prose. Education follows in chronological order, with the planned degree explicitly labelled. Seven native certificate disclosures retain their learning points and proof links. Skills follows credentials, and navigation follows the new reading order.

The heading uses the existing one-shot observer and masked reveal. Native view timelines control plane separation and text emphasis. The education heading stays in view on tall, wide screens. Certificate summary icons respond to keyboard and pointer activation. Reduced motion presents the final static layers. Unsupported scroll timelines fall back to ordinary flow. These effects need neither scroll interception nor multi-scene timeline orchestration, so GSAP and Lenis offered insufficient benefit here. No new dependency, image request or JavaScript frame loop.

## Verification

- Production build, ESLint and both TypeScript configurations passed. Vite retained its Browserslist data warning.
- Headless Chrome at 320, 390, 768, 1440 and 1920px reported zero horizontal overflow and zero observed production console errors or exceptions. All fragment destinations resolved. The three education labels retained their statuses. All seven summaries opened with Enter, exposed a proof link and closed with Space.
- The illustration transform changed between two sampled scroll positions. Switching reduced motion on left zero active identity-story animations and no new JS frame requests during a 300ms idle sample.
- Vite gzip estimates compared with M2: entry JS 53.80 → 53.93 kB, CSS 4.66 → 5.40 kB, deferred JS steady at 1.49 kB.
- Screenshot review led to a smaller desktop headline cap and narrower illustration for clearer separation. Physical-device frame pacing and Safari/Firefox remain unmeasured. External credential destinations were preserved without revalidating issuer availability.

[Desktop identity](evidence/m3-1440-about.png) · [Scroll entry](evidence/m3-1440-entry.png) · [Education](evidence/m3-1440-education.png) · [Mobile identity](evidence/m3-390-about.png) · [Mobile credentials](evidence/m3-390-credentials.png)

For M4, give Society Management Portal the lead project spread. Use the real dashboard, existing resident/admin features and demo/source destinations as the basis for its presentation.
