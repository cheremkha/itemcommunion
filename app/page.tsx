import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { CATEGORIES, PRODUCTS, PHONE_DISPLAY, PHONE_HREF } from '@/data/products';

export default function HomePage() {
  return (
    <div>
      {/* Перший екран (Hero) */}
      <section className="border-b border-border-soft bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Для церковних громад та домашніх груп
            </p>
            <h1 className="mt-3 font-serif text-3xl font-semibold leading-tight text-graphite sm:text-5xl">
              Товари для причастя з доставкою по всій Україні
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
              Розноси на 40 і 72 стаканчики, готові набори, кришки, дозатори та
              одноразові стаканчики. Відправка Новою Поштою в день замовлення.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#catalog"
                className="rounded-lg bg-graphite px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-gold-dark"
              >
                Перейти до каталогу
              </a>
              <a
                href={PHONE_HREF}
                className="rounded-lg border border-border-soft px-6 py-3 text-sm font-medium text-graphite transition-colors hover:border-gold"
              >
                Зателефонувати: {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Цитата */}
      <section className="border-b border-border-soft bg-ivory">
        <div className="mx-auto max-w-4xl px-4 py-8 text-center">
          <blockquote className="font-serif text-base italic leading-relaxed text-muted sm:text-lg">
            «Візьміть, їжте; це є тіло Моє... Пийте з неї всі; бо це є кров Моя
            нового завіту, що за багатьох проливається для відпущення гріхів.»
          </blockquote>
          <p className="mt-2 text-xs font-semibold uppercase tracking-widest text-gold-dark">
            Євангеліє від Матвія 26:26–28
          </p>
        </div>
      </section>

      {/* Каталог */}
      <section id="catalog" className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-graphite sm:text-3xl">
              Каталог товарів
            </h2>
            <p className="mt-1 text-sm text-muted">
              Усі позиції в наявності на складі
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/catalog/${cat.slug}`}
                className="rounded-full border border-border-soft bg-surface px-4 py-1.5 text-xs font-medium text-graphite transition-colors hover:border-gold hover:text-gold-dark"
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}