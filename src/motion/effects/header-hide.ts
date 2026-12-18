/**
 * data-hide-on-scroll on a fixed or sticky header: it slides away while you scroll down to read, and
 * comes back the moment you scroll up. Always shown near the top, while it has keyboard focus, and
 * while the mobile menu is open (html.menu-open). Gives long pages more room on phones.
 *   <header class="site-header" data-hide-on-scroll>…</header>
 * Runs with reduced motion too (it just appears and disappears without sliding).
 * After the "hide on scroll" header pattern on 21st.dev.
 */
export function headerHide() {
  document.querySelectorAll<HTMLElement>('[data-hide-on-scroll]').forEach((h) => {
    let lastY = scrollY, queued = false;
    const update = () => {
      queued = false;
      const y = scrollY;
      const keep = y < h.offsetHeight * 2 || h.contains(document.activeElement)
        || document.documentElement.classList.contains('menu-open');
      if (keep) h.classList.remove('is-hidden');
      else if (y > lastY + 6) h.classList.add('is-hidden');
      else if (y < lastY - 6) h.classList.remove('is-hidden');
      if (Math.abs(y - lastY) > 6) lastY = y;
    };
    addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(update); } }, { passive: true });
    h.addEventListener('focusin', () => h.classList.remove('is-hidden'));
  });
}
