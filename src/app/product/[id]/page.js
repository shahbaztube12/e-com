'use client';

import Image from 'next/image';
import productData from '@/data/productData';
import { useCart } from '@/context/CardContext';

export default function ProductPage({ params }) {
  const { id } = params;
  const { addToCart } = useCart();

  const product = productData.products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold">Product not found</h1>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
      <Image
        src={product.thumbnail}
        alt={product.title}
        width={500}
        height={500}
        className="rounded-lg"
      />

      <div>
        <h1 className="text-3xl font-bold">{product.title}</h1>
        <p className="mt-4 text-gray-600">{product.description}</p>

        <p className="mt-4 text-2xl font-semibold">
          ₹{product.price}
        </p>

        <button
          onClick={() => addToCart(product)}
          className="mt-6 px-6 py-3 bg-black text-white rounded hover:bg-green-700"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
