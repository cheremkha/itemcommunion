'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

const STORAGE_KEY = 'itemcommunion_cart_v1';

interface CartItem {
  slug: string;
  qty: number;
}

function readCartCount(): number {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return 0;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return 0;
    return parsed.reduce(
      (sum: number, item: CartItem) =>
        sum + (typeof item?.qty === 'number' && item.qty > 0 ? item.qty : 0),
      0
    );
  } catch {
    return 0;
  }
}

export default function CartButton() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const update = () => setCount(readCartCount());
    update();

    window.addEventListener('storage', update);
    window.addEventListener('cart-updated', update);
    return () => {
      window.removeEventListener('storage', update);
      window.removeEventListener('cart-updated', update);
    };
  }, []);

  return (
    <Link
      href="/cart"
      aria-label="Кошик"
      className="relative inline-flex items-center gap-2 rounded-md border border-border-soft bg-surface px-3 py-1.5 text-sm font-medium text-graphite transition-colors hover:border-gold hover:text-gold-dark"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <circle cx="9" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
        <path d="M2.5 3h3l2.2 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 1.9-1.4l1.7-6.4H6.2" />
      </svg>
      <span className="hidden sm:inline">Кошик</span>
      {count > 0 && (
        <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-[11px] font-semibold leading-none text-white">
          {count}
        </span>
      )}
    </Link>
  );
}