'use client';

import Image from 'next/image';
import { useCart } from '@/context/CardContext';

export default function CartPage() {
  const { cartItems, removeFromCart } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  if (cartItems.length === 0) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-3xl font-bold">Your Cart is Empty</h1>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Cart Page</h1>

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-6 border-b py-4"
        >
          <Image
            src={item.thumbnail}
            alt={item.title}
            width={100}
            height={100}
            className="rounded"
          />

          <div className="flex-1">
            <h2 className="text-xl font-semibold">{item.title}</h2>
            <p className="text-gray-600">₹{item.price}</p>
          </div>

          <button
            onClick={() => removeFromCart(item.id)}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Remove
          </button>
        </div>
      ))}

      <div className="mt-6 flex justify-between items-center">
        <h2 className="text-2xl font-bold">
          Total: ₹{totalPrice}
        </h2>

        <button className="px-6 py-3 bg-black text-white rounded hover:bg-green-700">
          Checkout
        </button>
      </div>
    </div>
  );
}
