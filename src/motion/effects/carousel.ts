import { gsap } from 'gsap';

/**
 * Carousels. One marker, eight behaviours: data-carousel="snap | focus | fade | thumbs | drag | deck | coverflow | fan".
 * Needs carousel.css. Runs even with reduced motion (it's navigation), just without autoplay or flings.
 *
 * <div class="carousel" data-carousel="snap" aria-label="Our rooms">
 *   <div class="carousel-track" data-carousel-track> <div>slide</div> <div>slide</div> … </div>
 *   <button class="carousel-btn" data-carousel-prev aria-label="Previous">‹</button>
 *   <button class="carousel-btn" data-carousel-next aria-label="Next">›</button>
 *   <div class="carousel-dots" data-carousel-dots></div>          ← dots are made for you
 * </div>
 *
 *   snap    swipe or scroll; slides click into place. Prev/next + dots. Cards, packages, reviews.
 *   focus   the centre slide is full size, neighbours shrink and dim. Featured items, rooms, products.
 *   fade    one slide at a time, cross-fades with a slow zoom; autoplay (data-interval="5" seconds, 0 = off),
 *           pauses on hover, focus and off screen. Hero slideshows, testimonials.
 *   thumbs  like fade, no autoplay, with a thumbnail strip: put <div data-carousel-thumbs><button>…</button>…</div>
 *           (one button per slide). Property listings, product photos, room galleries.
 *   drag    free row you grab and throw with the mouse (momentum); touch scrolls natively. Galleries, logos, menus.
 *   deck    stacked cards; next flings the top card to the back. Swipe works too. Playful: offers, team, steps.
 *   coverflow  3D row: centre slide faces you, side slides turn away in depth. Click a side slide, swipe, or
 *              use the arrows. Portfolios, albums, product range, car models. (After "Cover Flow", 21st.dev)
 *   fan     cards spread like a hand of playing cards around the centre one. Click, swipe or arrows.
 *           Playful: team, menu picks, offers, styles. (After "Fan Gallery", 21st.dev)
 *   coverflow and fan start on the middle slide; set data-start="0" to start on the first.
 * Without JS every type is a plain scrollable row, so nothing is ever hidden.
 */
type Api = { index: () => number; go: (i: number) => void; wraps: boolean; ends?: () => [boolean, boolean] };

