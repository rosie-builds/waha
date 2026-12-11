'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Brand from './Brand';
import { site } from '@/lib/data';

export default function Header({ lang, t, overlay = false }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname() || `/${lang}`;

  useEffect(() => {
    const setRibbon = () => {
      const el = document.querySelector('.demo-ribbon');
      if (el) document.documentElement.style.setProperty('--ribbon-h', `${el.offsetHeight}px`);
    };
    setRibbon();
    window.addEventListener('resize', setRibbon);
    return () => window.removeEventListener('resize', setRibbon);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  const other = lang === 'ar' ? 'en' : 'ar';
  const switched = pathname.replace(/^\/(ar|en)(?=\/|$)/, `/${other}`) || `/${other}`;
  const isHome = pathname === `/${lang}` || pathname === `/${lang}/`;
  const solid = !(overlay || isHome) || scrolled || open;

  const items = [
    { href: `/${lang}`, label: t.nav.home, exact: true },
    { href: `/${lang}/developments`, label: t.nav.developments },
    { href: `/${lang}/units`, label: t.nav.units },
    { href: `/${lang}/about`, label: t.nav.about },
    { href: `/${lang}/visit`, label: t.nav.visit },
    { href: `/${lang}/contact`, label: t.nav.contact },
  ];

  const isActive = (item) => {
    const base = `/${lang}`;
    if (item.exact) return pathname === base || pathname === `${base}/`;
    return pathname.startsWith(item.href);
  };

  return (
    <>
      <header className={`site-header ${solid ? 'site-header--solid' : 'site-header--over'}`}>
        <div className="wrap header-inner">
          <Link href={`/${lang}`} aria-label={lang === 'ar' ? 'واحة للتطوير العقاري' : 'Waha Developments'}>
            <Brand lang={lang} />
          </Link>

          <nav className="nav" aria-label={t.nav.menu}>
            {items.map((item) => (
              <Link key={item.href} href={item.href} aria-current={isActive(item) ? 'page' : undefined}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <a className="header-phone" href={`tel:${site.phoneHref}`} dir="ltr">
              {site.phone}
            </a>
            <Link className="lang-toggle" href={switched} hrefLang={other} aria-label={t.nav.langSwitch}>
              {t.nav.langSwitch}
            </Link>
            <button
              type="button"
              className="burger"
              aria-expanded={open}
              aria-controls="mobile-drawer"
              aria-label={open ? t.nav.close : t.nav.menu}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-drawer" className="drawer" data-open={open ? 'true' : 'false'} aria-hidden={open ? undefined : 'true'}>
        {items.map((item) => (
          <Link key={item.href} className="drawer-link" href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </Link>
        ))}
        <div className="drawer-foot">
          <a href={`tel:${site.phoneHref}`} dir="ltr">
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} dir="ltr">
            {site.email}
          </a>
          <span>{t.hours ?? ''}</span>
        </div>
      </div>
    </>
  );
}
