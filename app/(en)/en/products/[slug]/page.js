import { ProductDetailPage } from '@/components/site-pages';
import { featuredModels, localized, productFamilies } from '@/lib/site-data';

export function generateStaticParams() {
  return [...productFamilies, ...featuredModels].map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = [...productFamilies, ...featuredModels].find((product) => product.slug === slug);
  if (!item) return { title: 'Product not found' };
  return {
    title: localized(item.title, 'en'),
    description: localized(item.description, 'en'),
    alternates: { canonical: `/en/products/${slug}`, languages: { fa: `/fa/products/${slug}`, en: `/en/products/${slug}` } },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <ProductDetailPage locale="en" slug={slug} />;
}
