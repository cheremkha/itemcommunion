import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  PRODUCTS,
  PHONE_DISPLAY,
  PHONE_HREF,
  formatPrice,
} from '@/data/products';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return { title: 'Товар не знайдено | ItemCommunion' };
  }

  return {
    title: `${product.name} — ${formatPrice(product.price)} | ItemCommunion`,
    description: `${product.shortDescription} Ціна: ${formatPrice(product.price)}. В наявності, доставка Новою Поштою по Україні.`,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      {/* Хлібні крихти */}
      <nav className="mb-8 flex flex-wrap items-center gap-2 text-xs text-muted">
        <Link href="/" className="hover:text-graphite">
          Головна
        </Link>
        <span>/</span>
        <Link
          href={`/catalog/${product.category}`}
          className="hover:text-graphite"
        >
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="line-clamp-1 text-graphite">{product.name}</span>
      </nav>

      {/* Основний блок товару */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
        {/* Фото товару (поки охайна заглушка) */}
        <div className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-border-soft bg-surface p-8 text-center">
          <div>
            <p className="text-xs font-medium uppercase tracking-widest text-gold-dark">
              {product.categoryLabel}
            </p>
            <p className="mt-2 text-sm text-muted">
              Місце для фото: {product.image}
            </p>
          </div>
        </div>

        {/* Опис і замовлення */}
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
              {product.categoryLabel}
            </span>
            {product.isPopular && (
              <span className="rounded-full bg-gold px-2.5 py-0.5 text-[11px] font-medium text-white">
                Популярне
              </span>
            )}
          </div>

          <h1 className="mt-3 font-serif text-2xl font-semibold leading-snug text-graphite sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-5 flex items-baseline gap-4">
            <span className="text-3xl font-semibold text-graphite">
              {formatPrice(product.price)}
            </span>
            <span className="text-sm font-medium text-emerald-700">
              {product.inStock ? '● В наявності' : 'Під замовлення'}
            </span>
          </div>

          <p className="mt-5 text-base leading-relaxed text-muted">
            {product.shortDescription}
          </p>

          {/* Кнопки дій */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/cart?add=${product.slug}`}
              className="flex-1 rounded-lg bg-graphite px-6 py-3.5 text-center text-sm font-medium text-ivory transition-colors hover:bg-gold-dark"
            >
              Замовити
            </Link>
            <a
              href={PHONE_HREF}
              className="flex-1 rounded-lg border border-border-soft bg-surface px-6 py-3.5 text-center text-sm font-medium text-graphite transition-colors hover:border-gold hover:text-gold-dark"
            >
              Замовити за телефоном: {PHONE_DISPLAY}
            </a>
          </div>

          {/* Блок довіри (важливо для конверсії з Google Ads) */}
          <div className="mt-8 grid grid-cols-1 gap-3 border-t border-border-soft pt-6 text-sm text-muted sm:grid-cols-2">
            <div>
              <p className="font-medium text-graphite">Швидка відправка</p>
              <p className="mt-0.5 text-xs">
                Новою Поштою по Україні в день замовлення
              </p>
            </div>
            <div>
              <p className="font-medium text-graphite">Зручна оплата</p>
              <p className="mt-0.5 text-xs">
                Накладений платіж або переказ на картку / рахунок
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}