export function carousel(reduced = matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.querySelectorAll<HTMLElement>('[data-carousel]').forEach((root) => {
    const mode = root.dataset.carousel || 'snap';
    const track = root.querySelector<HTMLElement>('[data-carousel-track]');
    if (!track) return;
    const slides = [...track.children] as HTMLElement[];
    if (!slides.length) return;
    const n = slides.length;
    root.classList.add('is-ready');
    root.setAttribute('aria-roledescription', 'carousel');
    slides.forEach((s, i) => {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      if (!s.hasAttribute('aria-label')) s.setAttribute('aria-label', `${i + 1} of ${n}`);
    });

    const prev = root.querySelector<HTMLButtonElement>('[data-carousel-prev]');
    const next = root.querySelector<HTMLButtonElement>('[data-carousel-next]');
    const dotsBox = root.querySelector<HTMLElement>('[data-carousel-dots]');
    let dots = [...root.querySelectorAll<HTMLButtonElement>('[data-carousel-thumbs] button')];
    if (!dots.length && dotsBox) {
      dots = slides.map((_, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'carousel-dot';
        b.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dotsBox.append(b);
        return b;
      });
    }

    const listeners: ((i: number) => void)[] = [];
    const changed = (i: number) => listeners.forEach((f) => f(i));
    const api: Api = mode === 'fade' || mode === 'thumbs' ? fader(root, slides, reduced, mode === 'fade', changed)
      : mode === 'deck' ? decker(track, slides, reduced, changed)
      : mode === 'coverflow' || mode === 'fan' ? positional(root, track, slides, changed)
      : scroller(track, slides, mode, reduced, changed);

    const sync = (i: number) => {
      dots.forEach((d, j) => d.setAttribute('aria-current', String(i === j)));
      if (api.wraps || !api.ends) return;
      const [atStart, atEnd] = api.ends();
      if (prev) prev.disabled = atStart;
      if (next) next.disabled = atEnd;
    };
    listeners.push(sync);
    prev?.addEventListener('click', () => api.go(api.index() - 1));
    next?.addEventListener('click', () => api.go(api.index() + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => api.go(i)));
    root.addEventListener('keydown', (e) => {
      if (e.target === track) return; // the track scrolls itself with arrow keys
      if (e.key === 'ArrowRight') { api.go(api.index() + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { api.go(api.index() - 1); e.preventDefault(); }
    });
    sync(api.index());
  });
}

/* snap, focus, drag: a native scroll row */
function scroller(track: HTMLElement, slides: HTMLElement[], mode: string, reduced: boolean, changed: (i: number) => void): Api {
  const max = () => track.scrollWidth - track.clientWidth;
  const target = (i: number) => {
    const s = slides[i];
    const raw = mode === 'focus' ? s.offsetLeft + s.offsetWidth / 2 - track.clientWidth / 2 : s.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft);
    return Math.max(0, Math.min(max(), raw));
  };
  const nearest = () => {
    let best = 0, bd = Infinity;
    slides.forEach((_, i) => { const d = Math.abs(target(i) - track.scrollLeft); if (d < bd - 1) { bd = d; best = i; } });
    return best;
  };
  let cur = 0;
  const focus = () => {
    if (mode !== 'focus') return;
    const mid = track.scrollLeft + track.clientWidth / 2;
    slides.forEach((s) => s.style.setProperty('--f', Math.min(1, Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid) / s.offsetWidth).toFixed(3)));
  };
  let queued = false;
  track.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; cur = nearest(); focus(); changed(cur); });
  }, { passive: true });
  addEventListener('resize', () => { focus(); changed(cur); });
  focus();

  if (mode === 'drag') dragToScroll(track, reduced);

  return {
    index: () => cur,
    go: (i) => track.scrollTo({ left: target(Math.max(0, Math.min(slides.length - 1, i))), behavior: reduced ? 'auto' : 'smooth' }),
    wraps: false,
    ends: () => [track.scrollLeft <= 2, track.scrollLeft >= max() - 2],
  };
}

/* drag: grab with the mouse, throw with momentum; a drag never counts as a click */
function dragToScroll(track: HTMLElement, reduced: boolean) {
  let down = false, moved = 0, startX = 0, startLeft = 0, lastX = 0, lastT = 0, v = 0;
  let glide: gsap.core.Tween | null = null;
  track.addEventListener('dragstart', (e) => e.preventDefault());
  track.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    glide?.kill();
    down = true; moved = 0; v = 0;
    startX = lastX = e.clientX; startLeft = track.scrollLeft; lastT = performance.now();
    track.classList.add('is-dragging');
  });
  addEventListener('pointermove', (e) => {
    if (!down) return;
    const now = performance.now();
    v = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX; lastT = now;
    moved = Math.max(moved, Math.abs(e.clientX - startX));
    track.scrollLeft = startLeft - (e.clientX - startX);
  });
  addEventListener('pointerup', () => {
    if (!down) return;
    down = false;
    track.classList.remove('is-dragging');
    if (!reduced && Math.abs(v) > .05) glide = gsap.to(track, { scrollLeft: track.scrollLeft - v * 320, duration: .9, ease: 'power3.out' });
  });
  track.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
}

/* fade, thumbs: slides stacked in one cell, the active one shown */
function fader(root: HTMLElement, slides: HTMLElement[], reduced: boolean, auto: boolean, changed: (i: number) => void): Api {
  let cur = 0;
  const show = () => slides.forEach((s, i) => {
    s.classList.toggle('is-active', i === cur);
    s.inert = i !== cur;
  });
  show();
  const sec = Number(root.dataset.interval ?? 5);
  let timer = 0, hover = false, away = false;
  const go = (i: number) => {
    cur = (i + slides.length) % slides.length;
    show();
    changed(cur);
    restart();
  };
  const restart = () => {
    clearInterval(timer);
    if (!auto || reduced || !sec || hover || away || document.hidden) return;
    timer = window.setInterval(() => go(cur + 1), sec * 1000);
  };
  root.addEventListener('pointerenter', () => { hover = true; restart(); });
  root.addEventListener('pointerleave', () => { hover = false; restart(); });
  root.addEventListener('focusin', () => { hover = true; restart(); });
  root.addEventListener('focusout', () => { hover = false; restart(); });
  new IntersectionObserver(([e]) => { away = !e.isIntersecting; restart(); }).observe(root);
  document.addEventListener('visibilitychange', restart);
  restart();
  return { index: () => cur, go, wraps: true };
}

