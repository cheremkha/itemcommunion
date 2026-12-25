import Link from 'next/link';
import { CATEGORIES, PHONE_DISPLAY, PHONE_HREF } from '@/data/products';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border-soft bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        {/* Логотип */}
        <Link href="/" className="group flex flex-col">
          <span className="font-serif text-xl font-semibold tracking-tight text-graphite sm:text-2xl">
            ItemCommunion
          </span>
          <span className="text-[11px] uppercase tracking-widest text-gold-dark">
            Товари для причастя
          </span>
        </Link>

        {/* Навігація (десктоп) */}
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted md:flex">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/catalog/${cat.slug}`}
              className="transition-colors hover:text-graphite"
            >
              {cat.label}
            </Link>
          ))}
          <Link href="/delivery" className="transition-colors hover:text-graphite">
            Доставка
          </Link>
        </nav>

        {/* Телефон і кошик */}
        <div className="flex items-center gap-3 sm:gap-5">
          <a
            href={PHONE_HREF}
            className="text-sm font-semibold text-graphite transition-colors hover:text-gold-dark sm:text-base"
          >
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/cart"
            className="rounded-md border border-border-soft bg-surface px-3 py-1.5 text-sm font-medium text-graphite transition-colors hover:border-gold hover:text-gold-dark"
          >
            Кошик
          </Link>
        </div>
      </div>
    </header>
  );
}