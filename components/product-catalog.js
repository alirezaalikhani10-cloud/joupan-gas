'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { productFamilies, localized, labels } from '@/lib/site-data';
import { MediaImage } from './media-image';
import { Icon } from './icon';

export function ProductCatalog({ locale }) {
  const fa = locale === 'fa';
  const t = labels[locale];
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const categories = [
    { key: 'all', label: fa ? 'همه' : 'All' },
    { key: 'combustion', label: fa ? 'احتراق' : 'Combustion' },
    { key: 'air', label: fa ? 'هوای صنعتی' : 'Industrial air' },
    { key: 'thermal', label: fa ? 'تجهیزات حرارتی' : 'Thermal' },
    { key: 'systems', label: fa ? 'سیستم‌های گاز' : 'Gas systems' },
  ];
  const items = useMemo(() => productFamilies.filter((item) => {
    const haystack = [localized(item.title, locale), localized(item.description, locale), item.code, ...item.models].join(' ').toLowerCase();
    return (filter === 'all' || item.group === filter) && haystack.includes(query.trim().toLowerCase());
  }), [filter, query, locale]);

  return (
    <div className="catalog-wrap">
      <div className="catalog-toolbar">
        <div className="catalog-search">
          <Icon name="search" size={18} />
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t.search} aria-label={t.search} />
          {query && <button onClick={() => setQuery('')} aria-label={fa ? 'پاک کردن جست‌وجو' : 'Clear search'}><Icon name="close" size={15} /></button>}
        </div>
        <div className="catalog-count"><strong>{items.length.toString().padStart(2, '0')}</strong><span>{fa ? 'خانواده محصول' : 'product families'}</span></div>
      </div>
      <div className="catalog-filters" role="group" aria-label={fa ? 'فیلتر دسته‌بندی' : 'Filter by category'}>
        {categories.map((item) => <button key={item.key} type="button" className={filter === item.key ? 'is-selected' : ''} onClick={() => setFilter(item.key)}>{item.label}</button>)}
      </div>
      {items.length ? (
        <div className="product-grid" data-stagger>
          {items.map((product, index) => (
            <article className="product-card" data-stagger-item key={product.slug}>
              <Link className="product-card__image" href={`/${locale}/products/${product.slug}`}>
                <MediaImage src={product.image} alt={localized(product.imageAlt, locale)} fallback={product.group === 'air' ? 'air' : 'burner'} sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw" />
                <span className="product-card__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="product-card__arrow"><Icon name="arrow" size={18} /></span>
              </Link>
              <div className="product-card__body">
                <span className="product-card__code">{product.code}</span>
                <h2><Link href={`/${locale}/products/${product.slug}`}>{localized(product.title, locale)}</Link></h2>
                <p>{localized(product.description, locale)}</p>
                <div className="product-card__foot"><span>{t.models}</span><span className="product-card__count">{product.models.length.toString().padStart(2, '0')}</span></div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-state"><Icon name="search" size={26} /><strong>{fa ? 'محصولی پیدا نشد' : 'No products found'}</strong><span>{fa ? 'عبارت یا دسته‌بندی دیگری را امتحان کنید.' : 'Try another search term or category.'}</span></div>
      )}
    </div>
  );
}
