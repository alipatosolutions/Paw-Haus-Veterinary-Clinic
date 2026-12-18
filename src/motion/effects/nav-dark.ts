/**
 * Header over dark sections: while the header sits over any [data-nav-dark] section, <html> gets
 * .nav-on-dark, so CSS can switch the header to light text. Runs even with reduced motion (it's colour,
 * not movement). Header is [data-header] or the first <header>. From the 8mts demo.
 */
export function navDark() {
  const header = document.querySelector<HTMLElement>('[data-header]') ?? document.querySelector<HTMLElement>('header');
  const dark = [...document.querySelectorAll<HTMLElement>('[data-nav-dark]')];
  if (!header || !dark.length) return;
  const root = document.documentElement;
  let queued = false;
  const check = () => {
    queued = false;
    const mid = header.getBoundingClientRect().height / 2;
    root.classList.toggle('nav-on-dark', dark.some((s) => { const r = s.getBoundingClientRect(); return r.top <= mid && r.bottom >= mid; }));
  };
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(check); } }, { passive: true });
  addEventListener('resize', check);
  check();
}
