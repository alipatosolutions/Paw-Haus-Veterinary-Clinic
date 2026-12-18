import { gsap } from 'gsap';
import type { Ctx } from '../motion';

/** data-grow: a line (a thin div) grows with scroll; horizontal on desktop, vertical on phones. */
export function grow(ctx: Ctx) {
  document.querySelectorAll<HTMLElement>('[data-grow]').forEach((el) => {
    gsap.fromTo(el, ctx.isDesktop ? { scaleX: 0 } : { scaleY: 0 }, {
      scaleX: 1, scaleY: 1, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top 80%', end: ctx.isDesktop ? 'top 40%' : 'bottom 60%', scrub: .6 },
    });
  });
}
