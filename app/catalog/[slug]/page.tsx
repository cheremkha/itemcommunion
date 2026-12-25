import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { CATEGORIES, PRODUCTS, type ProductCategory } from '@/data/products';

interface CatalogPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata({
  params,
}: CatalogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    return { title: 'Категорію не знайдено | ItemCommunion' };
  }

  return {
    title: `${category.label} — купити в Україні | ItemCommunion`,
    description: `${category.label} для проведення причастя. В наявності на складі, швидка доставка Новою Поштою по Україні.`,
  };
}

export default async function CatalogPage({ params }: CatalogPageProps) {
  const { slug } = await params;
  const category = CATEGORIES.find((c) => c.slug === slug);

  if (!category) {
    notFound();
  }

  const filteredProducts = PRODUCTS.filter(
    (p) => p.category === (slug as ProductCategory)
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      {/* Хлібні крихти */}
      <nav className="mb-6 flex items-center gap-2 text-xs text-muted">
        <Link href="/" className="hover:text-graphite">
          Головна
        </Link>
        <span>/</span>
        <span className="text-graphite">{category.label}</span>
      </nav>

      {/* Заголовок і фільтри */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-serif text-3xl font-semibold text-graphite">
            {category.label}
          </h1>
          <p className="mt-1 text-sm text-muted">
            Знайдено товарів: {filteredProducts.length}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Link
            href="/#catalog"
            className="rounded-full border border-border-soft bg-surface px-4 py-1.5 text-xs font-medium text-muted transition-colors hover:border-gold hover:text-graphite"
          >
            Усі товари
          </Link>
          {CATEGORIES.map((cat) => {
            const isActive = cat.slug === category.slug;
            return (
              <Link
                key={cat.slug}
                href={`/catalog/${cat.slug}`}
                className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-graphite text-ivory'
                    : 'border border-border-soft bg-surface text-graphite hover:border-gold hover:text-gold-dark'
                }`}
              >
                {cat.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Сітка товарів */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}