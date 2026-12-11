import Link from 'next/link';
import { localized, labels } from '@/lib/site-data';
import { MediaImage } from './media-image';
import { Icon } from './icon';

export function ProductCard({ product, locale, index = 0 }) {
  const title = localized(product.title, locale);
  const description = localized(product.description, locale);
  return (
    <article className="product-card" data-stagger-item>
      <Link className="product-card__image" href={`/${locale}/products/${product.slug}`} aria-label={`${title} – ${locale === 'fa' ? 'مشاهده جزئیات' : 'View details'}`}>
        <MediaImage src={product.image} alt={localized(product.imageAlt, locale)} fallback={product.group === 'air' ? 'air' : 'burner'} sizes="(max-width: 700px) 90vw, (max-width: 1100px) 45vw, 30vw" />
        <span className="product-card__index">{String(index + 1).padStart(2, '0')}</span>
        <span className="product-card__arrow"><Icon name="arrow" size={18} /></span>
      </Link>
      <div className="product-card__body">
        <span className="product-card__code">{product.code}</span>
        <h3><Link href={`/${locale}/products/${product.slug}`}>{title}</Link></h3>
        <p>{description}</p>
        <div className="product-card__foot">
          <span>{labels[locale].models}</span>
          <span className="product-card__count">{product.models.length.toString().padStart(2, '0')}</span>
        </div>
      </div>
    </article>
  );
}

export function ModelCard({ model, locale }) {
  return (
    <Link href={`/${locale}/products/${model.slug}`} className="model-card">
      <span className="model-card__code">{model.code}</span>
      <strong>{localized(model.title, locale)}</strong>
      <span>{localized(model.description, locale)}</span>
      <Icon name="arrow" size={17} />
    </Link>
  );
}
