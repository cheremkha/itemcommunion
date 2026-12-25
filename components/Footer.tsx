import Link from 'next/link';
import { CATEGORIES, PHONE_DISPLAY, PHONE_HREF } from '@/data/products';

export default function Footer() {
  return (
    <footer className="border-t border-border-soft bg-surface">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-xl font-semibold text-graphite">
            ItemCommunion
          </p>
          <p className="mt-2 text-sm text-muted">
            Товари для причастя в Україні: розноси, набори, дозатори та
            стаканчики.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            Каталог
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/catalog/${cat.slug}`}
                  className="hover:text-graphite"
                >
                  {cat.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            Інформація
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            <li>
              <Link href="/delivery" className="hover:text-graphite">
                Доставка та оплата
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-graphite">
                Політика конфіденційності
              </Link>
            </li>
            <li>
              <Link href="/cart" className="hover:text-graphite">
                Кошик
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-gold-dark">
            Контакти
          </h3>
          <p className="mt-3 text-sm text-muted">Щоденно з 09:00 до 20:00</p>
          <a
            href={PHONE_HREF}
            className="mt-2 inline-block text-sm font-semibold text-graphite hover:text-gold-dark"
          >
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>

      <div className="border-t border-border-soft bg-ivory/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} ItemCommunion. Усі права захищено.</span>
          <span>Відправка Новою Поштою по Україні</span>
        </div>
      </div>
    </footer>
  );
}