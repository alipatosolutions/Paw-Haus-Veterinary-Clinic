import { gsap } from 'gsap';

/**
 * Corner radius of the card: CSS var --zo-radius on :root (default 28px; 0 for square brands).
 * data-zoom-out: a full-width photo that shrinks into a rounded card as you scroll past it, while the
 * photo inside drifts. Reads as "stepping back" from the hero. Put it on the frame; the <img> inside
 * should cover it (object-fit: cover). data-zoom-out="in" does the reverse (card grows to full width).
 */
export function zoomOut() {
  document.querySelectorAll<HTMLElement>('[data-zoom-out]').forEach((el) => {
    const r = getComputedStyle(document.documentElement).getPropertyValue('--zo-radius').trim() || '28px';
    const card = `inset(5% 6% 5% 6% round ${r})`, full = 'inset(0% 0% 0% 0% round 0px)';
    const grow = el.dataset.zoomOut === 'in';
    gsap.fromTo(el, { clipPath: grow ? card : full }, {
      clipPath: grow ? full : card, ease: 'none',
      scrollTrigger: { trigger: el, start: grow ? 'top 85%' : 'top 30%', end: grow ? 'top 25%' : 'bottom 20%', scrub: .5 },
    });
    const img = el.querySelector('img');
    if (img) gsap.fromTo(img, { scale: grow ? 1.15 : 1 }, { scale: grow ? 1 : 1.12, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}
