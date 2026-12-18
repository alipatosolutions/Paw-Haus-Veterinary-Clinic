import { gsap } from 'gsap';

/**
 * data-sign: a handwritten line (script font, tilted with CSS `rotate: -8deg`) slides in from the left
 * when it scrolls into view, like a signature. Use once per page. From the odm-sportswear demo.
 */
export function sign() {
  document.querySelectorAll<HTMLElement>('[data-sign]').forEach((el) => {
    gsap.from(el, { x: -14, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
}
