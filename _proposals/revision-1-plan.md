# Paw Haus Veterinary Clinic: Revision 1 plan (2026-12-18)

**Source:** the owner's brief in chat, not client feedback: "improve the overall design, UI/UX… feel more personalized… don't stray too much from the original content… convince the client this is a high-end designer."

**Starting point.** This demo wasn't built by create-demo-webpage, so there is no DESIGN.md or PRODUCT.md. The live page's copy and real facts are kept. The look is the thing being revised: you asked for a design pass, so this plan proposes changing it. All copy stays in `src/data/clinic.ts` unless a row below says otherwise.

**What I saw at 1440 and 375:**
- The page is built on a reference from a grooming site. The code comments say "matching reference 'Bath & Trim'", and the burnt orange plus hand-drawn squiggles come from that reference, not from Paw Haus.
- The clinic's own brand is something else: deep teal **#2E4A47** with a copper ring and letters (**#C88B47**) in the logo, a sage storefront, arched windows and round port windows.
- The page has no motion except one pulsing dot.
- Every section opens with the same pill eyebrow.
- The phone page is **17,400 px** long.
- At 375 the page scrolls sideways (a blur blob in the trust banner causes it).
- Reviews show ★★★★★ ratings that Facebook never gave. Facebook "recommends" are not star ratings.

The idea behind every row below: **make it look like Paw Haus's own clinic, not a template.** That means the logo's teal and copper, the storefront's arch, and calm, clinic-grade motion.

## Part A: what you asked, turned into changes

| # | Brief said | What it means | Where | Kind | Planned change |
|---|---|---|---|---|---|
| 1 | "feel more personalized" | Use the clinic's own colours instead of the reference's orange | `global.css` tokens, every component | layout | New tokens: **teal-900 #1F362E** (dark sections and footer), **teal-700 #2E4A47** (main buttons, headings accents), **teal-500 #426762**, **copper #C88B47** (numbers, links, small marks, focus ring), **copper-soft #F6ECDF**. Cream #FAF9F6, stone card colours and ink stay. Terracotta is removed (see C1). Fonts stay: Playfair Display + Plus Jakarta Sans. |
| 2 | "personalized" | A brand shape instead of reflex decoration | Hero, trust, about, gallery photo frames | layout | **Arch-top frame** (top corners fully rounded, like the storefront windows) on the 3 hero/feature photos. The **logo's plus-cross** becomes a small copper mark before each section number. All 3 hand-drawn squiggles are removed. |
| 3 | "high-end… UI/UX" | A hero with one focal point and a clear action | `Hero.astro` | layout | Headline, subtitle and stats keep their words. At **1440**: the headline gets more air (about 5rem). Under it go two buttons: **Book a visit** (teal, solid) and **Call Makati 24/7** (outline, `tel:+639660753775`). Below those, the 3 stats as plain type split by hairlines, with count-up. On the right, the Pomeranian in an arch frame with a small floating card: live dot + "Open 24/7 · Makati & Malate". Removed: the random hedgehog oval and the big overlapping orange "Book a Visit" circle (it covers the photo on phones). At **375**: headline, subtitle, then the two buttons full width (44px+), the arch photo at 4:5, then the stats. |
| 4 | "overall design" | One section grammar for the whole page | All sections | layout | The 7 pill eyebrows become one style: `+ 01  Services` in copper small caps. Headings keep their words, with the same size and spacing in every section (96px top/bottom at 1440, 64px at 375, one container width). Backgrounds alternate cream / stone / teal so no two dark sections touch. |
| 5 | "UI/UX" | Services: less orange, shorter on phones | `ServicesBento.astro` | layout | Same 4 cards, same words, same modal. The featured "Exotic Pet Medicine" card turns **deep teal** instead of orange. Photo crops are made even. At **375** the 4 cards become a **swipe carousel** (library *Carousel: snap*, `data-carousel="snap"`, with dots). "Also available" becomes a compact 2×2 icon list instead of 4 tall cards. Hover: photo zoom plus the arrow sliding, kept. |
| 6 | "high-end" | Trust banner quieter and more premium | `TrustBanner.astro` | layout | The big orange block becomes a **deep teal band** with the same heading. The 4 pillars sit in a 4-column row (2×2 on phones) with copper line icons and hairline dividers instead of white boxes. The turtle photo goes in an arch frame. |
| 7 | "overall design" | About + package: make the price a moment | `AboutClinic.astro` | layout | Same copy. The accreditation card is restyled with the logo. The ₱1,500 package card gets a large copper price, a 2-column checklist and a teal "Inquire Package" button. The home-service card keeps its photo, in sage-soft. |
| 8 | "high-end" | Gallery: editorial instead of 6 equal boxes | `PatientGallery.astro` | layout | The same 6 photos and captions become a **mosaic** at 1440: 1 tall, 2 square, 1 wide, 2 square. The category pills become small captions under each photo. Photos reveal with *Clip reveal* (`data-clip="up"`). At 375: 2 columns, with the tall photo spanning both. |
| 9 | "UI/UX" | Reviews: fewer equal cards, no invented stars | `Reviews.astro` | layout | Yssabelle's review becomes one **large serif quote** with her name and "Cat Parent (Kyomi)". The other 5 go in a **snap carousel** with prev/next buttons. The ★★★★★ are removed (B3). Each card keeps "Recommends on Facebook". The header line "96% Recommend · 33+ Facebook Reviews" is kept. |
| 10 | "UI/UX" | Branches + booking: clearer, calmer | `BranchesAndBooking.astro` | layout | Same facts. Branch cards get a teal badge and copper icons. The form gets teal focus rings, 44px fields, the button in teal, and its empty, focus and sent states kept. Form behaviour is unchanged. |
| 11 | "overall design" | FAQ: less centred stacking | `FaqSection.astro` | layout | At **1440**: 2 columns. On the left, heading + "Message our team on Facebook" (sticky). On the right, the 6 questions with a smooth open. At 375: stacked as now. Same questions and answers. |
| 12 | "high-end" | Footer that signs off | `Footer.astro` | layout | Deep teal instead of near-black. A large "Paw Haus" wordmark line at the bottom (library *FooterWordmark* skeleton). Same links, addresses and badges. |
| 13 | "high-end" | It has to move (hard rule) | `src/motion/` (copied from `_library\animations`), `index.astro` | motion | 7 calm picks from the library, clinic mood (`motion-effects.md`): **Hero intro** (`data-intro`), **Hero photo: focus** (`data-intro-img="focus"`), **Scroll reveal** (`data-reveal`), **Word reveal** (`data-split`) on section headings, **Count-up** (`data-count`) on the 3 stats, **Carousel: snap** (services on phones, reviews), **Hide-on-scroll header** (`data-hide-on-scroll`). Plus `hovers.css` on buttons, cards and links, `:focus-visible` everywhere, and everything respecting `prefers-reduced-motion`. Installs `gsap` and `lenis`. |
| 14 | "UI/UX" | Header: 5 links + one action | `Navbar.astro` | layout | Menu cut to 5 links: Services, About, Patients, Reviews, Branches. FAQ moves to the footer menu. On the right, the phone number (from 1280px up) and a teal **Book a visit** button. On phones the menu opens as a full-height sheet with "Call Makati 24/7" and "Book a visit" at the bottom. |

