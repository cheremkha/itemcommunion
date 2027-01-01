import Link from 'next/link';
import CartButton from '@/components/CartButton';
import { CATEGORIES, PHONE_DISPLAY, PHONE_HREF } from '@/data/products';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border-soft bg-ivory/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link
          href="/"
          className="font-serif text-xl font-semibold text-graphite"
        >
          ItemCommunion
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={`/catalog/${cat.slug}`}
              className="hover:text-graphite"
            >
              {cat.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={PHONE_HREF}
            className="hidden text-sm font-medium text-graphite hover:text-gold-dark sm:inline"
          >
            {PHONE_DISPLAY}
          </a>
          <CartButton />
        </div>
      </div>
    </header>
  );
}