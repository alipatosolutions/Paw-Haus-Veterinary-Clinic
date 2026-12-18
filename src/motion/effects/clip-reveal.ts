import { gsap } from 'gsap';

/**
 * data-clip="up|left|right": a photo wipes in from one side once (not scrubbed), image settling from 1.15 scale.
 * Put it on the photo frame (overflow hidden); the <img> inside scales.
 */
export function clipReveal() {
  const from: Record<string, string> = { up: 'inset(100% 0 0 0)', left: 'inset(0 100% 0 0)', right: 'inset(0 0 0 100%)' };
  document.querySelectorAll<HTMLElement>('[data-clip]').forEach((el) => {
    const st = { trigger: el, start: 'top 85%', once: true };
    gsap.fromTo(el, { clipPath: from[el.dataset.clip || 'up'] || from.up }, { clipPath: 'inset(0 0 0 0)', duration: 1.2, ease: 'expo.inOut', scrollTrigger: st });
    const img = el.querySelector('img');
    if (img) gsap.from(img, { scale: 1.15, duration: 1.6, ease: 'expo.out', scrollTrigger: st });
  });
}
