import { gsap } from 'gsap';
import type { Ctx } from '../motion';

/**
 * Cursor badge: a small round label ("View", "Open", "3D") follows the pointer over cards. Mouse only.
 * Put one <div class="cursor-badge" data-cursor-badge aria-hidden="true"></div> in <body>,
 * then data-badge="View" on each card. From the 8mts and haligi demos.
 */
export function cursorBadge(ctx: Ctx) {
  const badge = document.querySelector<HTMLElement>('[data-cursor-badge]');
  if (!badge || !ctx.finePointer) return;
  const x = gsap.quickTo(badge, 'x', { duration: .35, ease: 'power3.out' });
  const y = gsap.quickTo(badge, 'y', { duration: .35, ease: 'power3.out' });
  document.querySelectorAll<HTMLElement>('[data-badge]').forEach((el) => {
    el.addEventListener('pointerenter', (e) => {
      gsap.set(badge, { x: e.clientX, y: e.clientY });
      badge.textContent = el.dataset.badge || 'View';
      badge.classList.add('is-on');
    });
    el.addEventListener('pointermove', (e) => { x(e.clientX); y(e.clientY); });
    el.addEventListener('pointerleave', () => badge.classList.remove('is-on'));
  });
}
