'use client';

import { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { PRODUCTS, formatPrice } from '@/data/products';

const STORAGE_KEY = 'itemcommunion_cart_v1';

interface CartItem {
  slug: string;
  qty: number;
}

function notifyCartUpdated() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('cart-updated'));
  }
}

function CartContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const addSlug = searchParams.get('add');
  const addedRef = useRef(false);

  const [items, setItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!addSlug) addedRef.current = false;
    let initial: CartItem[] = [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          initial = parsed.filter(
            (i): i is CartItem =>
              Boolean(i) &&
              typeof i.slug === 'string' &&
              typeof i.qty === 'number' &&
              i.qty > 0
          );
        }
      }

      if (
        addSlug &&
        !addedRef.current &&
        PRODUCTS.some((p) => p.slug === addSlug)
      ) {
        addedRef.current = true;
        const existing = initial.find((i) => i.slug === addSlug);
        if (existing) {
          existing.qty += 1;
        } else {
          initial.push({ slug: addSlug, qty: 1 });
        }
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
        window.history.replaceState(null, '', '/cart');
        notifyCartUpdated();
      }
    } catch {
      initial = [];
    } finally {
      setItems(initial);
      setLoaded(true);
    }
  }, [addSlug]);

  const updateCart = (next: CartItem[]) => {
    setItems(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      notifyCartUpdated();
    } catch {
      // ігноруємо помилки доступу до сховища
    }
  };

  const detailedItems = useMemo(() => {
    return items
      .map((item) => {
        const product = PRODUCTS.find((p) => p.slug === item.slug);
        if (!product) return null;
        return { product, qty: item.qty };
      })
      .filter(
        (x): x is { product: (typeof PRODUCTS)[number]; qty: number } =>
          Boolean(x)
      );
  }, [items]);

  const total = useMemo(
    () =>
      detailedItems.reduce((sum, row) => sum + row.product.price * row.qty, 0),
    [detailedItems]
  );

  const changeQty = (slug: string, delta: number) => {
    const next = items
      .map((item) =>
        item.slug === slug ? { ...item, qty: item.qty + delta } : item
      )
      .filter((item) => item.qty > 0);
    updateCart(next);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Вкажіть ім’я та номер телефону для підтвердження замовлення.');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          city,
          comment,
          items: detailedItems.map((row) => ({
            name: row.product.name,
            qty: row.qty,
            price: row.product.price,
          })),
          total,
        }),
      });

      if (!res.ok) {
        setError('Не вдалося оформити замовлення. Зателефонуйте нам напряму.');
        setSubmitting(false);
        return;
      }

      try {
        window.localStorage.removeItem(STORAGE_KEY);
        notifyCartUpdated();
      } catch {
        // ігноруємо помилки доступу до сховища
      }
      router.push('/thank-you');
    } catch {
      setError(
        'Помилка з’єднання. Спробуйте ще раз або зателефонуйте нам напряму.'
      );
      setSubmitting(false);
    }
  };

  if (!loaded) {
    return <p className="py-12 text-sm text-muted">Завантаження кошика...</p>;
  }

  if (detailedItems.length === 0) {
    return (
      <div className="rounded-2xl border border-border-soft bg-surface p-10 text-center">
        <h1 className="font-serif text-2xl font-semibold text-graphite">
          Ваш кошик порожній
        </h1>
        <p className="mt-2 text-sm text-muted">
          Оберіть розноси, набори або стаканчики в каталозі.
        </p>
        <Link
          href="/#catalog"
          className="mt-6 inline-block rounded-lg bg-graphite px-6 py-3 text-sm font-medium text-ivory hover:bg-gold-dark"
        >
          Перейти до каталогу
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
      <div className="space-y-4 lg:col-span-2">
        <h1 className="font-serif text-3xl font-semibold text-graphite">
          Кошик
        </h1>

        {detailedItems.map(({ product, qty }) => (
          <div
            key={product.slug}
            className="flex flex-col justify-between gap-4 rounded-xl border border-border-soft bg-surface p-5 sm:flex-row sm:items-center"
          >
            <div>
              <Link
                href={`/product/${product.slug}`}
                className="font-serif text-lg text-graphite hover:text-gold-dark"
              >
                {product.name}
              </Link>
              <p className="mt-1 text-sm text-muted">
                {formatPrice(product.price)} за од.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => changeQty(product.slug, -1)}
                className="h-8 w-8 rounded-md border border-border-soft text-graphite hover:border-gold"
              >
                −
              </button>
              <span className="w-6 text-center text-sm font-semibold">{qty}</span>
              <button
                type="button"
                onClick={() => changeQty(product.slug, 1)}
                className="h-8 w-8 rounded-md border border-border-soft text-graphite hover:border-gold"
              >
                +
              </button>
              <span className="ml-2 min-w-24 text-right font-semibold text-graphite">
                {formatPrice(product.price * qty)}
              </span>
            </div>
          </div>
        ))}
      </div>

      <form
        onSubmit={handleSubmit}
        className="h-fit space-y-4 rounded-2xl border border-border-soft bg-surface p-6"
      >
        <h2 className="font-serif text-xl font-semibold text-graphite">
          Оформлення замовлення
        </h2>

        <div>
          <label className="block text-xs font-medium text-muted">
            Ім’я або назва громади *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Наприклад: Олександр / Церква Благодать"
            className="mt-1 w-full rounded-lg border border-border-soft bg-ivory px-3 py-2 text-sm text-graphite focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-muted">
            Телефон *
          </label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+380..."
            className="mt-1 w-full rounded-lg border border-border-soft bg-ivory px-3 py-2 text-sm text-graphite focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-muted">
            Місто та відділення Нової Пошти
          </label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Рівне, відділення №5"
            className="mt-1 w-full rounded-lg border border-border-soft bg-ivory px-3 py-2 text-sm text-graphite focus:border-gold focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-muted">
            Коментар
          </label>
          <textarea
            rows={2}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="mt-1 w-full rounded-lg border border-border-soft bg-ivory px-3 py-2 text-sm text-graphite focus:border-gold focus:outline-none"
          />
        </div>

        {error && <p className="text-xs text-red-700">{error}</p>}

        <div className="flex items-center justify-between border-t border-border-soft pt-4">
          <span className="text-sm text-muted">Разом:</span>
          <span className="text-xl font-semibold text-graphite">
            {formatPrice(total)}
          </span>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-graphite px-5 py-3 text-sm font-medium text-ivory transition-colors hover:bg-gold-dark disabled:opacity-60"
        >
          {submitting ? 'Відправляємо...' : 'Підтвердити замовлення'}
        </button>
      </form>
    </div>
  );
}

export default function CartPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:py-14">
      <Suspense fallback={<p className="text-sm text-muted">Завантаження...</p>}>
        <CartContent />
      </Suspense>
    </div>
  );
}