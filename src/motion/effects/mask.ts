import { gsap } from 'gsap';
import type { Ctx } from '../motion';

/**
 * data-mask: a big photo band opens from a narrow inset to full width with scroll (use once per page).
 * Inside it, data-mask-img drifts for depth. Give the band overflow:hidden and a radius.
 */
export function mask(ctx: Ctx) {
  document.querySelectorAll<HTMLElement>('[data-mask]').forEach((el) => {
    gsap.fromTo(el, { clipPath: ctx.isDesktop ? 'inset(0% 22% 0% 22% round 16px)' : 'inset(0% 8% 0% 8% round 16px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 16px)', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 90%', end: 'top 25%', scrub: .5 },
    });
    const img = el.querySelector('[data-mask-img]');
    if (img) gsap.fromTo(img, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
