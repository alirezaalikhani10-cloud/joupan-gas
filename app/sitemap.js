import { SITE_URL, featuredModels, productFamilies } from '@/lib/site-data';

export default function sitemap() {
  const fixed = [
    '', '/products', '/industries', '/projects', '/resources', '/about', '/contact',
  ];
  const rows = [];
  for (const locale of ['fa', 'en']) {
    for (const path of fixed) {
      rows.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: new Date('2026-12-09'),
        changeFrequency: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1 : 0.7,
      });
    }
    for (const item of [...productFamilies, ...featuredModels]) {
      rows.push({
        url: `${SITE_URL}/${locale}/products/${item.slug}`,
        lastModified: new Date('2026-12-09'),
        changeFrequency: 'monthly',
        priority: 0.65,
      });
    }
  }
  return rows;
}
