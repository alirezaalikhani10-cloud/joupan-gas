import '../../globals.css';
import { SiteShell } from '@/components/site-shell';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://joupangas.com'),
  title: {
    default: 'ژوپن گاز | مهندسی احتراق و تجهیزات حرارتی صنعتی',
    template: '%s | ژوپن گاز',
  },
  description: 'طراحی و ساخت مشعل‌های صنعتی و بویلری، تجهیزات هوای صنعتی و راهکارهای حرارتی ژوپن گاز.',
  applicationName: 'Joupan Gas',
  icons: { icon: '/favicon.svg' },
  alternates: { languages: { fa: '/fa', en: '/en' } },
  openGraph: {
    type: 'website',
    locale: 'fa_IR',
    alternateLocale: ['en_US'],
    siteName: 'Joupan Gas',
    images: [{ url: '/og-joupan.png', width: 1200, height: 630, alt: 'Joupan Gas industrial engineering' }],
    title: 'ژوپن گاز | مهندسی احتراق و تجهیزات حرارتی صنعتی',
    description: 'طراحی و ساخت مشعل‌های صنعتی و بویلری و تجهیزات هوای صنعتی.',
  },
  twitter: { card: 'summary_large_image', images: ['/og-joupan.png'] },
};

export default function PersianRootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Joupan Gas',
    alternateName: 'ژوپن گاز',
    url: 'https://joupangas.com',
    email: 'Info@joupangas.ir',
    telephone: '031-45836047-8',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Dowlatabad Industrial Zone, Attar Street',
      addressLocality: 'Isfahan',
      addressCountry: 'IR',
    },
  };
  return (
    <html lang="fa" dir="rtl">
      <body>
        <a className="skip-link" href="#main-content">رفتن به محتوای اصلی</a>
        <SiteShell locale="fa">{children}</SiteShell>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
