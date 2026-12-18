import { gsap } from 'gsap';
import type { Ctx } from '../motion';

/** data-parallax="10": moves by that many yPercent across its section's scroll. Desktop only. */
export function parallax(ctx: Ctx) {
  if (!ctx.isDesktop) return;
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const amount = Number(el.dataset.parallax) || 10;
    const trigger = el.closest('section') || el;
    gsap.to(el, { yPercent: amount, ease: 'none', scrollTrigger: { trigger, start: 'top top', end: 'bottom top', scrub: true } });
  });
}
