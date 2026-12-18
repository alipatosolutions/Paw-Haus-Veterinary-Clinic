import { gsap } from 'gsap';
import type { Ctx } from '../motion';

/** data-magnetic: a button leans toward the pointer and springs back. Mouse only. data-magnetic="0.3" sets pull. */
export function magnetic(ctx: Ctx) {
  if (!ctx.finePointer) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
    const pull = Number(el.dataset.magnetic) || .25;
    const x = gsap.quickTo(el, 'x', { duration: .5, ease: 'power3.out' });
    const y = gsap.quickTo(el, 'y', { duration: .5, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * pull);
      y((e.clientY - r.top - r.height / 2) * pull);
    });
    el.addEventListener('pointerleave', () => { gsap.to(el, { x: 0, y: 0, duration: .7, ease: 'elastic.out(1, .4)' }); });
  });
}
