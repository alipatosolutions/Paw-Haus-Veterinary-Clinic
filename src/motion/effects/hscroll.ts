import { gsap } from 'gsap';
import type { Ctx } from '../motion';

/**
 * data-hscroll on a section with one child track (data-hscroll-track): the section pins and the track
 * slides sideways as you scroll down (galleries, process steps, projects). Desktop only; phones scroll the
 * track natively (give it overflow-x:auto under 900px).
 */
export function hscroll(ctx: Ctx) {
  if (!ctx.isDesktop) return;
  document.querySelectorAll<HTMLElement>('[data-hscroll]').forEach((section) => {
    const track = section.querySelector<HTMLElement>('[data-hscroll-track]');
    if (!track) return;
    const dist = () => track.scrollWidth - section.clientWidth;
    gsap.to(track, { x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: section, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: .6, invalidateOnRefresh: true } });
  });
}
