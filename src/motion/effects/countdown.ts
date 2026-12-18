import { gsap } from 'gsap';

/**
 * data-countdown="2027-01-15T09:00": days, hours, minutes and seconds to a date, each digit card
 * flipping as it changes. For openings, promos, events, enrolment deadlines.
 *   <p data-countdown="2027-01-15T09:00+08:00" data-countdown-done="We're open!">Opens 15 January</p>
 * Keep a plain sentence inside: it shows without JS and comes back if the date is wrong.
 * When time runs out it shows data-countdown-done (or the sentence). Reduced motion: no flip, still counts.
 * After "Flip Countdown" on 21st.dev, rebuilt in plain TS + GSAP.
 */
export function countdown(reduced: boolean) {
  document.querySelectorAll<HTMLElement>('[data-countdown]').forEach((el) => {
    const end = Date.parse(el.dataset.countdown || '');
    if (Number.isNaN(end)) return;
    const fallback = el.textContent?.trim() || '';
    const done = () => { el.textContent = el.dataset.countdownDone || fallback; el.classList.remove('cd'); };
    if (end <= Date.now()) { done(); return; }

    const units: [string, number][] = [['days', 86400], ['hours', 3600], ['min', 60], ['sec', 1]];
    el.textContent = '';
    el.classList.add('cd');
    el.setAttribute('role', 'timer');
    el.setAttribute('aria-label', fallback);
    const cards = units.map(([label]) => {
      const u = document.createElement('span');
      u.className = 'cd-unit';
      u.setAttribute('aria-hidden', 'true');
      const card = document.createElement('b');
      card.className = 'cd-card';
      const small = document.createElement('small');
      small.textContent = label;
      u.append(card, small);
      el.append(u);
      return card;
    });

    let timer = 0;
    const tick = () => {
      let left = Math.max(0, Math.round((end - Date.now()) / 1000));
      if (!left) { clearInterval(timer); done(); return; }
      units.forEach(([, size], i) => {
        const v = Math.floor(left / size);
        left -= v * size;
        const text = String(v).padStart(2, '0');
        const card = cards[i];
        if (card.textContent === text) return;
        const first = !card.textContent;
        card.textContent = text;
        if (!reduced && !first) gsap.fromTo(card, { rotateX: -90, opacity: .2 }, { rotateX: 0, opacity: 1, duration: .5, ease: 'back.out(2)', transformPerspective: 300 });
      });
    };
    tick();
    timer = window.setInterval(tick, 1000);
  });
}