/* deck: cards stacked with depth; next flings the top card to the back */
function decker(track: HTMLElement, slides: HTMLElement[], reduced: boolean, changed: (i: number) => void): Api {
  const n = slides.length;
  let cur = 0, busy = false;
  const layout = () => slides.forEach((s, i) => {
    const d = (i - cur + n) % n;
    s.style.setProperty('--d', String(d));
    s.style.zIndex = String(n - d);
    s.classList.toggle('is-hidden', d > 2);
    s.inert = d !== 0;
  });
  layout();
  const go = (i: number) => {
    if (busy) return;
    const forward = i > cur || (cur === n - 1 && i === 0);
    const top = slides[cur];
    cur = (i + n) % n;
    changed(cur);
    if (reduced) { layout(); return; }
    busy = true;
    if (forward) {
      gsap.timeline({ onComplete: () => { gsap.set(top, { clearProps: 'transform' }); busy = false; } })
        .to(top, { xPercent: 115, rotate: 9, duration: .32, ease: 'power2.in' })
        .add(layout)
        .to(top, { xPercent: 0, rotate: 0, duration: .45, ease: 'power3.out' });
    } else {
      layout();
      gsap.from(slides[cur], { xPercent: -115, rotate: -9, duration: .45, ease: 'power3.out', clearProps: 'transform', onComplete: () => { busy = false; } });
    }
  };
  let x0 = 0;
  track.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
  track.addEventListener('pointerup', (e) => {
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 50) go(dx < 0 ? cur + 1 : cur - 1);
  });
  return { index: () => cur, go, wraps: true };
}

/* coverflow, fan: slides stacked in one cell, each placed by CSS from its distance --d to the active one */
function positional(root: HTMLElement, track: HTMLElement, slides: HTMLElement[], changed: (i: number) => void): Api {
  const n = slides.length;
  let cur = Math.max(0, Math.min(n - 1, Number(root.dataset.start ?? Math.floor((n - 1) / 2))));
  const far = root.dataset.carousel === 'fan' ? 2 : 3; // how many slides show on each side
  const focusables = slides.map((s) => [...s.querySelectorAll<HTMLElement>('a, button, input, select, textarea, [tabindex]')]);
  const layout = () => slides.forEach((s, i) => {
    const d = i - cur;
    s.style.setProperty('--d', String(d));
    s.style.setProperty('--ad', String(Math.abs(d)));
    s.style.setProperty('--s', String(Math.sign(d)));
    s.style.zIndex = String(100 - Math.abs(d));
    s.classList.toggle('is-active', d === 0);
    s.classList.toggle('is-hidden', Math.abs(d) > far);
    s.setAttribute('aria-hidden', String(d !== 0));
    focusables[i].forEach((f) => (d ? f.setAttribute('tabindex', '-1') : f.removeAttribute('tabindex')));
  });
  const go = (i: number) => {
    cur = Math.max(0, Math.min(n - 1, i));
    layout();
    changed(cur);
  };
  layout();
  // click a side slide to bring it to the centre; a swipe never counts as a click
  let x0 = 0, swiped = false;
  track.addEventListener('pointerdown', (e) => { x0 = e.clientX; swiped = false; });
  track.addEventListener('pointerup', (e) => {
    const dx = e.clientX - x0;
    if (Math.abs(dx) > 40) { swiped = true; go(dx < 0 ? cur + 1 : cur - 1); }
  });
  track.addEventListener('click', (e) => {
    const i = slides.findIndex((s) => s.contains(e.target as Node));
    if (swiped || (i >= 0 && i !== cur)) { e.preventDefault(); e.stopPropagation(); }
    if (!swiped && i >= 0 && i !== cur) go(i);
  }, true);
  track.addEventListener('dragstart', (e) => e.preventDefault());
  return { index: () => cur, go, wraps: false, ends: () => [cur === 0, cur === n - 1] };
}
