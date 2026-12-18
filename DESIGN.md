# Paw Haus Veterinary Clinic: DESIGN (locked after Revision 1, 2026-12-18)

**Idea:** the clinic's own identity, not a template. The logo's deep teal and copper ring, the storefront's arched windows, the logo's plus-cross. It should feel calm, clinic-grade and warm. Trust comes first, so motion stays quiet.

## Tokens (`src/styles/global.css` `@theme`)
| Token | Value | Use |
|---|---|---|
| cream | #FAF9F6 | page background |
| stone-card / stone-deep | #F1EFEA / #E8E4DC | alternate sections, card fill, photo placeholder |
| pine | #1F362E | dark bands (trust, emergency strip, urgent box), footer |
| brand | #2E4A47 | logo teal: main buttons, italic heading accents, featured card |
| brand-mid | #426762 | secondary teal |
| copper | #C88B47 | logo copper: marks, numbers on dark, focus ring, copper buttons on dark |
| copper-ink | #8A5A22 | copper for small text on light (eyebrows, labels) |
| copper-soft | #F6ECDF | icon chips, avatars |
| sage / sage-soft | #4E6E6A / #EAF1EF | home-service card, "24/7 ward" label |
| ink / ink-muted / hairline | #1D1A17 / #5C564F / #E6E1D8 | text, dividers |

Terracotta and ochre were removed in Revision 1 (owner approved, C1).

## Type
- Playfair Display 500 for headings. Each section heading puts one phrase in *italic 400 teal*, or copper on dark.
- Plus Jakarta Sans for body and UI.
- `.h2` uses `clamp(2.1rem, 1.5rem + 2.4vw, 3.25rem)`, line-height 1.06.
- `.lede` is 1–1.0625rem, line-height 1.7, max 34rem.
- `.eyebrow` is 0.72rem, 700 weight, 0.18em tracking, uppercase, copper-ink.

## Section grammar
- `.wrap` is a 72rem container with 1.25rem / 2rem side padding.
- `.sec` gives 4rem vertical padding on phones and 6rem from 1024px.
- Section opener: `<Eyebrow num="0N" label="…">` (plus-cross · number · rule · label), then `.h2` with `data-split`.
- Background order: hero (cream + stone arch shape) → services (cream) → trust (pine) → about (cream) → gallery (stone) → reviews (cream) → branches (stone) → FAQ (cream) → footer (pine). Two dark sections never touch.
- **Arch frame** `.arch`: `border-radius: 50% 50% 1.5rem 1.5rem / 32% 32% 1.5rem 1.5rem`, for tall photos only (hero, trust). A copper outline arch offset by 16–24px adds depth instead of a drop shadow.
- Radii: cards 1.5–2rem, photos `--radius-media` 1.5rem, controls fully round.
- Buttons: `.btn` plus one of `.btn-brand` (primary), `.btn-line` (secondary), `.btn-copper` (on dark), with `.btn-sm` for compact. Minimum height 44–48px.
- Fields: `.field` and `.label`, with a teal focus ring.

## Sections
1. Emergency strip (D2): pine, live dot, Makati number.
2. Header: sticky, `data-hide-on-scroll`, 5 links, Book a visit button, full-height phone menu.
3. Hero `#top`: two-line headline, two CTAs, count-up stats, arch photo, "Open 24/7" card and "96% recommend" pill.
4. 01 Services `#services`: bento at 768px and up, library snap carousel below 768px, "Also available" list, detail modal.
5. Trust band: pine. Heading and line on the left, arch photo on the right, then the 4 pillars in a full-width row (4 columns with dividers at 1024px and up, 2×2 on phones).
6. 02 About `#about`: storefront render, accreditation card, languages and licences, ₱1,500 package card, home-service card.
7. 03 Gallery `#gallery`: the lead tile is a looping client reel clip (`data-gallery-video`, plays only while on screen); 12-column mosaic with 13.5rem rows at 1024px and up, 2-column mosaic on phones, captions over a pine gradient.
8. 04 Reviews `#reviews`: one large featured quote, then the other 5 in a snap carousel with prev/next. No stars (Facebook gives recommends, not ratings).
9. 05 Branches `#branches` + booking `#book`: branch cards, urgent box, form that writes a Messenger message.
10. 06 FAQ `#faq`: sticky heading column and accordion at 1024px and up.
11. Footer: pine, link columns, and a "Paw Haus" wordmark as SVG text (`textLength=1000`, so it always fits; copper at 20%).
12. Phone action bar (D1): Call 24/7 + Book a visit, shown after the hero and hidden near the booking form and footer.

## Motion (library `src/motion`, 7 picks)
Hero intro (`data-intro-lines`, `data-intro`) · Hero photo: focus (`data-intro-img="focus"`) · Scroll reveal (`data-reveal`) · Word reveal (`data-split`) · Clip reveal (`data-clip="up"`: storefront and gallery) · Count-up (`data-count`) · Carousel: snap (services on phones, reviews) · Hide-on-scroll header. Plus the live dot (`.pulse-dot`) and `hovers.css` (`.btn`, `.btn-sweep`, `.lift`, `.frame`, `.tlink`, `.nudge`, `.row-shift`, `.spin-x`). Lenis smooth scroll. Everything respects `prefers-reduced-motion`. `[data-clip]` also has a CSS failsafe (`.js.revealed-all`).

CSS note: `hovers.css` is imported into `layer(components)` so Tailwind utilities (`hidden`, `sm:inline-flex`) still win. Component refinements in `global.css` are unlayered.
