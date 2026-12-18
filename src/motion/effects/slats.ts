import { gsap } from 'gsap';

/**
 * data-slats: a hero photo splits into vertical strips that slide apart as you scroll (pinned),
 * showing a second photo underneath. Strips leave from the centre out. Strong opener for
 * before/after: construction, renovation, cleaning, auto detailing, salons.
 *   <section data-slats="6" class="slats-hero">
 *     <img data-slats-back src="after.jpg" alt="After">
 *     <img data-slats-front src="before.jpg" alt="Before">
 *     <div class="slats-copy">…headline…</div>
 *   </section>
 * Number = how many strips (default 6). Without JS or with reduced motion you see the front photo.
 * After "Slat Shutter Hero" on 21st.dev, rebuilt with GSAP ScrollTrigger.
 */
export function slats() {
  document.querySelectorAll<HTMLElement>('[data-slats]').forEach((sec) => {
    const front = sec.querySelector<HTMLImageElement>('img[data-slats-front]');
    if (!front) return;
    const n = Math.max(2, Number(sec.dataset.slats) || 6);
    const wrap = document.createElement('div');
    wrap.className = 'slats';
    wrap.setAttribute('aria-hidden', 'true');
    const strips: HTMLElement[] = [];
    for (let i = 0; i < n; i++) {
      const s = document.createElement('div');
      s.className = 'slat';
      s.style.left = `${(i / n) * 100}%`;
      s.style.width = `${100 / n + .2}%`; // a hair wider, so no seams show
      const img = front.cloneNode() as HTMLImageElement;
      img.removeAttribute('data-slats-front');
      img.alt = '';
      img.style.width = `${n * 100}%`;
      img.style.left = `${-i * 100}%`;
      s.append(img);
      wrap.append(s);
      strips.push(s);
    }
    front.after(wrap);
    front.style.visibility = 'hidden';

    const mid = (n - 1) / 2;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: sec, start: 'top top', end: '+=100%', scrub: .5, pin: true },
    });
    strips.forEach((s, i) => {
      tl.to(s, { yPercent: i % 2 ? 105 : -105, ease: 'power2.in', duration: 1 }, Math.abs(i - mid) * .12);
    });
  });
}
