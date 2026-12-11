import { HomePage } from '@/components/site-pages';

export const metadata = {
  title: 'Joupan Gas | Thermal Engineering, from Design to Build',
  description: 'Industrial and boiler burners, industrial air equipment and thermal solutions engineered for demanding production processes.',
  alternates: { canonical: '/en', languages: { fa: '/fa', en: '/en' } },
  openGraph: { type: 'website', locale: 'en_US', siteName: 'Joupan Gas', title: 'Joupan Gas | Combustion & Thermal Engineering', description: 'Industrial combustion and thermal equipment for demanding processes.', images: [{ url: '/og-joupan.png', width: 1200, height: 630, alt: 'Joupan Gas industrial engineering' }] },
};

export default function EnglishHomePage() { return <HomePage locale="en" />; }
