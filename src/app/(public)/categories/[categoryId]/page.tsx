'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface Props {
  params: Promise<{
    categoryId: string;
  }>;
}

export default function Category({ params }: Props) {
  const [categoryId, setCategoryId] = useState<string>('');
  const [filters, setFilters] = useState({
    priceRange: 'all',
    rating: 'all',
  });

  useEffect(() => {
    params.then(({ categoryId }) => setCategoryId(categoryId));
  }, [params]);

  // Map category ID to category name
  const categoryMap: { [key: string]: string } = {
    fertilizers: 'Fertilizers',
    pesticides: 'Pesticides',
    tools: 'Tools',
    seeds: 'Seeds',
  };

  const categoryName = categoryMap[categoryId.toLowerCase()] || categoryId;

  // Mock category data
  const categoryData = {
    name: categoryName,
    description: `Browse our complete range of ${categoryName} for farming. We offer high-quality, affordable products with fast delivery across Pakistan.`,
    products: [
      {
        id: '1',
        name: 'Organic Fertilizer NPK 15-15-15',
        price: 1250,
        rating: 4.5,
        reviews: 24,
        inStock: true,
      },
      {
        id: '2',
        name: 'DAP Fertilizer 50kg',
        price: 3200,
        rating: 4.3,
        reviews: 18,
        inStock: true,
      },
      {
        id: '3',
        name: 'Urea 46% 50kg',
        price: 2800,
        rating: 4.6,
        reviews: 32,
        inStock: true,
      },
      {
        id: '4',
        name: 'Potassium Nitrate 25kg',
        price: 4500,
        rating: 4.4,
        reviews: 15,
        inStock: true,
      },
      {
        id: '5',
        name: 'Calcium Nitrate 25kg',
        price: 3500,
        rating: 4.2,
        reviews: 12,
        inStock: false,
      },
      {
        id: '6',
        name: 'Magnesium Sulphate 25kg',
        price: 2200,
        rating: 4.7,
        reviews: 28,
        inStock: true,
      },
    ],
  };

  const filteredProducts = categoryData.products.filter((p) => {
    if (filters.rating !== 'all') {
      const minRating = parseInt(filters.rating);
      if (p.rating < minRating) return false;
    }
    return true;
  });

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Category Header */}
      <div className="mb-12">
        <div className="flex items-center text-sm text-gray-600 mb-4">
          <Link href="/products" className="hover:text-blue-600">
            Products
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{categoryName}</span>
        </div>
        <h1 className="text-4xl font-bold mb-4">{categoryName}</h1>
        <p className="text-gray-600 max-w-2xl">{categoryData.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Sidebar Filters */}
        <aside className="bg-gray-50 p-6 rounded-lg h-fit">
          <h2 className="text-lg font-bold mb-6">Filters</h2>

          {/* Price Range */}
          <div className="mb-8">
            <h3 className="font-semibold text-sm mb-4">Price Range</h3>
            <div className="space-y-3">
              {['all', '1000', '2500', '5000'].map((range) => (
                <label key={range} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="price"
                    value={range}
                    checked={filters.priceRange === range}
                    onChange={(e) => setFilters({ ...filters, priceRange: e.target.value })}
                    className="mr-2"
                  />
                  <span className="text-sm">
                    {range === 'all'
                      ? 'All Prices'
                      : range === '1000'
                        ? 'Under Rs. 1,000'
                        : range === '2500'
                          ? 'Rs. 1,000 - Rs. 2,500'
                          : 'Over Rs. 5,000'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Rating Filter */}
          <div className="mb-8">
            <h3 className="font-semibold text-sm mb-4">Rating</h3>
            <div className="space-y-3">
              {[
                { value: 'all', label: 'All Ratings' },
                { value: '4', label: '4★ & Up' },
                { value: '3', label: '3★ & Up' },
                { value: '2', label: '2★ & Up' },
              ].map((option) => (
                <label key={option.value} className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    name="rating"
                    value={option.value}
                    checked={filters.rating === option.value}
                    onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
                    className="mr-2"
                  />
                  <span className="text-sm">{option.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Reset Button */}
          <button
            onClick={() =>
              setFilters({
                priceRange: 'all',
                rating: 'all',
              })
            }
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 font-semibold"
          >
            Clear Filters
          </button>
        </aside>

        {/* Products Grid */}
        <div className="md:col-span-3">
          <div className="flex justify-between items-center mb-8">
            <p className="text-gray-600 font-semibold">{filteredProducts.length} products available</p>
            <select className="p-2 border rounded bg-white">
              <option>Sort by: Popularity</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
              <option>Top Rated</option>
            </select>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <Link key={product.id} href={`/products/${product.id}`}>
                  <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow cursor-pointer h-full">
                    <div className="bg-gradient-to-br from-gray-200 to-gray-300 h-48 rounded-t-lg flex items-center justify-center">
                      <span className="text-gray-400 text-center">
                        <div className="text-4xl mb-2">📦</div>
                        <div className="text-sm">Product Image</div>
                      </span>
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-sm mb-2 line-clamp-2 h-10">{product.name}</h3>

                      <div className="flex items-center mb-3">
                        <span className="text-yellow-500">★</span>
                        <span className="ml-1 text-xs text-gray-600">
                          {product.rating} ({product.reviews})
                        </span>
                      </div>

                      <div className="flex justify-between items-center mb-4">
                        <span className="text-xl font-bold text-green-600">Rs. {product.price.toLocaleString()}</span>
                        <span
                          className={`text-xs px-2 py-1 rounded ${
                            product.inStock
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                          }`}
                        >
                          {product.inStock ? 'In Stock' : 'Out'}
                        </span>
                      </div>

                      <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 text-sm font-semibold">
                        View Details
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 bg-gray-50 rounded-lg">
              <p className="text-gray-600 mb-4">No products match your filters</p>
              <button
                onClick={() =>
                  setFilters({
                    priceRange: 'all',
                    rating: 'all',
                  })
                }
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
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
