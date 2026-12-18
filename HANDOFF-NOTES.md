# Paw Haus Veterinary Clinic: hand-off notes

Demo site (Astro 5 + Tailwind 4), one page, `noindex`. Run with `npm run dev` (port 4321).

## Revision 1 (2026-12-18): owner's design pass
Source: the owner's brief ("improve the overall design, UI/UX… more personalized… don't stray from the original content"), not client feedback. Plan: [`_proposals/revision-1-plan.md`](_proposals/revision-1-plan.md). The owner approved everything with "go": C1 drop terracotta, C2 stay one page, C3 no mock, C4 keep the render with new alt text.

| # | Asked | Done |
|---|---|---|
| 1 | Personalized colours | Logo teal + copper tokens; terracotta and ochre removed |
| 2 | Brand shape | Arch frames (hero, trust), plus-cross section marks; squiggles removed |
| 3 | Hero | Two CTAs (Book / Call 24/7), count-up stats, arch photo, Open 24/7 card; hedgehog oval and orange circle removed |
| 4 | Section grammar | `Eyebrow` 01–06, `.wrap` / `.sec` / `.h2` everywhere, cream/stone/pine order |
| 5 | Services | Teal featured card; library snap carousel on phones; compact "Also available" list |
| 6 | Trust | Pine band, 4 pillars in a row with copper icons, arch photo |
| 7 | About + package | ₱1,500 is the large moment; teal buttons; home-service card in sage |
| 8 | Gallery | 12-column mosaic with clip reveal; captions over a gradient |
| 9 | Reviews | Featured large quote + snap carousel; stars removed |
| 10 | Branches + booking | Brand badge/icons, 48px fields, teal focus, pine urgent box with copper Call button |
| 11 | FAQ | Sticky heading column + accordion with smooth open at 1024px and up |
| 12 | Footer | Pine, fitted "Paw Haus" wordmark (library FooterWordmark) |
| 13 | Motion | 7 library picks + hovers (see DESIGN.md) |
| 14 | Header | 5 links + Book button, hide-on-scroll, full-height phone menu |
| B1–B6 | Fixes | noindex added; 375 overflow fixed; stars removed; tab icons from logo; DESIGN/PRODUCT/HANDOFF written |
| D1 | Phone action bar | Call 24/7 + Book, after the hero, hidden near booking and footer |
| D2 | Emergency strip | Pine strip above the header with the Makati 24/7 number |

**Phone page length:** 17,449 px → about 14,550 px. The plan aimed for about 11,000. Getting closer would mean cutting content, which the brief ruled out.

**Designer's-review fixes:**
- `hovers.css` moved into `layer(components)`, because its `.btn { display }` was beating Tailwind's `hidden` (this caused the 375 overflow).
- Trust photo arch was being overridden by `.frame` radius.
- Gallery caption labels made lighter for contrast.
- Featured quote made smaller on phones.
- Footer wordmark no longer clipped; social buttons no longer wrap.
- `figcaption` nesting fixed in reviews.

**Independent recheck fixes:** no star in the hero pill; "Open 24/7 · Makati branch" (Malate isn't 24/7); services carousel prev/next buttons; trust pillars in a 4-column row; watermark removed; SVG footer wordmark; review card hovers; clip-reveal failsafe; CREDITS.md. Details in QA-REPORT.md.

**Owner follow-up (2026-12-18):** the gallery's lead tile is now a looping, muted 8 s clip from the clinic's own Facebook reel (a vet holding a sphynx cat). It plays only on screen and shows a still poster when motion is reduced. It replaces the hedgehog photo there; the hedgehog still appears in the services X-ray card. The reel's other 3 seconds of AI-generated frames were left out.

### Still waiting on the client
- Nothing new. Real photos of the built storefront would replace the 3D render in About.

### Not site changes
- None.

## Sample content to replace
- `clinic-exterior.jpg` is a design render, not a photo of the finished storefront.
