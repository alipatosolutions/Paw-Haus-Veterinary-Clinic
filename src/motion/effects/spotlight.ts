import type { Ctx } from '../motion';

/**
 * data-spotlight: sets --mx/--my on the element as the pointer moves, for a soft light that follows the cursor.
 * Style it in the component, e.g.
 *   [data-spotlight] { background: radial-gradient(400px circle at var(--mx,50%) var(--my,50%), rgb(255 255 255 / .06), transparent 60%), var(--card); }
 * Keep it subtle (≤ 8% white); it is lighting, not a glow.
 */
export function spotlight(ctx: Ctx) {
  if (!ctx.finePointer) return;
  document.querySelectorAll<HTMLElement>('[data-spotlight]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    });
  });
}
