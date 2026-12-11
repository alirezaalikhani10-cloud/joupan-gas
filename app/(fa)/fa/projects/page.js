import { ProjectsPage } from '@/components/site-pages';
export const metadata = { title: 'پروژه‌ها و دستاوردها', description: 'پروژه‌ها و دستاوردهای مهندسی منتشرشده در آرشیو ژوپن گاز.', alternates: { canonical: '/fa/projects', languages: { fa: '/fa/projects', en: '/en/projects' } } };
export default function Page() { return <ProjectsPage locale="fa" />; }
