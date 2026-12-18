import { gsap } from 'gsap';

/** After motion starts: anything on screen still hidden and not animating for ~3s gets shown. */
export function failsafe() {
  const stuck = new WeakMap<Element, number>();
  window.setInterval(() => {
    const vh = window.innerHeight;
    document.querySelectorAll<HTMLElement>('[data-reveal], [data-blur], .split-word > span').forEach((el) => {
      const r = el.getBoundingClientRect();
      const isWord = !el.matches('[data-reveal], [data-blur]');
      const hidden = isWord ? Math.abs(Number(gsap.getProperty(el, 'yPercent'))) > 50 : getComputedStyle(el).opacity === '0';
      if (r.top < vh && r.bottom > 0 && hidden && !gsap.isTweening(el)) {
        const n = (stuck.get(el) || 0) + 1;
        stuck.set(el, n);
        if (n >= 2) gsap.set(el, isWord ? { yPercent: 0 } : { opacity: 1, y: 0, filter: 'none' });
      } else stuck.delete(el);
    });
  }, 1500);
}
