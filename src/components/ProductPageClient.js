'use client';

import Image from 'next/image';
import { useCart } from '@/context/CardContext';
import productData from '@/data/productData';

export default function ProductPageClient({ id }) {
  const { addToCart } = useCart();

  const productId = parseInt(id);
  const product = productData.products.find(p => p.id === productId);

  if (!product) {
    return (
      <div className="p-10 text-center">
        <h1 className="text-2xl font-bold text-red-600">Product not found</h1>
        <p className="mt-2 text-gray-600">The product with ID {id} does not exist.</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Product Images */}
        <div className="space-y-4">
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={500}
            height={500}
            className="rounded-lg w-full object-cover"
          />
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-2">
              {product.images.slice(1, 5).map((img, index) => (
                <Image
                  key={index}
                  src={img}
                  alt={`${product.title} ${index + 1}`}
                  width={100}
                  height={100}
                  className="rounded-md object-cover cursor-pointer hover:opacity-75"
                />
              ))}
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">{product.title}</h1>
            <p className="text-lg text-gray-600 mt-2">by {product.brand}</p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <span className="text-yellow-400 text-xl">★</span>
              <span className="ml-1 text-lg font-semibold">{product.rating}</span>
            </div>
            <span className="text-gray-500">•</span>
            <span className="text-gray-600">{product.stock} in stock</span>
          </div>

          <p className="text-gray-700 text-lg leading-relaxed">{product.description}</p>

          <div className="flex items-center space-x-4">
            <p className="text-3xl font-bold text-green-600">${product.price}</p>
            {product.discountPercentage > 0 && (
              <p className="text-lg text-gray-500 line-through">
                ${Math.round(product.price / (1 - product.discountPercentage / 100))}
              </p>
            )}
            {product.discountPercentage > 0 && (
              <span className="bg-red-100 text-red-800 px-2 py-1 rounded text-sm font-medium">
                {product.discountPercentage}% off
              </span>
            )}
          </div>

          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>Category: {product.category}</span>
            <span>SKU: {product.sku}</span>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">Tags:</h3>
            <div className="flex flex-wrap gap-2">
              {product.tags && product.tags.map((tag, index) => (
                <span key={index} className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <button
            onClick={() => addToCart(product)}
            className="w-full py-4 px-6 bg-black text-white text-lg font-semibold rounded-lg hover:bg-gray-800 transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
