import { IndustriesPage } from '@/components/site-pages';
export const metadata = { title: 'Industries & Applications', description: 'Industrial applications across steel, cement, power generation, oil and gas, petrochemicals and process heating.', alternates: { canonical: '/en/industries', languages: { fa: '/fa/industries', en: '/en/industries' } } };
export default function Page() { return <IndustriesPage locale="en" />; }
