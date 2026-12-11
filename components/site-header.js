'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from './icon';
import { labels } from '@/lib/site-data';

export function SiteHeader({ locale }) {
  const t = labels[locale];
  const path = usePathname() || `/${locale}`;
  const alternate = path.replace(/^\/(fa|en)/, locale === 'fa' ? '/en' : '/fa');
  const [open, setOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const isFa = locale === 'fa';

  const nav = [
    { key: 'home', href: `/${locale}` },
    { key: 'products', href: `/${locale}/products`, dropdown: true },
    { key: 'industries', href: `/${locale}/industries` },
    { key: 'projects', href: `/${locale}/projects` },
    { key: 'resources', href: `/${locale}/resources` },
    { key: 'about', href: `/${locale}/about` },
    { key: 'contact', href: `/${locale}/contact` },
  ];

  const productLinks = [
    ['industrial-burners', isFa ? 'مشعل‌های صنعتی' : 'Industrial burners'],
    ['boiler-burners', isFa ? 'مشعل‌های بویلری' : 'Boiler burners'],
    ['atmospheric-burners', isFa ? 'مشعل‌های اتمسفریک' : 'Atmospheric burners'],
    ['air-equipment', isFa ? 'دمنده، مکنده و پروانه' : 'Blowers & impellers'],
    ['hot-air-generators', isFa ? 'مولدهای هوای گرم' : 'Hot-air generators'],
    ['gas-systems', isFa ? 'خطوط و ایستگاه‌های گاز' : 'Gas systems'],
  ];

  useEffect(() => {
    const updateScrollState = () => setIsScrolled(window.scrollY > 24);
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
    return () => window.removeEventListener('scroll', updateScrollState);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        setProductsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    setOpen(false);
    setProductsOpen(false);
  }, [path]);

  const closeMenus = () => {
    setOpen(false);
    setProductsOpen(false);
  };

  return (
    <header className={`site-header${isScrolled ? ' site-header--scrolled' : ''}`}>
      <div className="container site-header__inner">
        <Link href={`/${locale}`} className="brand" aria-label={isFa ? 'صفحه اصلی ژوپن گاز' : 'Joupan Gas home'} onClick={closeMenus}>
          <Image
            src="/images/joupan-gas-logo.png"
            alt={isFa ? 'لوگوی شرکت ژوپن گاز' : 'Joupan Gas company logo'}
            width={266}
            height={126}
            priority
            className="brand__logo"
          />
        </Link>

        <nav id="site-primary-navigation" className={`main-nav${open ? ' main-nav--open' : ''}`} aria-label={isFa ? 'ناوبری اصلی' : 'Main navigation'}>
          {nav.map((item) => item.dropdown ? (
            <div className={`nav-dropdown${productsOpen ? ' nav-dropdown--open' : ''}`} key={item.key}>
              <div className="nav-dropdown__trigger">
                <Link href={item.href} className={`nav-link${path.startsWith(item.href) ? ' is-active' : ''}`} aria-current={path.startsWith(item.href) ? 'page' : undefined} onClick={closeMenus}>
                  {t.nav[item.key]}
                </Link>
                <button
                  type="button"
                  className="nav-dropdown__toggle"
                  aria-label={isFa ? 'نمایش دسته‌بندی محصولات' : 'Show product categories'}
                  aria-expanded={productsOpen}
                  aria-controls="product-navigation-panel"
                  onClick={() => setProductsOpen((value) => !value)}
                >
                  <Icon name="chevron" size={13} />
                </button>
              </div>
              <div id="product-navigation-panel" className="nav-dropdown__panel">
                {productLinks.map(([slug, title]) => (
                  <Link key={slug} href={`/${locale}/products/${slug}`} onClick={closeMenus}>
                    {title}<Icon name="arrow" size={14} />
                  </Link>
                ))}
                <Link className="nav-dropdown__all" href={item.href} onClick={closeMenus}>
                  {isFa ? 'همه محصولات' : 'All products'} <Icon name="arrow" size={14} />
                </Link>
              </div>
            </div>
          ) : (
            <Link key={item.key} href={item.href} className={`nav-link${path === item.href ? ' is-active' : ''}`} aria-current={path === item.href ? 'page' : undefined} onClick={closeMenus}>
              {t.nav[item.key]}
            </Link>
          ))}
          <Link href={alternate || (isFa ? '/en' : '/fa')} className="mobile-language" onClick={closeMenus}>
            {isFa ? 'English' : 'فارسی'} <span>↗</span>
          </Link>
          <Link href={`/${locale}/contact`} className="mobile-cta" onClick={closeMenus}>
            {t.inquiry}<Icon name="arrow" size={15} />
          </Link>
        </nav>

        <div className="site-header__actions">
          <Link href={alternate || (isFa ? '/en' : '/fa')} className="language-switch" aria-label={isFa ? 'Switch to English' : 'تغییر زبان به فارسی'}>
            {isFa ? 'EN' : 'فا'}
          </Link>
          <Link href={`/${locale}/contact`} className="button button--small button--red header-cta">
            {t.inquiry}<Icon name="arrow" size={15} />
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-label={open ? (isFa ? 'بستن منو' : 'Close menu') : (isFa ? 'باز کردن منو' : 'Open menu')}
            aria-expanded={open}
            aria-controls="site-primary-navigation"
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} size={23} />
          </button>
        </div>
      </div>
    </header>
  );
}
