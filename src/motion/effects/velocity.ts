import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * data-velocity: things lean (skew) with scroll speed and settle when you stop. Feels physical.
 * Good on big marquee type, photo rows, giant headlines. data-velocity="0.5" softens it. Desktop feels best.
 */
export function velocity() {
  const els = [...document.querySelectorAll<HTMLElement>('[data-velocity]')];
  if (!els.length) return;
  const setters = els.map((el) => ({ k: Number(el.dataset.velocity) || 1, set: gsap.quickTo(el, 'skewY', { duration: .5, ease: 'power3.out' }) }));
  const clamp = gsap.utils.clamp(-8, 8);
  ScrollTrigger.create({
    onUpdate: (self) => {
      const skew = clamp(self.getVelocity() / -260);
      setters.forEach((s) => s.set(skew * s.k));
    },
  });
  ScrollTrigger.addEventListener('scrollEnd', () => setters.forEach((s) => s.set(0)));
}
