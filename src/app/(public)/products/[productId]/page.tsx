'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface Props {
  params: Promise<{
    productId: string;
  }>;
}

export default function ProductDetail({ params }: Props) {
  const [productId, setProductId] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [selectedTab, setSelectedTab] = useState('description');

  useEffect(() => {
    params.then(({ productId }) => setProductId(productId));
  }, [params]);

  // Mock product data - in real app, fetch from API
  const product = {
    id: productId,
    name: 'Organic Fertilizer NPK 15-15-15',
    price: 1250,
    originalPrice: 1500,
    rating: 4.5,
    reviewCount: 24,
    inStock: true,
    category: 'Fertilizers',
    sku: 'ORG-NPK-001',
    description: 'High-quality organic fertilizer with balanced NPK ratio ideal for all crops.',
    fullDescription:
      'Our premium organic fertilizer is specially formulated with a balanced NPK 15-15-15 ratio to provide all essential nutrients for optimal plant growth. Made from 100% natural ingredients, it improves soil health and increases crop yield.',
    specifications: [
      { label: 'NPK Ratio', value: '15-15-15' },
      { label: 'Weight', value: '25 kg' },
      { label: 'Organic Content', value: '100%' },
      { label: 'Shelf Life', value: '2 years' },
      { label: 'Origin', value: 'Pakistan' },
    ],
    images: ['Product Image 1', 'Product Image 2', 'Product Image 3'],
    reviews: [
      {
        id: 1,
        author: 'Farmer Ahmed',
        rating: 5,
        date: '2025-12-20',
        comment: 'Excellent product! Saw significant improvement in crop yield.',
      },
      {
        id: 2,
        author: 'Malik Hassan',
        rating: 4,
        date: '2025-12-18',
        comment: 'Good quality, delivery was fast.',
      },
    ],
  };

  const relatedProducts = [
    { id: '2', name: 'DAP Fertilizer 50kg', price: 3200 },
    { id: '3', name: 'Urea 46% 50kg', price: 2800 },
    { id: '4', name: 'Potassium Nitrate 25kg', price: 4500 },
  ];

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-600 mb-8">
        <Link href="/products" className="hover:text-blue-600">
          Products
        </Link>
        <span className="mx-2">/</span>
        <span>{product.category}</span>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Product Images */}
        <div>
          <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center mb-4">
            <span className="text-gray-400 text-lg">Main Product Image</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {product.images.map((img, idx) => (
              <div key={idx} className="bg-gray-200 h-20 rounded flex items-center justify-center cursor-pointer hover:bg-gray-300">
                <span className="text-gray-400 text-xs text-center">{img}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="mb-4">
            <span className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded">{product.category}</span>
          </div>

          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>

          <div className="flex items-center mb-6">
            <div className="flex text-yellow-500">
              {'★'.repeat(Math.floor(product.rating))}
              {'☆'.repeat(5 - Math.floor(product.rating))}
            </div>
            <span className="ml-2 text-sm text-gray-600">({product.reviewCount} reviews)</span>
          </div>

          <div className="mb-6">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-green-600">Rs. {product.price.toLocaleString()}</span>
              <span className="text-lg text-gray-500 line-through">Rs. {product.originalPrice.toLocaleString()}</span>
              <span className="ml-2 bg-red-100 text-red-700 px-3 py-1 rounded text-sm font-semibold">
                {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% OFF
              </span>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 p-4 rounded mb-6">
            <p className="text-green-700 font-semibold">✓ In Stock - Ready to Ship</p>
            <p className="text-sm text-green-600 mt-1">Free shipping on orders over Rs. 3,000</p>
          </div>

          <p className="text-gray-700 mb-6">{product.description}</p>

          <div className="border-t border-b py-6 mb-6">
            <div className="mb-4">
              <label className="text-sm font-semibold mb-2 block">Quantity</label>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 border rounded hover:bg-gray-100"
                >
                  −
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-16 text-center border rounded py-2"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 border rounded hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          <div className="flex gap-4 mb-6">
            <button className="flex-1 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-semibold">
              Add to Cart
            </button>
            <button className="flex-1 border border-blue-600 text-blue-600 py-3 rounded-lg hover:bg-blue-50 font-semibold">
              Buy Now
            </button>
          </div>

          <div className="bg-gray-50 p-4 rounded text-sm text-gray-700 space-y-2">
            <p>
              <strong>SKU:</strong> {product.sku}
            </p>
            <p>
              <strong>Seller:</strong> KHAD Shop
            </p>
            <p>
              <strong>Warranty:</strong> 100% Genuine Product
            </p>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mb-12">
        <div className="flex border-b mb-6">
          {['description', 'specifications', 'reviews'].map((tab) => (
            <button
              key={tab}
              onClick={() => setSelectedTab(tab)}
              className={`px-6 py-3 font-semibold capitalize ${
                selectedTab === tab ? 'border-b-2 border-blue-600 text-blue-600' : 'text-gray-600'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {selectedTab === 'description' && (
          <div className="prose max-w-none">
            <h2 className="text-2xl font-bold mb-4">Product Description</h2>
            <p className="text-gray-700 mb-4">{product.fullDescription}</p>
            <h3 className="text-lg font-semibold mt-6 mb-3">Benefits</h3>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Improves soil structure and water retention</li>
              <li>Increases crop yield by up to 30%</li>
              <li>Contains essential macro and micronutrients</li>
              <li>Environmentally friendly and sustainable</li>
              <li>Suitable for all crop types</li>
            </ul>
          </div>
        )}

        {selectedTab === 'specifications' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Specifications</h2>
            <table className="w-full">
              <tbody>
                {product.specifications.map((spec, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-50' : ''}>
                    <td className="py-3 px-4 font-semibold text-gray-700">{spec.label}</td>
                    <td className="py-3 px-4 text-gray-600">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {selectedTab === 'reviews' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
            <div className="space-y-6">
              {product.reviews.map((review) => (
                <div key={review.id} className="border-b pb-6">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 bg-gray-300 rounded-full" />
                      <div>
                        <p className="font-semibold">{review.author}</p>
                        <p className="text-sm text-gray-600">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex text-yellow-500">{'★'.repeat(review.rating)}</div>
                  </div>
                  <p className="text-gray-700">{review.comment}</p>
                </div>
              ))}
            </div>
            <button className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
              Write a Review
            </button>
          </div>
        )}
      </div>

      {/* Related Products */}
      <div>
        <h2 className="text-2xl font-bold mb-6">Related Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedProducts.map((p) => (
            <Link key={p.id} href={`/products/${p.id}`}>
              <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow">
                <div className="bg-gray-200 h-40 rounded-t-lg flex items-center justify-center">
                  <span className="text-gray-400">Product Image</span>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm mb-2">{p.name}</h3>
                  <p className="text-lg font-bold text-green-600">Rs. {p.price.toLocaleString()}</p>
                  <button className="w-full bg-blue-600 text-white py-2 rounded mt-3 hover:bg-blue-700 text-sm">
                    View Product
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
