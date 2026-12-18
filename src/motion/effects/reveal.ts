import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** data-reveal: fades and rises as it enters; neighbours stagger. Needs motion.css (.js [data-reveal]). */
export function reveal() {
  if (!document.querySelector('[data-reveal]')) return;
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    once: true,
    onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: .8, stagger: .08, ease: 'expo.out', overwrite: true }),
  });
}
