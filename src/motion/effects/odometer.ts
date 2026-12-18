import { gsap } from 'gsap';

/**
 * data-odometer: a number rolls into place digit by digit, like a slot machine or a car's odometer.
 * Write the real number as the text: <span data-odometer>1,500</span>. Commas, slashes and letters stay put.
 * Screen readers read the real text. Punchier than count-up; good for stats bands.
 */
export function odometer() {
  document.querySelectorAll<HTMLElement>('[data-odometer]').forEach((el) => {
    const text = el.textContent?.trim() || '';
    el.setAttribute('aria-label', text);
    el.textContent = '';
    el.classList.add('odo');
    const cols: { col: HTMLElement; d: number }[] = [];
    [...text].forEach((ch) => {
      if (!/\d/.test(ch)) { const s = document.createElement('span'); s.textContent = ch; s.setAttribute('aria-hidden', 'true'); el.append(s); return; }
      const win = document.createElement('span');
      win.className = 'odo-win';
      win.setAttribute('aria-hidden', 'true');
      const col = document.createElement('span');
      col.className = 'odo-col';
      col.textContent = '0123456789'.split('').join('\n');
      win.append(col);
      el.append(win);
      cols.push({ col, d: Number(ch) });
    });
    cols.forEach(({ col, d }, i) => {
      gsap.fromTo(col, { yPercent: 0 }, {
        yPercent: -d * 10, duration: 1.4 + i * .15, ease: 'power3.out', data: el,
        scrollTrigger: { trigger: el, start: 'top 90%', once: true },
      });
    });
  });
}
