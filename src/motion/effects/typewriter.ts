import { gsap } from 'gsap';

/**
 * data-type: text types itself in, in page order, starting after the intro.
 * Group them with data-type-group on a parent; data-type-done="text" on an element inside the group
 * swaps its text when typing ends (e.g. a status "On the way" → "Delivered").
 */
export function typewriter() {
  document.querySelectorAll<HTMLElement>('[data-type-group]').forEach((group) => {
    let t = Number(group.dataset.typeGroup) || 1.2;
    group.querySelectorAll<HTMLElement>('[data-type]').forEach((el) => {
      const full = el.textContent || '';
      el.style.minHeight = `${el.offsetHeight}px`;
      el.textContent = '';
      const s = { n: 0 };
      const dur = Math.max(.35, full.length * .028);
      gsap.to(s, { n: full.length, duration: dur, delay: t, ease: 'none', data: el,
        onUpdate: () => { el.textContent = full.slice(0, Math.round(s.n)); },
        onComplete: () => { el.textContent = full; el.dispatchEvent(new CustomEvent('typed', { bubbles: true })); } });
      t += dur + .05;
    });
    gsap.delayedCall(t + .5, () => group.querySelectorAll<HTMLElement>('[data-type-done]').forEach((el) => { el.textContent = el.dataset.typeDone || el.textContent; }));
  });
}
