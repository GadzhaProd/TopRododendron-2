'use client';
// Anchors on the homepage (mockup tools/fase1c.js): a link to a section of this page lands on its heading, clear of
// the fixed header, and moves the focus there. Also on arrival from another page with a hash in the address.

import { useEffect } from 'react';
import s from './AnchorScroll.module.css';

/** the header's fixed height with its inset (styles/tokens.css: --header-inset + --header-h) */
const HEADER = 68;

function scrollToSection(section: HTMLElement, behavior: ScrollBehavior) {
  const target = section.querySelector('h2') ?? section;
  const air = window.matchMedia('(min-width: 53.8125em)').matches ? 40 : 24;
  const y = target.getBoundingClientRect().top + window.scrollY - HEADER - air;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.scrollTo({ top: Math.max(0, y), behavior: reduced ? 'instant' : behavior });
  if (!section.hasAttribute('tabindex')) section.setAttribute('tabindex', '-1');
  section.classList.add(s.target);
  section.focus({ preventScroll: true });
}

const sectionFor = (hash: string) => {
  const id = decodeURIComponent(hash.slice(1));
  return id && id !== 'main' ? document.getElementById(id) : null;
};

export function AnchorScroll() {
  useEffect(() => {
    // capture phase: before next/link's own handler, which leaves a prevented click alone
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.('a[href*="#"]');
      if (!(a instanceof HTMLAnchorElement) || a.target === '_blank') return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname !== location.pathname) return;
      const section = sectionFor(url.hash);
      if (!section) return;
      e.preventDefault();
      if (url.hash !== location.hash) history.pushState(null, '', url.hash);
      // a frame later: a menu that closes on this click has given the page its scroll back
      requestAnimationFrame(() => scrollToSection(section, 'smooth'));
    };
    document.addEventListener('click', onClick, true);

    let frame = 0;
    const arrived = sectionFor(location.hash);
    if (arrived) frame = requestAnimationFrame(() => scrollToSection(arrived, 'instant'));

    return () => {
      document.removeEventListener('click', onClick, true);
      cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
