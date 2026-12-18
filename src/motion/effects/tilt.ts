import { gsap } from 'gsap';
import type { Ctx } from '../motion';

/** data-tilt: a card turns slightly in 3D toward the pointer (max 6deg). Mouse only. Good for product and service cards. */
export function tilt(ctx: Ctx) {
  if (!ctx.finePointer) return;
  document.querySelectorAll<HTMLElement>('[data-tilt]').forEach((el) => {
    const max = Number(el.dataset.tilt) || 6;
    gsap.set(el, { transformPerspective: 900 });
    const rx = gsap.quickTo(el, 'rotationX', { duration: .6, ease: 'power3.out' });
    const ry = gsap.quickTo(el, 'rotationY', { duration: .6, ease: 'power3.out' });
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      ry(((e.clientX - r.left) / r.width - .5) * max * 2);
      rx(-((e.clientY - r.top) / r.height - .5) * max * 2);
    });
    el.addEventListener('pointerleave', () => { rx(0); ry(0); });
  });
}
