import { gsap } from 'gsap';

/**
 * data-draw: SVG paths sketch themselves (routes, plans, signatures, icons).
 * Put data-draw on <path>s; they draw when their <svg> enters, staggered.
 * data-draw-pop on small marks (dots, pins) pops them in after the lines.
 */
export function draw() {
  const svgs = new Set<SVGSVGElement>();
  document.querySelectorAll<SVGPathElement>('[data-draw]').forEach((p) => {
    const len = p.getTotalLength();
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    if (p.ownerSVGElement) svgs.add(p.ownerSVGElement);
  });
  svgs.forEach((svg) => {
    const st = { trigger: svg, start: 'top 75%', once: true };
    gsap.to(svg.querySelectorAll('[data-draw]'), { strokeDashoffset: 0, duration: 1.4, stagger: .12, ease: 'power2.inOut', scrollTrigger: st });
    const pops = svg.querySelectorAll('[data-draw-pop]');
    if (pops.length) gsap.from(pops, { scale: 0, transformOrigin: 'center', opacity: 0, duration: .5, stagger: .12, delay: .6, ease: 'back.out(2)', scrollTrigger: st });
  });
}
