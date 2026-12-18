/**
 * data-morph: clicking a thumbnail grows it smoothly into a full-screen view (View Transitions API),
 * and it shrinks back into place on close. Escape or click closes. Browsers without View Transitions
 * (or reduced motion) just open and close instantly, so it always works.
 * <button data-morph data-morph-src="big.jpg" data-morph-alt="…"><img src="thumb.jpg" alt="…"></button>
 * Galleries, project grids, menus with dish photos, property photos.
 */
/** The largest file in an <img>'s srcset, so the big view isn't the thumbnail. */
export const largest = (img: HTMLImageElement) => {
  const best = (img.srcset || '').split(',').map((c) => c.trim().split(/\s+/)).filter((c) => /w$/.test(c[1] || ''))
    .sort((a, b) => parseInt(b[1]) - parseInt(a[1]))[0];
  return best?.[0] || img.currentSrc || img.src;
};

export function morph(reduced: boolean) {
  const triggers = [...document.querySelectorAll<HTMLElement>('[data-morph]')];
  if (!triggers.length) return;
  // Built on first open, so the page has no empty <img> until it's needed.
  const box = document.createElement('div');
  box.className = 'morph-box';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  const big = document.createElement('img');
  const closeBtn = document.createElement('button');
  closeBtn.className = 'morph-close';
  closeBtn.setAttribute('aria-label', 'Close');
  closeBtn.textContent = '×';
  box.append(big, closeBtn);
  let opener: HTMLElement | null = null;
  const vt = (fn: () => void) => {
    const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
    if (!reduced && d.startViewTransition) d.startViewTransition(fn); else fn();
  };
  const open = (t: HTMLElement) => {
    const thumb = t.querySelector('img');
    opener = t;
    if (!box.isConnected) document.body.append(box);
    big.src = t.dataset.morphSrc || (thumb ? largest(thumb) : '');
    big.alt = t.dataset.morphAlt || thumb?.alt || '';
    box.setAttribute('aria-label', big.alt || 'Photo');
    if (thumb) thumb.style.viewTransitionName = 'morph-photo';
    vt(() => {
      if (thumb) thumb.style.viewTransitionName = '';
      big.style.viewTransitionName = 'morph-photo';
      box.hidden = false;
      document.documentElement.classList.add('morph-open');
      closeBtn.focus({ preventScroll: true });
    });
  };
  const close = () => {
    if (box.hidden) return;
    const thumb = opener?.querySelector('img');
    vt(() => {
      big.style.viewTransitionName = '';
      if (thumb) thumb.style.viewTransitionName = 'morph-photo';
      box.hidden = true;
      document.documentElement.classList.remove('morph-open');
    });
    setTimeout(() => { if (thumb) thumb.style.viewTransitionName = ''; }, 600);
    opener?.focus({ preventScroll: true });
  };
  triggers.forEach((t) => t.addEventListener('click', (e) => { e.preventDefault(); open(t); }));
  box.addEventListener('click', close);
  addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
}
