import { gsap } from 'gsap';
import type { Ctx } from '../motion';

/**
 * data-stack on a list; its direct children become sticky cards that pile up as you scroll,
 * each earlier card shrinking and dimming a little. Desktop only (phones get a normal list).
 * Needs in CSS: [data-stack] > * { position: sticky; top: calc(100px + var(--i) * 16px); }
 */
export function stack(ctx: Ctx) {
  if (!ctx.isDesktop) return;
  document.querySelectorAll<HTMLElement>('[data-stack]').forEach((list) => {
    const cards = [...list.children] as HTMLElement[];
    cards.forEach((card, i) => {
      card.style.setProperty('--i', String(i));
      if (i === cards.length - 1) return;
      gsap.to(card, { scale: .94, opacity: .55, ease: 'none',
        scrollTrigger: { trigger: cards[i + 1], start: 'top 80%', end: 'top 20%', scrub: true } });
    });
  });
}
