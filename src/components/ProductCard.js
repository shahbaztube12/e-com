'use client';

import Image from "next/image";
import productData from "@/data/productData";
import { useCart } from "@/context/CardContext";
import Link from "next/link";

const products = productData.products;

export default function ProductCard() {
  const { addToCart } = useCart();

  return (
    <div className="bg-white w-full">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="border rounded-lg p-3 bg-black">
              
              <Link href={`/product/${product.id}`}>
                <Image
                  src={product.thumbnail}
                  alt={product.title}
                  width={300}
                  height={300}
                  className="rounded-md"
                />
                <h3 className="mt-2 font-medium">{product.title}</h3>
              </Link>

              <div className="flex justify-between items-center mt-2">
                <p className="font-semibold">₹{product.price}</p>

                <button
                  onClick={() => addToCart(product)}
                  className="px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700"
                >
                  Add to Cart
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
