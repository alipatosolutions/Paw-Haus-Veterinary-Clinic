import { gsap } from 'gsap';
import type { Ctx } from '../motion';

/**
 * data-trail: moving the mouse across this area leaves a trail of photos that pop in and fade away.
 * Put hidden source images inside: <div data-trail><img data-trail-img src=… alt="" hidden>…</div>.
 * Agency-style hero or gallery teaser (studios, travel, food, fashion). Mouse only; phones see the area as is.
 */
export function imageTrail(ctx: Ctx) {
  if (!ctx.finePointer) return;
  document.querySelectorAll<HTMLElement>('[data-trail]').forEach((area) => {
    const srcs = [...area.querySelectorAll<HTMLImageElement>('[data-trail-img]')].map((i) => i.currentSrc || i.src);
    if (!srcs.length) return;
    let n = 0, lx = 0, ly = 0, z = 1;
    const gap = Number(area.dataset.trail) || 90; // px of mouse travel between photos
    area.addEventListener('pointermove', (e) => {
      if (Math.hypot(e.clientX - lx, e.clientY - ly) < gap) return;
      lx = e.clientX; ly = e.clientY;
      const r = area.getBoundingClientRect();
      const img = document.createElement('img');
      img.src = srcs[n++ % srcs.length];
      img.alt = '';
      img.className = 'trail-img';
      img.style.left = `${e.clientX - r.left}px`;
      img.style.top = `${e.clientY - r.top}px`;
      img.style.zIndex = String(z++);
      area.append(img);
      gsap.timeline({ onComplete: () => img.remove() })
        .fromTo(img, { scale: .4, opacity: 0, rotate: gsap.utils.random(-12, 12) }, { scale: 1, opacity: 1, duration: .35, ease: 'back.out(1.8)' })
        .to(img, { scale: .8, opacity: 0, y: 30, duration: .6, ease: 'power2.in' }, '+=.45');
    });
  });
}
