import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * data-velocity-marquee="60" on a .marquee: the loop speeds up when you scroll fast and follows your
 * scroll direction, then eases back to its own pace (60 = px per second; negative = runs the other way).
 * Same markup as the CSS marquee (items twice inside .marquee-track); without JS the CSS loop runs.
 * Pauses on hover, focus, off screen, and with the marquee's Pause button. Big type bands, logo rows.
 * After "Scroll Velocity Text" on 21st.dev, rebuilt with the GSAP ticker.
 */
export function velocityMarquee() {
  document.querySelectorAll<HTMLElement>('.marquee[data-velocity-marquee]').forEach((m) => {
    const track = m.querySelector<HTMLElement>('.marquee-track');
    if (!track) return;
    m.classList.add('is-js');
    const base = Number(m.dataset.velocityMarquee) || 60;
    let x = 0, dir = 1, boost = 0, hover = false, away = false;
    ScrollTrigger.create({
      trigger: m, start: 'top bottom', end: 'bottom top',
      onUpdate: (self) => {
        const v = self.getVelocity();
        boost = Math.min(Math.abs(v) / 3, 1400);
        dir = v < 0 ? -1 : 1;
      },
    });
    m.addEventListener('pointerenter', () => { hover = true; });
    m.addEventListener('pointerleave', () => { hover = false; });
    m.addEventListener('focusin', () => { hover = true; });
    m.addEventListener('focusout', () => { hover = false; });
    new IntersectionObserver(([e]) => { away = !e.isIntersecting; }).observe(m);
    gsap.ticker.add((_t, dt) => {
      if (hover || away || m.classList.contains('is-paused')) return;
      boost *= .93;
      const half = track.scrollWidth / 2;
      if (!half) return;
      x -= (Math.abs(base) + boost) * Math.sign(base) * dir * (dt / 1000);
      x = ((x % half) - half) % half; // keep it in (-half, 0]
      track.style.transform = `translate3d(${x}px,0,0)`;
    });
  });
}
