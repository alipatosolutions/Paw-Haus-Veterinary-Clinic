import { gsap } from 'gsap';

/** data-blur: comes into focus (blur 12px → 0) while rising. Softer than reveal; good for calm, premium brands. */
export function blurIn() {
  document.querySelectorAll<HTMLElement>('[data-blur]').forEach((el) => {
    gsap.from(el, { filter: 'blur(12px)', opacity: 0, y: 20, duration: 1.1, ease: 'expo.out', clearProps: 'filter', scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
}
