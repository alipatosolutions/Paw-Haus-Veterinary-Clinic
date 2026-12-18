import { gsap } from 'gsap';

/**
 * data-count="1500": number runs up to its value. The real text stays in the HTML and is restored at the end.
 * data-format="time" → 12:00, "slash" → 24/7, default → 1,500.
 */
export function count() {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const fmt = el.dataset.format;
    const final = el.textContent;
    const s = { v: 0 };
    gsap.to(s, {
      v: end, duration: 1.6, data: el, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      onUpdate: () => {
        const v = Math.round(s.v);
        el.textContent = fmt === 'time' ? `${String(v).padStart(2, '0')}:00` : fmt === 'slash' ? `${v}/7` : v.toLocaleString('en-US');
      },
      onComplete: () => { el.textContent = final; },
    });
  });
}
