import { HomePage } from '@/components/site-pages';

export const metadata = {
  title: 'ژوپن گاز | مهندسی حرارت، از طراحی تا ساخت',
  description: 'طراحی و ساخت مشعل‌های صنعتی و بویلری، تجهیزات هوای صنعتی و راهکارهای حرارتی برای فرایندهای تولیدی.',
  alternates: { canonical: '/fa', languages: { fa: '/fa', en: '/en' } },
  openGraph: { type: 'website', locale: 'fa_IR', siteName: 'Joupan Gas', title: 'ژوپن گاز | مهندسی احتراق و تجهیزات حرارتی', description: 'راهکارهای احتراق و تجهیزات حرارتی برای صنایع.', images: [{ url: '/og-joupan.png', width: 1200, height: 630, alt: 'Joupan Gas industrial engineering' }] },
};

export default function PersianHomePage() { return <HomePage locale="fa" />; }
