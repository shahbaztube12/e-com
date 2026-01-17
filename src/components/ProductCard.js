'use client';

import Image from "next/image";
import { useCart } from "@/context/CardContext";
import Link from "next/link";
import { useState, useEffect } from 'react';

export default function ProductCard() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [quantities, setQuantities] = useState({});

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">☆</span>);
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<span key={`empty-${i}`} className="text-gray-400">☆</span>);
    }
    return stars;
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('https://dummyjson.com/products?limit=12');
        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }
        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (loading) {
    return (
      <div className="bg-white w-full">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading products...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white w-full">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="text-center">
            <p className="text-red-600">Error loading products: {error}</p>
          </div>
        </div>
      </div>
    );
  }

  if (!mounted) {
    return (
      <div className="bg-white w-full">
        <div className="mx-auto max-w-7xl px-4 py-16">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading...</p>
          </div>
        </div>
      </div>
    );
  }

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
                <h3 className="mt-2 font-medium text-white">{product.title}</h3>
              </Link>

              <div className="mt-2">
                <div className="flex items-center mb-1">
                  {renderStars(product.rating)}
                  <span className="ml-1 text-white text-sm">({product.rating})</span>
                </div>
                {product.discountPercentage > 0 && (
                  <span className="bg-red-500 text-white text-xs px-2 py-1 rounded mb-1 inline-block">
                    {product.discountPercentage}% OFF
                  </span>
                )}
                <p className={`text-xs ${product.stock < 10 ? 'text-red-400' : 'text-green-400'}`}>
                  {product.stock < 10 ? `Low Stock: ${product.stock}` : `In Stock: ${product.stock}`}
                </p>
              </div>

              <div className="mt-2">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-white text-sm">Qty:</label>
                  <input
                    type="number"
                    min="1"
                    max={product.stock}
                    value={quantities[product.id] || 1}
                    onChange={(e) => setQuantities(prev => ({ ...prev, [product.id]: parseInt(e.target.value) || 1 }))}
                    className="w-16 px-2 py-1 text-black rounded"
                  />
                </div>
                <div className="flex justify-between items-center">
                  <p className="font-semibold text-white">${product.price}</p>
                  <button
                    onClick={() => addToCart(product, quantities[product.id] || 1)}
                    className="px-3 py-1 bg-yellow-600 text-white rounded hover:bg-yellow-700"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
