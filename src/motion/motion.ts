/**
 * Demo motion core. Copy the whole `animations` folder to `src/motion/`, then in index.astro:
 *   <script>import { initMotion } from '../motion/motion'; initMotion();</script>
 * Every effect runs only if its data-attribute is on the page, so turning an effect on = adding the marker.
 * Content is never hidden without JS; reduced motion skips everything; a failsafe shows anything stuck.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { smooth } from './effects/smooth';
import { intro } from './effects/intro';
import { reveal } from './effects/reveal';
import { split } from './effects/split';
import { blurIn } from './effects/blur-in';
import { count } from './effects/count';
import { grow } from './effects/grow';
import { draw } from './effects/draw';
import { mask } from './effects/mask';
import { clipReveal } from './effects/clip-reveal';
import { parallax } from './effects/parallax';
import { typewriter } from './effects/typewriter';
import { scramble } from './effects/scramble';
import { magnetic } from './effects/magnetic';
import { tilt } from './effects/tilt';
import { spotlight } from './effects/spotlight';
import { stack } from './effects/stack';
import { hscroll } from './effects/hscroll';
import { progress } from './effects/progress';
import { cursorBadge } from './effects/cursor-badge';
import { heroImg } from './effects/hero-img';
import { sign } from './effects/sign';
import { marqueePause } from './effects/marquee-pause';
import { navDark } from './effects/nav-dark';
import { carousel } from './effects/carousel';
import { scrollText } from './effects/scroll-text';
import { zoomOut } from './effects/zoom-out';
import { odometer } from './effects/odometer';
import { velocity } from './effects/velocity';
import { imageTrail } from './effects/image-trail';
import { morph } from './effects/morph';
import { textRotate } from './effects/text-rotate';
import { slats } from './effects/slats';
import { timeline } from './effects/timeline';
import { countdown } from './effects/countdown';
import { zoomLens } from './effects/zoom-lens';
import { velocityMarquee } from './effects/velocity-marquee';
import { tickerRing } from './effects/ticker-ring';
import { phoneHero } from './effects/phone-hero';
import { headerHide } from './effects/header-hide';
import { failsafe } from './effects/failsafe';

declare global { interface Window { __motion?: boolean } }

export interface MotionOptions {
  /** Lenis smooth scroll (default true). */
  smooth?: boolean;
  /** Pixels to leave under a fixed header when jumping to #anchors (default 64). */
  headerOffset?: number;
}

export interface Ctx { isDesktop: boolean; finePointer: boolean }

export function initMotion(opts: MotionOptions = {}) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  navDark(); // colour and navigation, not decoration: these run even with reduced motion
  carousel(reduced);
  morph(reduced);
  countdown(reduced);
  tickerRing(reduced);
  headerHide();
  if (reduced) return;
  window.__motion = true;
  gsap.registerPlugin(ScrollTrigger);
  const ctx: Ctx = {
    isDesktop: matchMedia('(min-width: 901px)').matches,
    finePointer: matchMedia('(hover: hover) and (pointer: fine)').matches,
  };
  if (opts.smooth !== false) smooth(opts.headerOffset ?? 64);
  [intro, split, reveal, blurIn, count, grow, draw, mask, clipReveal, parallax, typewriter, scramble, magnetic, tilt, spotlight, stack, hscroll, progress, cursorBadge, heroImg, sign, marqueePause, scrollText, zoomOut, odometer, velocity, imageTrail,
    textRotate, slats, timeline, zoomLens, velocityMarquee, phoneHero]
    .forEach((fx) => fx(ctx));
  failsafe();
  document.documentElement.classList.add('motion-ready');
  window.addEventListener('load', () => ScrollTrigger.refresh());
}
