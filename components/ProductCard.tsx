import Link from 'next/link';
import { Product, formatPrice } from '@/data/products';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-border-soft bg-surface transition-shadow hover:shadow-md">
      {/* Місце для фото товару */}
      <Link
        href={`/product/${product.slug}`}
        className="relative flex aspect-[4/3] items-center justify-center bg-ivory/60 p-6 text-center"
      >
        <span className="text-xs font-medium uppercase tracking-wider text-muted/70">
          {product.categoryLabel}
        </span>
        {product.isPopular && (
          <span className="absolute left-3 top-3 rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-medium text-white">
            Популярне
          </span>
        )}
      </Link>

      {/* Інформація */}
      <div className="flex flex-1 flex-col p-5">
        <Link href={`/product/${product.slug}`}>
          <h3 className="font-serif text-lg leading-snug text-graphite transition-colors group-hover:text-gold-dark">
            {product.name}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm text-muted">
          {product.shortDescription}
        </p>

        <div className="mt-auto flex items-center justify-between pt-5">
          <div>
            <p className="text-lg font-semibold text-graphite">
              {formatPrice(product.price)}
            </p>
            <p className="text-xs text-emerald-700">
              {product.inStock ? 'В наявності' : 'Під замовлення'}
            </p>
          </div>

          <Link
            href={`/product/${product.slug}`}
            className="rounded-lg bg-graphite px-4 py-2 text-sm font-medium text-ivory transition-colors hover:bg-gold-dark"
          >
            Детальніше
          </Link>
        </div>
      </div>
    </article>
  );
}