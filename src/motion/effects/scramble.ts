/**
 * data-scramble: on enter (and on hover), letters shuffle through random characters, then settle left to right.
 * Short labels only (codes, prices, one-word links). Techy brands.
 */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+';
function run(el: HTMLElement) {
  const final = el.dataset.scrambleText || el.textContent || '';
  el.dataset.scrambleText = final;
  let frame = 0;
  const total = final.length * 3 + 8;
  const tick = () => {
    el.textContent = [...final].map((c, i) => (c === ' ' || frame / 3 > i ? c : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join('');
    if (++frame <= total) requestAnimationFrame(tick); else el.textContent = final;
  };
  tick();
}
export function scramble() {
  const els = document.querySelectorAll<HTMLElement>('[data-scramble]');
  if (!els.length) return;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { run(e.target as HTMLElement); io.unobserve(e.target); } }), { rootMargin: '0px 0px -10% 0px' });
  els.forEach((el) => {
    el.setAttribute('aria-label', el.textContent || '');
    io.observe(el);
    el.addEventListener('mouseenter', () => run(el));
  });
}
