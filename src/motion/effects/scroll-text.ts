import { gsap } from 'gsap';
import { splitWords } from './split';

/**
 * data-scroll-text: a paragraph starts dim and lights up word by word as you scroll through it
 * (scrubbed, so it follows the scroll both ways). Best on one big statement per page: the mission,
 * the "why us" line. 2025-26 trend ("scroll-lit text"). Text stays fully readable without JS.
 */
export function scrollText() {
  document.querySelectorAll<HTMLElement>('[data-scroll-text]').forEach((el) => {
    const words = splitWords(el);
    if (!words.length) return;
    gsap.fromTo(words, { opacity: .16 }, {
      opacity: 1, ease: 'none', stagger: .1,
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: .4 },
    });
  });
}
