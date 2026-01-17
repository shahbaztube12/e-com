
import ProductCard from "@/components/ProductCard";
import Link from "next/link";

export default function Home() {
  const categories = [
    { name: "Smartphones", icon: "📱", description: "Latest mobile devices" },
    { name: "Laptops", icon: "💻", description: "Powerful computing solutions" },
    { name: "Fragrances", icon: "🌸", description: "Premium scents" },
    { name: "Skincare", icon: "🧴", description: "Beauty and wellness" },
    { name: "Groceries", icon: "🥕", description: "Fresh and quality food" },
    { name: "Home Decoration", icon: "🏠", description: "Style your space" },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to ShopEase
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Discover amazing products at unbeatable prices. Quality shopping made simple.
          </p>
          <Link
            href="#products"
            className="inline-block bg-yellow-500 text-black px-8 py-3 rounded-lg font-semibold text-lg hover:bg-yellow-400 transition-colors"
          >
            Shop Now
          </Link>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Shop by Category
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-xl font-semibold mb-2 text-gray-800">
                  {category.name}
                </h3>
                <p className="text-gray-600">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="products" className="py-16">
        <div className="mx-auto max-w-7xl px-4">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
            Featured Products
          </h2>
          <ProductCard />
        </div>
      </section>
    </div>
  );
}
