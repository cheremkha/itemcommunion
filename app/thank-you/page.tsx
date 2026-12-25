import Link from 'next/link';
import { PHONE_DISPLAY, PHONE_HREF } from '@/data/products';

export default function ThankYouPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-dark">
        Замовлення прийнято
      </p>
      <h1 className="mt-3 font-serif text-3xl font-semibold text-graphite sm:text-4xl">
        Дякуємо за замовлення!
      </h1>
      <p className="mt-4 text-base text-muted">
        Ми зв’яжемося з вами найближчим часом для підтвердження деталей та
        відправки Новою Поштою.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-lg bg-graphite px-6 py-3 text-sm font-medium text-ivory hover:bg-gold-dark"
        >
          Повернутися на головну
        </Link>
        <a
          href={PHONE_HREF}
          className="rounded-lg border border-border-soft bg-surface px-6 py-3 text-sm font-medium text-graphite hover:border-gold"
        >
          Зателефонувати: {PHONE_DISPLAY}
        </a>
      </div>
    </div>
  );
}