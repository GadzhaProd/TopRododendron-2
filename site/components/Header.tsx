'use client';
// The header (DESIGN.md, Header): a frosted paper pill, fixed, 56 px high, 12 px from the top.
// From 1100 px: logo, five menu items in the true centre, the compact "Bestellen" and the cart.
// Below 1100 px: logo, a round phone button, the cart (from 600 px; on the phone it is a row of the menu and its count
// stands on the menu button) and the menu button; the menu drops down under a full-width bar, and the header slides away
// on the way down the page (back on any move up).
// "Bestellen" in the header appears once the page's own hero button ([data-hero-cta]) has scrolled under the header;
// pages without one show it at once.

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { cartCopy } from '@/content/shop';
import { header as copy, heroCtaRoutes, logo, mainNav, noOrderRoutes, phone } from '@/content/site';
import { cartDrawer, useCart } from '@/lib/cart';
import { Button } from './Button';
import { CartIcon, PhoneIcon, WhatsAppIcon } from './icons';
import s from './Header.module.css';

function countWords(plants: number, bags: number) {
  return [plants ? cartCopy.plants(plants) : '', bags ? cartCopy.bags(bags) : ''].filter(Boolean).join(', ');
}

export function Header() {
  const pathname = usePathname();
  const { plants, bags, count } = useCart();
  // closed → open → closing (the panel fades out) → closed
  const [menu, setMenu] = useState<'closed' | 'open' | 'closing'>('closed');
  const [away, setAway] = useState(false);
  const [ctaGone, setCtaGone] = useState(false);
  const [prevPath, setPrevPath] = useState(pathname);
  const headRef = useRef<HTMLElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const menuOpenRef = useRef(false);
  const awayRef = useRef(false);
  const words = countWords(plants, bags);
  const menuOpen = menu === 'open';
  const hasHeroCta = heroCtaRoutes.includes(pathname);
  const orderOn = !hasHeroCta || ctaGone;
  // the checkout leads nowhere else
  const cleanPathname = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
  const noOrder = noOrderRoutes.some(route => route.replace(/\/$/, '') === cleanPathname);

  // a new page: the menu closed, the header back, the hero button not yet passed
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setMenu('closed');
    setAway(false);
    setCtaGone(false);
  }

  const openMenu = () => {
    menuOpenRef.current = true;
    awayRef.current = false;
    setAway(false);
    setMenu('open');
  };
  const closeMenu = useCallback((focusButton = false) => {
    if (!menuOpenRef.current) return;
    menuOpenRef.current = false;
    setMenu('closing');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setTimeout(() => setMenu(m => (m === 'closing' ? 'closed' : m)), reduce ? 0 : 350);
    if (focusButton) menuBtnRef.current?.focus();
  }, []);

  // scroll lock while the phone menu is open
  useEffect(() => {
    document.documentElement.classList.toggle('menu-locked', menuOpen);
    return () => document.documentElement.classList.remove('menu-locked');
  }, [menuOpen]);

  // the wide layout has no menu: close it when the window grows
  useEffect(() => {
    const mq = matchMedia('(min-width: 68.75em)');
    const on = () => {
      if (mq.matches) closeMenu();
    };
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [closeMenu]);

  // Escape and the focus trap of the open menu
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu(true);
        return;
      }
      if (e.key !== 'Tab' || !headRef.current) return;
      const f = Array.from(headRef.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')).filter(
        x => x.offsetParent !== null,
      );
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen, closeMenu]);

  // slide away on the way down (phone layout only; the CSS ignores the class from 1100 px)
  useEffect(() => {
    let lastY = window.scrollY;
    let turnY = lastY;
    let waiting = false;
    const apply = () => {
      waiting = false;
      const y = window.scrollY;
      const head = headRef.current;
      const focusInside = !!head && head.contains(document.activeElement);
      if (y < lastY) {
        turnY = y;
        awayRef.current = false;
      } else if (y > lastY) {
        if (awayRef.current) turnY = y;
        else if (y - turnY > 8 && y > 160 && !menuOpenRef.current && !focusInside) awayRef.current = true;
      }
      lastY = y;
      setAway(awayRef.current);
    };
    const onScroll = () => {
      if (!waiting) {
        waiting = true;
        requestAnimationFrame(apply);
      }
    };
    // focus inside the header brings it back
    const onFocus = () => {
      awayRef.current = false;
      turnY = window.scrollY;
      setAway(false);
    };
    const head = headRef.current;
    window.addEventListener('scroll', onScroll, { passive: true });
    head?.addEventListener('focusin', onFocus);
    return () => {
      window.removeEventListener('scroll', onScroll);
      head?.removeEventListener('focusin', onFocus);
    };
  }, []);

  // the header's "Bestellen" waits until the page's own hero button ([data-hero-cta]) has gone under the header
  useEffect(() => {
    if (!hasHeroCta) return;
    const cta = document.querySelector('[data-hero-cta]');
    if (!cta || !('IntersectionObserver' in window)) return;
    let io: IntersectionObserver | null = null;
    const watch = () => {
      io?.disconnect();
      const h = headRef.current?.getBoundingClientRect().bottom ?? 68;
      io = new IntersectionObserver(
        es => es.forEach(en => setCtaGone(!en.isIntersecting && en.boundingClientRect.top < h)),
        { rootMargin: `-${Math.round(h)}px 0px 0px 0px` },
      );
      io.observe(cta);
    };
    watch();
    window.addEventListener('resize', watch);
    return () => {
      io?.disconnect();
      window.removeEventListener('resize', watch);
    };
  }, [hasHeroCta, pathname]);

  const isCurrent = (href: string) => (href === '/' ? pathname === '/' : !href.includes('#') && cleanPathname.startsWith(href.replace(/\/$/, '')));
  const badge = count > 99 ? '99+' : String(count);

  return (
    <header ref={headRef} className={[s.header, away ? s.away : '', menuOpen ? s.menuOpen : ''].join(' ')}>
      <div className={s.bar}>
        <Link href="/" className={s.home} aria-label={copy.homeLabel} onClick={() => closeMenu()}>
          <Image className={s.logo} src={logo.header.src} alt="" width={logo.header.width} height={logo.header.height} priority unoptimized />
        </Link>

        <nav className={s.nav} aria-label={copy.navLabel}>
          {mainNav.map(item => (
            <Link key={item.href} href={item.href} className={s.navLink} aria-current={isCurrent(item.href) ? 'page' : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className={s.actions}>
          <a className={s.tel} href={phone.call.href} aria-label={copy.callLabel}>
            <PhoneIcon size={17} />
            <span className={s.telText}>{phone.call.display}</span>
          </a>
          {noOrder ? null : (
            <div className={[s.orderSlot, orderOn ? s.orderOn : ''].join(' ')}>
              <div className={s.orderIn}>
                <Button href={copy.order.href} variant="compact" tabIndex={orderOn ? undefined : -1} aria-hidden={orderOn ? undefined : true}>
                  {copy.order.label}
                </Button>
              </div>
            </div>
          )}
          {/* the visible number is part of the name (WCAG 2.5.3): with plants and bags the badge shows their sum, above 99 it says 99+ */}
          <button
            type="button"
            className={s.cart}
            aria-haspopup="dialog"
            aria-controls="winkelwagen"
            aria-label={`${copy.cart.label}, ${!count ? copy.cart.empty : (plants && bags) || count > 99 ? `${badge}: ${words}` : words}`}
            onClick={e => {
              closeMenu();
              cartDrawer.open(e.currentTarget);
            }}
          >
            <CartIcon />
            {count ? <span className={[s.count, s.onEdge].join(' ')}>{badge}</span> : null}
          </button>
          <button
            ref={menuBtnRef}
            type="button"
            className={s.menuBtn}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => (menuOpen ? closeMenu() : openMenu())}
          >
            <span className={s.line} />
            <span className={s.line} />
            {/* the name is text, not an aria-label: the count is part of it only where the button shows it */}
            <span className="sr-only">
              {menuOpen ? copy.menu.close : copy.menu.open}
              {count && !menuOpen ? <span className={s.menuCount}>{copy.menu.count(count)}</span> : null}
            </span>
            {count ? (
              <b className={[s.count, s.onEdge, s.menuCount].join(' ')} aria-hidden="true">
                {badge}
              </b>
            ) : null}
          </button>
        </div>
      </div>

      {menu !== 'closed' ? <div className={s.menuBg} onClick={() => closeMenu()} aria-hidden="true" /> : null}
      <div className={s.menu} id="mobile-menu" hidden={menu === 'closed'}>
        <nav className={s.menuNav} aria-label={copy.menu.label}>
          {mainNav
            .filter(item => item.label !== 'Contact')
            .map(item => (
              <Link key={item.href} href={item.href} onClick={() => closeMenu()} aria-current={isCurrent(item.href) ? 'page' : undefined}>
                {item.label}
              </Link>
            ))}
          <button
            type="button"
            className={s.menuCart}
            aria-haspopup="dialog"
            aria-controls="winkelwagen"
            onClick={() => {
              closeMenu();
              cartDrawer.open(menuBtnRef.current);
            }}
          >
            {copy.cart.label}
            <span>
              <CartIcon />
              <i>{count ? words : copy.cart.empty}</i>
            </span>
          </button>
        </nav>
        <div className={s.menuActs}>
          {noOrder ? null : (
            <Button href={copy.order.href} variant="primary" className={s.menuCta} onClick={() => closeMenu()}>
              {copy.order.label}
            </Button>
          )}
          <Button href={phone.call.href} variant="outline" icon={<PhoneIcon />}>
            {phone.call.label}
          </Button>
          <Button href={phone.whatsapp.href} variant="outline" icon={<WhatsAppIcon />}>
            {phone.whatsapp.label}
          </Button>
        </div>
      </div>
    </header>
  );
}
