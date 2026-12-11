'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './icon';
import { labels } from '@/lib/site-data';

const PHONE_HREF = 'tel:+983145836047';
const EMAIL_HREF = 'mailto:Info@joupangas.ir';

export function SiteHeader({ locale }) {
  const t = labels[locale];
  const path = usePathname() || `/${locale}`;
  const alternate = path.replace(/^\/(fa|en)/, locale === 'fa' ? '/en' : '/fa');
  const isFa = locale === 'fa';
  const headerRef = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  const productGroups = [
    {
      title: isFa ? 'مشعل‌های صنعتی' : 'Industrial burners',
      note: isFa ? 'راهکارهای احتراق برای خطوط تولید' : 'Combustion for production lines',
      links: [
        ['industrial-burners', isFa ? 'مشعل‌های صنعتی' : 'Industrial burners'],
        ['atmospheric-burners', isFa ? 'مشعل‌های اتمسفریک' : 'Atmospheric burners'],
      ],
    },
    {
      title: isFa ? 'مشعل‌های بویلری' : 'Boiler burners',
      note: isFa ? 'برای بخار، آب گرم و روغن داغ' : 'For steam, hot water and thermal oil',
      links: [
        ['boiler-burners', isFa ? 'مشعل‌های بویلری' : 'Boiler burners'],
        ['hot-air-generators', isFa ? 'مولدهای هوای گرم' : 'Hot-air generators'],
      ],
    },
    {
      title: isFa ? 'تجهیزات و سیستم‌ها' : 'Equipment & systems',
      note: isFa ? 'تجهیزات جانبی و زیرساخت گاز' : 'Auxiliary equipment and gas infrastructure',
      links: [
        ['air-equipment', isFa ? 'دمنده، مکنده و پروانه' : 'Blowers, exhausters & impellers'],
        ['gas-systems', isFa ? 'خطوط و ایستگاه‌های گاز' : 'Gas trains & pressure stations'],
      ],
    },
  ];

  const nav = [
    { key: 'home', href: `/${locale}` },
    { key: 'products', href: `/${locale}/products`, dropdown: true },
    { key: 'industries', href: `/${locale}/industries` },
    { key: 'projects', href: `/${locale}/projects` },
    { key: 'resources', href: `/${locale}/resources` },
    { key: 'about', href: `/${locale}/about` },
    { key: 'contact', href: `/${locale}/contact` },
  ];

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 28);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setProductsOpen(false);
  }, [path]);

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMobileOpen(false);
        setProductsOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        setProductsOpen(false);
      }
    };
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setMobileOpen(false);
    setProductsOpen(false);
  };

  return (
    <header
      ref={headerRef}
      className={`site-header${isScrolled ? ' site-header--scrolled' : ''}${mobileOpen ? ' site-header--menu-open' : ''}`}
    >
      <div className="utility-bar">
        <div className="container utility-bar__inner">
          <span className="utility-bar__tagline">
            <i aria-hidden="true" />
            {isFa ? 'مهندسی احتراق و راهکارهای حرارتی صنعتی' : 'COMBUSTION ENGINEERING & INDUSTRIAL THERMAL SOLUTIONS'}
          </span>
          <div className="utility-bar__contacts">
            <a href={PHONE_HREF} dir="ltr" aria-label={isFa ? 'تماس با ژوپن گاز' : 'Call Joupan Gas'}>
              <Icon name="phone" size={13} />
              <span>+98 31 4583 6047</span>
            </a>
            <span className="utility-bar__separator" aria-hidden="true" />
            <a href={EMAIL_HREF}>
              <Icon name="mail" size={13} />
              <span>Info@joupangas.ir</span>
            </a>
          </div>
        </div>
      </div>

      <div className="container site-header__inner">
        <Link href={`/${locale}`} className="brand" aria-label="Joupan Gas home" onClick={closeMenus}>
          <span className="brand__mark"><Icon name="flame" size={23} /></span>
          <span className="brand__type">
            <strong>JOUPAN GAS</strong>
            <small>THERMAL ENGINEERING</small>
          </span>
        </Link>

        <nav
          id="main-navigation"
          className={`main-nav${mobileOpen ? ' main-nav--open' : ''}`}
          aria-label={isFa ? 'ناوبری اصلی' : 'Main navigation'}
        >
          {nav.map((item) => item.dropdown ? (
            <div
              className={`nav-dropdown${productsOpen ? ' nav-dropdown--open' : ''}`}
              key={item.key}
              onMouseEnter={() => { if (window.matchMedia('(min-width: 821px)').matches) setProductsOpen(true); }}
              onMouseLeave={(event) => {
                if (window.matchMedia('(min-width: 821px)').matches && !event.currentTarget.contains(document.activeElement)) {
                  setProductsOpen(false);
                }
              }}
              onFocus={() => setProductsOpen(true)}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setProductsOpen(false);
              }}
            >
              <div className="nav-dropdown__trigger">
                <Link
                  href={item.href}
                  className={`nav-link${path.startsWith(item.href) ? ' is-active' : ''}`}
                  aria-current={path.startsWith(item.href) ? 'page' : undefined}
                  onClick={closeMenus}
                >
                  {t.nav[item.key]}
                </Link>
                <button
                  type="button"
                  className="nav-dropdown__toggle"
                  aria-label={isFa ? 'نمایش دسته‌بندی محصولات' : 'Toggle product categories'}
                  aria-expanded={productsOpen}
                  aria-controls="products-mega-menu"
                  onClick={() => setProductsOpen((value) => !value)}
                >
                  <Icon name="chevron" size={14} />
                </button>
              </div>
              <div id="products-mega-menu" className="nav-dropdown__panel" aria-label={isFa ? 'دسته‌بندی محصولات' : 'Product categories'}>
                {productGroups.map((group) => (
                  <div className="nav-mega-group" key={group.title}>
                    <span className="nav-mega-group__eyebrow">{isFa ? 'گروه محصولات' : 'PRODUCT RANGE'}</span>
                    <strong>{group.title}</strong>
                    <small>{group.note}</small>
                    <div className="nav-mega-group__links">
                      {group.links.map(([slug, title]) => (
                        <Link key={slug} href={`/${locale}/products/${slug}`} onClick={closeMenus}>
                          <span>{title}</span>
                          <Icon name="arrow" size={13} />
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="nav-mega-footer">
                  <span>{isFa ? 'به دنبال یک راهکار اختصاصی هستید؟' : 'Looking for a custom solution?'}</span>
                  <Link href={`/${locale}/contact`} onClick={closeMenus}>
                    {isFa ? 'با تیم فنی گفتگو کنید' : 'Talk to our engineering team'}
                    <Icon name="arrow" size={14} />
                  </Link>
                </div>
              </div>
            </div>
          ) : (
            <Link
              key={item.key}
              href={item.href}
              className={`nav-link${path === item.href ? ' is-active' : ''}`}
              aria-current={path === item.href ? 'page' : undefined}
              onClick={closeMenus}
            >
              {t.nav[item.key]}
            </Link>
          ))}
          <Link href={alternate || (isFa ? '/en' : '/fa')} className="mobile-language" onClick={closeMenus}>
            {isFa ? 'English' : 'فارسی'} <span>{isFa ? 'EN' : 'FA'}</span>
          </Link>
          <Link href={`/${locale}/contact`} className="mobile-cta" onClick={closeMenus}>
            {t.inquiry}<Icon name="arrow" size={15} />
          </Link>
        </nav>

        <div className="site-header__actions">
          <Link href={alternate || (isFa ? '/en' : '/fa')} className="language-switch" aria-label={isFa ? 'Switch to English' : 'تغییر زبان به فارسی'} onClick={closeMenus}>
            {isFa ? 'EN' : 'فا'}
          </Link>
          <Link href={`/${locale}/contact`} className="button button--small button--red header-cta" onClick={closeMenus}>
            {t.inquiry}<Icon name="arrow" size={15} />
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={mobileOpen ? (isFa ? 'بستن منو' : 'Close menu') : (isFa ? 'باز کردن منو' : 'Open menu')}
            aria-expanded={mobileOpen}
            aria-controls="main-navigation"
            onClick={() => setMobileOpen((value) => !value)}
          >
            <span className="menu-toggle__icon"><Icon name={mobileOpen ? 'close' : 'menu'} size={21} /></span>
          </button>
        </div>
      </div>
    </header>
  );
}
