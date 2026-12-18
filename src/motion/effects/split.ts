import { gsap } from 'gsap';

/** Wrap each word in a mask, keeping inline children (<em>, <a>) intact. Sets aria-label with the full text. */
export function splitWords(el: HTMLElement) {
  if (el.dataset.splitDone) return [];
  el.dataset.splitDone = '1';
  el.setAttribute('aria-label', el.textContent?.replace(/\s+/g, ' ').trim() || '');
  const words: HTMLElement[] = [];
  const walk = (node: Node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        (child.textContent || '').split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const outer = document.createElement('span');
          outer.className = 'split-word';
          outer.setAttribute('aria-hidden', 'true');
          const inner = document.createElement('span');
          inner.textContent = part;
          outer.appendChild(inner);
          frag.appendChild(outer);
          words.push(inner);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE) walk(child);
    });
  };
  walk(el);
  return words;
}

/** data-split: heading words mask up on scroll. data-split="chars" flips letters instead (kinetic type). */
export function split() {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    const words = splitWords(el);
    const st = { trigger: el, start: 'top 85%', once: true };
    if (el.dataset.split === 'chars') {
      const chars: HTMLElement[] = [];
      words.forEach((w) => {
        const t = w.textContent || '';
        w.textContent = '';
        [...t].forEach((c) => { const s = document.createElement('span'); s.textContent = c; s.style.display = 'inline-block'; w.appendChild(s); chars.push(s); });
      });
      gsap.from(chars, { yPercent: 120, rotateX: -80, opacity: 0, duration: .8, stagger: .018, ease: 'back.out(1.6)', scrollTrigger: st });
    } else {
      gsap.from(words, { yPercent: 115, duration: .9, stagger: .045, ease: 'expo.out', scrollTrigger: st });
    }
  });
}