**New words on the page** (everything else is the current copy): section numbers `01`–`07`, button "Call Makati 24/7" (already in the phone menu), "Recommends on Facebook" (replaces "Recommends").

## Part B: what follows from it (approve each)

| # | Change |
|---|---|
| B1 | Add `<meta name="robots" content="noindex">`. It is missing, and the hard rules require it on a demo. |
| B2 | Fix the sideways scroll at 375 (trust banner blur blob). |
| B3 | Remove the ★★★★★ from all 6 reviews: Facebook shows recommends, not star ratings, so the stars state a rating nobody gave. |
| B4 | Shorter phone page: about 17,400 px down to about 11,000 px, through the carousels and compact lists in rows 5 and 9. No content removed. |
| B5 | At the end, write `DESIGN.md`, `PRODUCT.md` and `HANDOFF-NOTES.md` so the next revision has a locked design (lesson from WCRIS). |
| B6 | Proper tab icon made from the logo with `tab-icon.mjs`, replacing the raw 843px JPG favicon. |

## Part C: questions

| # | Question | Recommended |
|---|---|---|
| C1 | Drop terracotta completely, or keep it only as the "Book" button colour? | **Drop it.** Teal and copper are the clinic's real colours, and orange next to copper looks muddy. |
| C2 | "improve the design and on pages": stay one page, or split into pages (Services, About, Branches)? | **One page.** It's a demo, and one page is a hard rule unless you say otherwise. |
| C3 | Mock first? A one-file HTML of the new hero + services in teal/copper before I build the rest. | **No mock.** The change is a restyle of sections that already exist, and you'll review it on the live preview. Say "mock" if you want to see the colours first. |
| C4 | `clinic-exterior.jpg` is a 3D **render** (it comes from a sheet titled "RENDERS – exterior"), but its alt text calls it the storefront. Keep it? | **Keep it.** Alt text becomes "Paw Haus storefront design", so the page doesn't claim it's a photo. |

## Part D: designer's notes (approve each)

| # | Note |
|---|---|
| D1 | **Phone action bar.** On phones, once the hero scrolls away, a slim bar fixed at the bottom: "Call 24/7" (tel link) and "Book a visit". It's an emergency-capable clinic, so the call should never be more than one tap away. Hidden at 1024px and up, where the header button does the job. |
| D2 | **Emergency line above the header.** A 32px teal strip: "Makati is open 24/7 for urgent care · +63 966 075 3775". The number is real and the words come from the existing FAQ and booking copy. It also tells the client in one second that this site understands their business. It scrolls away with the page. |

---

⏸ STOP 1: Please read the plan. Reply "go" to apply all of it, or tell me what to change: e.g. "skip 4", "3: use 'Masarap' instead", "B2 no", "D1 no", "no mock". I won't change anything until you say go.
