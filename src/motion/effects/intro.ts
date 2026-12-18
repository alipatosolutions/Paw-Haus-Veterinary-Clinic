import { gsap } from 'gsap';

/**
 * Hero entrance on load. Markers:
 *   data-intro-rail      thin lines that draw down (scaleY)
 *   data-intro-lines     a heading whose children are <span class="split-line"><span>…</span></span>; lines mask up
 *   data-intro="n"       anything else; rises in order of n (1, 2, 3…)
 */
export function intro() {
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  const rails = document.querySelectorAll('[data-intro-rail]');
  if (rails.length) tl.from(rails, { scaleY: 0, transformOrigin: 'top', duration: 1.1, stagger: .08, ease: 'power3.inOut' }, 0);
  const lines = document.querySelectorAll('[data-intro-lines] .split-line > span');
  if (lines.length) tl.from(lines, { yPercent: 110, duration: 1, stagger: .1 }, .2);
  const items = [...document.querySelectorAll<HTMLElement>('[data-intro]')]
    .sort((a, b) => Number(a.dataset.intro) - Number(b.dataset.intro));
  items.forEach((el, i) => tl.from(el, { y: 24, opacity: 0, duration: .9 }, .55 + i * .12));
}
