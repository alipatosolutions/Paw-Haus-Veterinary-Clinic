import { gsap } from 'gsap';

/**
 * data-rotate="fast|safe|on time": one word in a headline swaps through a list, and the line
 * stretches smoothly to fit each word. Write the first word as the text, so it reads fine without JS:
 *   <h1>Moving made <span data-rotate="easy|fast|safe">easy</span></h1>
 * data-rotate-mode="fade" = soft blur cross-fade (calm: spa, dental, clinics); default slides up (punchy).
 * data-rotate-every="2.4" seconds. Screen readers hear the first word only; it pauses off screen.
 * After "Text Rotate" and "Fade Through" on 21st.dev, rebuilt in GSAP.
 */
export function textRotate() {
  document.querySelectorAll<HTMLElement>('[data-rotate]').forEach((el) => {
    const words = (el.dataset.rotate || '').split('|').map((w) => w.trim()).filter(Boolean);
    if (words.length < 2) return;
    const fade = el.dataset.rotateMode === 'fade';
    const every = (parseFloat(el.dataset.rotateEvery || '') || 2.4) * 1000;

    const sr = document.createElement('span');
    sr.className = 'sr-only';
    sr.textContent = el.textContent?.trim() || words[0];
    el.textContent = '';
    el.classList.add('rotate');
    const strut = document.createElement('span'); // keeps the line height
    strut.className = 'rotate-strut';
    strut.setAttribute('aria-hidden', 'true');
    strut.textContent = ' ';
    el.append(sr, strut);

    const make = (w: string) => {
      const s = document.createElement('span');
      s.className = 'rotate-word';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = w;
      el.append(s);
      return s;
    };
    let i = 0;
    let cur = make(words[0]);
    el.style.width = `${cur.offsetWidth}px`;

    const step = () => {
      i = (i + 1) % words.length;
      const old = cur;
      cur = make(words[i]);
      gsap.to(el, { width: cur.offsetWidth, duration: .5, ease: 'power3.inOut', data: el });
      if (fade) {
        gsap.to(old, { opacity: 0, filter: 'blur(8px)', duration: .45, ease: 'power2.in', onComplete: () => old.remove() });
        gsap.fromTo(cur, { opacity: 0, filter: 'blur(8px)' }, { opacity: 1, filter: 'blur(0px)', duration: .6, delay: .25, ease: 'power2.out' });
      } else {
        gsap.to(old, { yPercent: -110, opacity: 0, duration: .5, ease: 'power3.in', onComplete: () => old.remove() });
        gsap.fromTo(cur, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .6, delay: .15, ease: 'power3.out' });
      }
    };

    let timer = 0, seen = false;
    const run = () => {
      clearInterval(timer);
      if (seen && !document.hidden) timer = window.setInterval(step, every);
    };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }).observe(el);
    document.addEventListener('visibilitychange', run);
    addEventListener('resize', () => { el.style.width = `${cur.offsetWidth}px`; });
  });
}
