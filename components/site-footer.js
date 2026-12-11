import Image from 'next/image';
import Link from 'next/link';
import { companyFacts, labels } from '@/lib/site-data';
import { Icon } from './icon';

export function SiteFooter({ locale }) {
  const t = labels[locale];
  const fa = locale === 'fa';
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand-block">
            <Link href={`/${locale}`} className="brand brand--footer" aria-label={fa ? 'صفحه اصلی ژوپن گاز' : 'Joupan Gas home'}>
              <Image src="/images/joupan-gas-logo.png" alt={fa ? 'لوگوی ژوپن گاز' : 'Joupan Gas logo'} width={266} height={126} className="brand__logo" />
            </Link>
            <p>{fa ? 'طراحی و ساخت مشعل‌های صنعتی و بویلری، تجهیزات هوای صنعتی و راهکارهای حرارتی.' : 'Industrial and boiler burners, industrial air equipment and thermal engineering solutions.'}</p>
          </div>
          <div className="footer-links">
            <h3>{fa ? 'دسترسی سریع' : 'Explore'}</h3>
            <Link href={`/${locale}/products`}>{t.nav.products}</Link>
            <Link href={`/${locale}/industries`}>{t.nav.industries}</Link>
            <Link href={`/${locale}/projects`}>{t.nav.projects}</Link>
            <Link href={`/${locale}/resources`}>{t.nav.resources}</Link>
            <Link href={`/${locale}/about`}>{t.nav.about}</Link>
          </div>
          <div className="footer-links">
            <h3>{fa ? 'ارتباط با ما' : 'Contact'}</h3>
            <a href={`tel:${companyFacts.phone.replaceAll('-', '')}`}><Icon name="phone" size={15} />{companyFacts.phone}</a>
            <a href={`mailto:${companyFacts.email}`}><Icon name="mail" size={15} />{companyFacts.email}</a>
            <span><Icon name="pin" size={15} />{companyFacts.address[locale]}</span>
          </div>
          <div className="footer-cta">
            <span className="eyebrow eyebrow--light">LET'S ENGINEER</span>
            <h3>{fa ? 'پروژه بعدی شما، گفت‌وگوی بعدی ماست.' : 'Your next project starts with a conversation.'}</h3>
            <Link href={`/${locale}/contact`} className="button button--outline-light">{t.inquiry}<Icon name="arrow" size={16} /></Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Joupan Gas. {fa ? 'تمام حقوق محفوظ است.' : 'All rights reserved.'}</span>
          <span>{fa ? 'ساخته‌شده برای مهندسی دقیق.' : 'Built for engineering precision.'}</span>
          <Link href={fa ? '/en' : '/fa'}>{fa ? 'English' : 'نسخه فارسی'} ↗</Link>
        </div>
      </div>
    </footer>
  );
}
