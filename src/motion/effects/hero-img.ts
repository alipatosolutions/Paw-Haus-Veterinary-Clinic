import { gsap } from 'gsap';

/**
 * Hero photo entrance on load. Put on the hero <img> (or its frame):
 *   data-intro-img="lamp"   starts dim and grey, warms up like lights coming on (moody: bars, salons, studios)
 *   data-intro-img="focus"  starts slightly zoomed and faded, settles into place (calm: clinics, hotels)
 * From the Mankey-Mouze (lamp) and Smile-Precision / odm (focus, unzoom) demos.
 */
export function heroImg() {
  document.querySelectorAll<HTMLElement>('[data-intro-img]').forEach((el) => {
    if (el.dataset.introImg === 'lamp') {
      gsap.from(el, { filter: 'brightness(.28) saturate(.4)', duration: 2.2, ease: 'power2.out', clearProps: 'filter' });
    } else {
      gsap.from(el, { scale: 1.08, opacity: 0, duration: 1.8, ease: 'expo.out', clearProps: 'transform,opacity' });
    }
  });
}
