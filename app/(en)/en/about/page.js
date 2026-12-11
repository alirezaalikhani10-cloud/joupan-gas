import { AboutPage } from '@/components/site-pages';
export const metadata = { title: 'About Joupan Gas', description: 'Company history and capabilities in industrial burner and thermal equipment design and manufacturing.', alternates: { canonical: '/en/about', languages: { fa: '/fa/about', en: '/en/about' } } };
export default function Page() { return <AboutPage locale="en" />; }
