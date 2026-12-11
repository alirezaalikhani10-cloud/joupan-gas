import { ResourcesPage } from '@/components/site-pages';
export const metadata = { title: 'Technical Resources & Catalogues', description: 'Public product catalogues and technical documents for Joupan Gas equipment.', alternates: { canonical: '/en/resources', languages: { fa: '/fa/resources', en: '/en/resources' } } };
export default function Page() { return <ResourcesPage locale="en" />; }
