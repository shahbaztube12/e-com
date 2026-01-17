'use client';

import Link from 'next/link';
import { useCart } from '@/context/CardContext';

export default function Navbar() {
  const { cartItems } = useCart();

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-black border-b">
      <Link href="/" className="text-xl font-bold">
        shopease
      </Link>

      <div className="flex items-center gap-6">
        <Link href="/" className="hover:underline">
          Products
        </Link>

        <Link href="/cart" className="relative hover:underline">
          Cart
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              {cartItems.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
