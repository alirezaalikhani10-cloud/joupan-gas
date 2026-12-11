import { ProductsPage } from '@/components/site-pages';
export const metadata = { title: 'Products', description: 'Explore Joupan Gas industrial burners, boiler burners, blowers, exhausters and thermal equipment.', alternates: { canonical: '/en/products', languages: { fa: '/fa/products', en: '/en/products' } } };
export default function Page() { return <ProductsPage locale="en" />; }
