import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * data-timeline on an <ol>: a vertical line fills as you scroll down the list, and each item
 * lights up when the line reaches it. For history ("since 1998"), project phases, how a job runs.
 *   <ol data-timeline> <li><b>2009</b> Started with one truck</li> … </ol>
 * The look (dot, line colour) is in motion.css under .tl; without JS it's a plain list with a full line.
 * After "Timeline" (scroll-progress) on 21st.dev, rebuilt with ScrollTrigger.
 */
export function timeline() {
  document.querySelectorAll<HTMLElement>('[data-timeline]').forEach((list) => {
    list.classList.add('tl');
    gsap.fromTo(list, { '--tl': 0 }, {
      '--tl': 1, ease: 'none',
      scrollTrigger: { trigger: list, start: 'top 70%', end: 'bottom 70%', scrub: .3 },
    });
    list.querySelectorAll<HTMLElement>(':scope > li').forEach((li) => {
      ScrollTrigger.create({ trigger: li, start: 'top 70%', toggleClass: 'is-on' });
    });
  });
}
