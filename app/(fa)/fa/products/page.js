import { ProductsPage } from '@/components/site-pages';
export const metadata = { title: 'محصولات', description: 'مشعل‌های صنعتی و بویلری، دمنده، مکنده و تجهیزات حرارتی ژوپن گاز.', alternates: { canonical: '/fa/products', languages: { fa: '/fa/products', en: '/en/products' } } };
export default function Page() { return <ProductsPage locale="fa" />; }
