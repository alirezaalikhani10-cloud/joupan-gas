import { ProjectsPage } from '@/components/site-pages';
export const metadata = { title: 'Projects & Engineering', description: 'Selected project records and engineering updates from the Joupan Gas archive.', alternates: { canonical: '/en/projects', languages: { fa: '/fa/projects', en: '/en/projects' } } };
export default function Page() { return <ProjectsPage locale="en" />; }
