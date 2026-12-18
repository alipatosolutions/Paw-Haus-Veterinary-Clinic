import { largest } from './morph';

/**
 * data-zoom-lens: a round magnifier follows the mouse over a photo and shows it bigger, loaded from
 * the largest file in the srcset. Mouse only (phones just see the photo). Number = zoom (default 2.5).
 *   <div data-zoom-lens="2.5"><img src="…" srcset="…" alt="…"></div>
 * Products, menus, fabric, tiles, finishes, property details: anywhere people want a closer look.
 * After "Image Zoom" on 21st.dev, rebuilt in plain TS.
 */
export function zoomLens(ctx: { finePointer: boolean }) {
  if (!ctx.finePointer) return;
  document.querySelectorAll<HTMLElement>('[data-zoom-lens]').forEach((wrap) => {
    const img = wrap.querySelector('img');
    if (!img) return;
    const z = parseFloat(wrap.dataset.zoomLens || '') || 2.5;
    wrap.classList.add('zl');
    const lens = document.createElement('span');
    lens.className = 'zl-lens';
    lens.setAttribute('aria-hidden', 'true');
    wrap.append(lens);
    let loaded = false;
    wrap.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || !img.naturalWidth) return;
      if (!loaded) { lens.style.backgroundImage = `url("${largest(img)}")`; loaded = true; }
      const r = img.getBoundingClientRect();
      const w = wrap.getBoundingClientRect();
      const L = lens.offsetWidth;
      // object-fit: cover geometry, so the lens matches what you see
      const k = Math.max(r.width / img.naturalWidth, r.height / img.naturalHeight);
      const dw = img.naturalWidth * k, dh = img.naturalHeight * k;
      const ox = (r.width - dw) / 2, oy = (r.height - dh) / 2;
      const x = e.clientX - r.left, y = e.clientY - r.top;
      lens.style.backgroundSize = `${dw * z}px ${dh * z}px`;
      lens.style.backgroundPosition = `${-((x - ox) * z - L / 2)}px ${-((y - oy) * z - L / 2)}px`;
      lens.style.translate = `${e.clientX - w.left - L / 2}px ${e.clientY - w.top - L / 2}px`;
      wrap.classList.add('is-zooming');
    });
    wrap.addEventListener('pointerleave', () => wrap.classList.remove('is-zooming'));
  });
}
