import { gsap } from 'gsap';

/** data-progress: a thin bar (fixed at the top) that fills with page scroll. */
export function progress() {
  document.querySelectorAll<HTMLElement>('[data-progress]').forEach((bar) => {
    gsap.fromTo(bar, { scaleX: 0 }, { scaleX: 1, transformOrigin: 'left', ease: 'none',
      scrollTrigger: { trigger: document.documentElement, start: 'top top', end: 'bottom bottom', scrub: .3 } });
  });
}
