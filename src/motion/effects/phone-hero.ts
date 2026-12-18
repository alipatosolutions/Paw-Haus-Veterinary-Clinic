import { gsap } from 'gsap';

/**
 * data-phone-hero on a section + data-phone on the device inside: the phone (or any screen) starts
 * tilted back like it's lying on a desk and stands up flat as you scroll (scrubbed).
 * Use the .phone mockup from motion.css, or any card/laptop shot.
 *   <section data-phone-hero> <h1>…</h1> <div class="phone" data-phone><img src="app.jpg" alt="…"></div> </section>
 * For booking apps, online ordering, member portals, a clinic's patient app. At the top of the page it
 * flattens over the first 60% of a screen of scrolling; lower down, as it reaches the middle.
 * After "Container Scroll Animation" / "Phone Scroll Hero" on 21st.dev, rebuilt with ScrollTrigger.
 */
export function phoneHero() {
  document.querySelectorAll<HTMLElement>('[data-phone-hero]').forEach((sec) => {
    const phone = sec.querySelector<HTMLElement>('[data-phone]');
    if (!phone) return;
    const atTop = sec.getBoundingClientRect().top + scrollY < innerHeight * .5;
    gsap.fromTo(phone, { rotateX: 38, yPercent: 18, scale: .86, transformPerspective: 1200, transformOrigin: '50% 100%' }, {
      rotateX: 0, yPercent: 0, scale: 1, ease: 'none',
      scrollTrigger: atTop
        ? { trigger: sec, start: 'top top', end: '+=60%', scrub: .4 }
        : { trigger: phone, start: 'top 90%', end: 'center 55%', scrub: .4 },
    });
  });
}
