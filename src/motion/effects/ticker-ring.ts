/**
 * data-ticker-ring="Book a visit · ": a line of small text runs around the edge of a button or badge,
 * like a ticker tape. The text is decoration (aria-hidden); the button's own label is what people read.
 *   <a class="btn" href="#book" data-ticker-ring="Free quote · Same week · ">Get a quote</a>
 * Leave about 20px of room around the button. --ring-gap (5px) sets the gap, --ring-speed (40) px/s.
 * Text colour = currentColor of the button's parent; font size via .tr-svg in motion.css.
 * Reduced motion: the ring is drawn but stands still. After "Ticker Ring CTA" on 21st.dev.
 */
const NS = 'http://www.w3.org/2000/svg';

export function tickerRing(reduced: boolean) {
  document.querySelectorAll<HTMLElement>('[data-ticker-ring]').forEach((el, idx) => {
    const phrase = el.dataset.tickerRing || '';
    if (!phrase.trim()) return;
    el.classList.add('ticker-ring');
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'tr-svg');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    const path = document.createElementNS(NS, 'path');
    const id = `tr-path-${idx}-${Math.random().toString(36).slice(2, 7)}`;
    path.setAttribute('id', id);
    path.setAttribute('fill', 'none');
    const text = document.createElementNS(NS, 'text');
    const tp = document.createElementNS(NS, 'textPath');
    tp.setAttribute('href', `#${id}`);
    text.append(tp);
    svg.append(path, text);
    el.append(svg);

    let seg = 0, offset = 0;
    const build = () => {
      const cs = getComputedStyle(el);
      const g = parseFloat(cs.getPropertyValue('--ring-gap')) || 5;
      const W = el.offsetWidth + g * 2, H = el.offsetHeight + g * 2;
      if (!W || !H) return;
      const r = Math.min(H / 2, W / 2, (parseFloat(cs.borderTopLeftRadius) || 0) + g);
      svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svg.style.width = `${W}px`; // inline, so a button's own "svg { width: 16px }" rule can't shrink it
      svg.style.height = `${H}px`;
      svg.style.left = svg.style.top = `${-g}px`;
      // clockwise, so letters sit on the outside
      path.setAttribute('d', `M${r},0 H${W - r} A${r},${r} 0 0 1 ${W},${r} V${H - r} A${r},${r} 0 0 1 ${W - r},${H} H${r} A${r},${r} 0 0 1 0,${H - r} V${r} A${r},${r} 0 0 1 ${r},0 Z`);
      const P = path.getTotalLength();
      text.removeAttribute('textLength');
      tp.textContent = phrase;
      const one = text.getComputedTextLength() || 1;
      const m = Math.max(1, Math.round(P / one));
      // twice round the ring, stretched so m phrases fit exactly once round: the loop has no seam
      tp.textContent = phrase.repeat(m * 2);
      text.setAttribute('textLength', String(P * 2));
      text.setAttribute('lengthAdjust', 'spacing');
      seg = P / m;
      tp.setAttribute('startOffset', String(offset = 0));
    };
    build();
    new ResizeObserver(build).observe(el);
    document.fonts?.ready.then(build);
    if (reduced) return;

    const speed = parseFloat(getComputedStyle(el).getPropertyValue('--ring-speed')) || 40;
    let seen = false, last = 0;
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(el);
    const frame = (t: number) => {
      const dt = last ? Math.min(64, t - last) : 0;
      last = t;
      if (seen && seg) {
        offset -= speed * dt / 1000;
        if (offset <= -seg) offset += seg;
        tp.setAttribute('startOffset', offset.toFixed(2));
      }
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  });
}
