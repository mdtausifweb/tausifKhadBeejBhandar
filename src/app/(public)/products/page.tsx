'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  image?: string;
}

export default function Products() {
  const [filters, setFilters] = useState({
    category: 'all',
    priceRange: 'all',
    inStock: false,
  });

  const products: Product[] = [
    {
      id: '1',
      name: 'Organic Fertilizer NPK 15-15-15',
      price: 1250,
      category: 'Fertilizers',
      rating: 4.5,
      reviews: 24,
      inStock: true,
    },
    {
      id: '2',
      name: 'Pesticide Spray 500ml',
      price: 850,
      category: 'Pesticides',
      rating: 4.2,
      reviews: 18,
      inStock: true,
    },
    {
      id: '3',
      name: 'Hand Sprayer Pump',
      price: 1450,
      category: 'Tools',
      rating: 4.7,
      reviews: 32,
      inStock: true,
    },
    {
      id: '4',
      name: 'Hybrid Corn Seeds Pack',
      price: 2100,
      category: 'Seeds',
      rating: 4.6,
      reviews: 15,
      inStock: true,
    },
    {
      id: '5',
      name: 'Calcium Nitrate 25kg',
      price: 3500,
      category: 'Fertilizers',
      rating: 4.4,
      reviews: 12,
      inStock: true,
    },
    {
      id: '6',
      name: 'Fungicide Treatment 1L',
      price: 1800,
      category: 'Pesticides',
      rating: 4.3,
      reviews: 8,
      inStock: true,
    },
  ];

  const filteredProducts = products.filter((p) => {
    if (filters.category !== 'all' && p.category !== filters.category) return false;
    if (filters.inStock && !p.inStock) return false;
    return true;
  });

  const categories = ['Fertilizers', 'Pesticides', 'Tools', 'Seeds'];

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">All Products</h1>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Filters Sidebar */}
        <aside className="bg-gray-100 p-6 rounded-lg">
          <h2 className="text-lg font-semibold mb-4">Filters</h2>

          {/* Category Filter */}
          <div className="mb-6">
            <h3 className="font-semibold text-sm mb-3">Category</h3>
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
              className="w-full p-2 border rounded"
            >
              <option value="all">All Categories</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Stock Filter */}
          <div className="mb-6">
            <label className="flex items-center">
              <input
                type="checkbox"
                checked={filters.inStock}
                onChange={(e) => setFilters({ ...filters, inStock: e.target.checked })}
                className="mr-2"
              />
              <span className="text-sm">In Stock Only</span>
            </label>
          </div>

          <button
            onClick={() =>
              setFilters({
                category: 'all',
                priceRange: 'all',
                inStock: false,
              })
            }
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            Reset Filters
          </button>
        </aside>

        {/* Products Grid */}
        <div className="md:col-span-3">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600">{filteredProducts.length} products found</p>
            <select className="p-2 border rounded">
              <option>Sort by: Relevance</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
              <option>Rating</option>
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`}>
                <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer">
                  <div className="bg-gray-200 h-48 rounded-t-lg flex items-center justify-center">
                    <span className="text-gray-400">Product Image</span>
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold text-sm mb-2 line-clamp-2">{product.name}</h3>
                    <p className="text-xs text-gray-500 mb-2">{product.category}</p>
                    <div className="flex justify-between items-center mb-3">
                      <p className="text-lg font-bold text-green-600">Rs. {product.price.toLocaleString()}</p>
                      <span className={`px-2 py-1 text-xs rounded ${product.inStock ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </div>
                    <div className="flex items-center text-xs text-gray-600 mb-3">
                      <span className="text-yellow-500">★</span>
                      <span className="ml-1">
                        {product.rating} ({product.reviews} reviews)
                      </span>
                    </div>
                    <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm">
                      View Details
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No products found matching your filters.</p>
              <button
                onClick={() =>
                  setFilters({
                    category: 'all',
                    priceRange: 'all',
                    inStock: false,
                  })
                }
                className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
