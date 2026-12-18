# QA report

## Revision 1 (2026-12-18)

### Independent recheck (sub-agent, read-only), round 1
The recheck failed overall: 3 areas passed and 3 failed.

- **Build: PASS.** No sideways scroll at 375 or 1440, and noindex is present.
- **Real facts: FAIL.** All links match `clinic.ts`. Two problems remained:
  - a ★ in the hero pill;
  - "Open 24/7 · Makati & Malate" on the hero card (only Makati is open 24/7).
- **Photos: PASS.** All are client photos, and the render is labelled as a design. CREDITS.md was missing.
- **AI-looking design: PASS with defects:**
  - a gap in the services cards on phones;
  - a blocky watermark in the trust band;
  - the footer wordmark fitting depended on load timing.
- **Design match: FAIL.**
  - The trust pillars were 2×2 where the plan said a 4-column row.
  - The phone page was 14,687 px against a planned ~11,000.
- **Motion and hovers: FAIL.** These all worked: intro, reveal, split, count-up, clip, header hide, the reduced-motion path, the failsafe and Lenis. Missing:
  - prev/next buttons on the services carousel;
  - hovers on the review cards;
  - failsafe cover for `[data-clip]`.

### Fixes applied after round 1
1. Removed the ★ from the hero pill; it now uses the plus-cross mark.
2. The hero card now reads "Open 24/7 · Makati branch".
3. Added prev/next buttons to the services carousel.
4. The photos in services cards 1 and 2 now fill the card (`flex-1`), so the gap on phones is gone.
5. Removed the trust watermark.
6. The footer wordmark is now SVG text with `textLength` and always fits. The library version raced the web-font load.
7. Trust pillars are now a full-width 4-column row with dividers at 1024px and up, with the heading and photo above.
8. Phone length reduced: square photo pairs in the gallery, a shorter home-service photo, and the services gap removed. It is now about 14,550 px. The remaining length is content the brief said to keep.
9. Added `CREDITS.md`.
10. Review cards get `.lift`.
11. Added `.js.revealed-all [data-clip] { clip-path: none }` as a failsafe.
12. The ₱1,500 price row no longer wraps at 1024px and up (`lg:flex-nowrap`).

Accepted as built:
- Gallery captions sit over the photos (recorded in DESIGN.md).
- The trust band has no numbered eyebrow: it is the one dark statement band, with no label in the original copy.

### Final checks
- `astro build` passes.
- Placeholder scan: 0 hits.
- No broken images at 375 or 1440.
- No ★ in the rendered text.
- Scroll width is 375 / 1440 exactly.
