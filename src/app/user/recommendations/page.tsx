'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  price: number;
  rating: number;
  category: string;
  reason: string;
}

export default function Recommendations() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const recommendations: Product[] = [
    {
      id: '1',
      name: 'DAP Fertilizer 50kg',
      price: 3200,
      rating: 4.6,
      category: 'Fertilizers',
      reason: 'Based on your recent order history',
    },
    {
      id: '2',
      name: 'Urea 46% 50kg',
      price: 2800,
      rating: 4.5,
      category: 'Fertilizers',
      reason: 'Popular with similar farmers',
    },
    {
      id: '3',
      name: 'Fungicide Treatment 1L',
      price: 1800,
      rating: 4.3,
      category: 'Pesticides',
      reason: 'Trending in your region',
    },
    {
      id: '4',
      name: 'Potassium Nitrate 25kg',
      price: 4500,
      rating: 4.7,
      category: 'Fertilizers',
      reason: 'Highly rated by customers',
    },
    {
      id: '5',
      name: 'Electric Sprayer Pump',
      price: 5200,
      rating: 4.8,
      category: 'Tools',
      reason: 'Upgrade from your previous purchase',
    },
    {
      id: '6',
      name: 'Soil pH Testing Kit',
      price: 850,
      rating: 4.4,
      category: 'Tools',
      reason: 'Essential for optimal farming',
    },
  ];

  const categories = ['all', ...new Set(recommendations.map((p) => p.category))];
  const filteredProducts = selectedCategory === 'all' ? recommendations : recommendations.filter((p) => p.category === selectedCategory);

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2">Recommended For You</h1>
      <p className="text-gray-600 mb-8">Products handpicked based on your farming needs and preferences</p>

      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded font-semibold transition-colors ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {cat === 'all' ? 'All Recommendations' : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`}>
            <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col">
              <div className="bg-gradient-to-br from-blue-100 to-blue-200 h-48 rounded-t-lg flex items-center justify-center">
                <span className="text-blue-400 text-4xl">📦</span>
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="bg-blue-50 text-blue-700 text-xs font-semibold px-2 py-1 rounded w-fit mb-2">
                  {product.reason}
                </div>
                <h3 className="font-semibold text-sm mb-2 line-clamp-2 flex-1">{product.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{product.category}</p>

                <div className="flex items-center mb-3">
                  <span className="text-yellow-500">★</span>
                  <span className="ml-1 text-xs text-gray-600">{product.rating}</span>
                </div>

                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-bold text-green-600">Rs. {product.price.toLocaleString()}</span>
                </div>

                <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm font-semibold">
                  View Details
                </button>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
