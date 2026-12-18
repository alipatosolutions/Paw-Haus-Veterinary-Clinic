/**
 * Polite marquee: any .marquee stops while off screen (saves battery) and while a card inside has
 * keyboard focus (CSS). Add data-marquee-toggle on a <button> inside the marquee for a Pause / Play
 * button (needed when the marquee holds reviews people read). From the Dental-Heights reviews loop.
 */
export function marqueePause() {
  document.querySelectorAll<HTMLElement>('.marquee').forEach((m) => {
    new IntersectionObserver(([e]) => m.classList.toggle('is-away', !e.isIntersecting)).observe(m);
    const btn = m.querySelector<HTMLButtonElement>('[data-marquee-toggle]');
    btn?.addEventListener('click', () => {
      const paused = m.classList.toggle('is-paused');
      btn.setAttribute('aria-pressed', String(paused));
      btn.textContent = paused ? 'Play' : 'Pause';
    });
  });
}
