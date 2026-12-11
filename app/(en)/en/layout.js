import '../../globals.css';
import { SiteShell } from '@/components/site-shell';

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://joupangas.com'),
  title: {
    default: 'Joupan Gas | Industrial Combustion & Thermal Engineering',
    template: '%s | Joupan Gas',
  },
  description: 'Industrial and boiler burners, industrial air equipment and thermal engineering solutions by Joupan Gas.',
  applicationName: 'Joupan Gas',
  icons: { icon: '/favicon.svg' },
  alternates: { languages: { fa: '/fa', en: '/en' } },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: ['fa_IR'],
    siteName: 'Joupan Gas',
    images: [{ url: '/og-joupan.png', width: 1200, height: 630, alt: 'Joupan Gas industrial engineering' }],
    title: 'Joupan Gas | Industrial Combustion & Thermal Engineering',
    description: 'Industrial and boiler burners, industrial air equipment and thermal engineering solutions.',
  },
  twitter: { card: 'summary_large_image', images: ['/og-joupan.png'] },
};

export default function EnglishRootLayout({ children }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Joupan Gas',
    alternateName: 'ژوپن گاز',
    url: 'https://joupangas.com/en',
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
    <html lang="en" dir="ltr">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <SiteShell locale="en">{children}</SiteShell>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      </body>
    </html>
  );
}
