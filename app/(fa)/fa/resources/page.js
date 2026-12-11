import { ResourcesPage } from '@/components/site-pages';
export const metadata = { title: 'مرکز منابع و کاتالوگ‌ها', description: 'دسترسی به کاتالوگ‌های عمومی محصولات و مستندات فنی ژوپن گاز.', alternates: { canonical: '/fa/resources', languages: { fa: '/fa/resources', en: '/en/resources' } } };
export default function Page() { return <ResourcesPage locale="fa" />; }
