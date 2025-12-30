'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface Props {
  params: Promise<{
    orderId: string;
  }>;
}

export default function OrderDetails({ params }: Props) {
  const [orderId, setOrderId] = useState<string>('');

  useEffect(() => {
    params.then(({ orderId }) => setOrderId(orderId));
  }, [params]);

  const order = {
    id: orderId,
    date: '2025-12-24',
    status: 'Delivered',
    total: 2500,
    subtotal: 2300,
    shipping: 200,
    tax: 0,
    items: [
      {
        id: '1',
        name: 'Organic Fertilizer NPK 15-15-15',
        quantity: 2,
        price: 1250,
        image: 'Product Image',
      },
      {
        id: '2',
        name: 'Pesticide Spray 500ml',
        quantity: 1,
        price: 850,
        image: 'Product Image',
      },
    ],
    shipping_address: {
      name: 'Muhammad Ahmed',
      address: 'Farm House, Lahore',
      city: 'Lahore',
      postalCode: '54000',
      phone: '03001234567',
    },
    timeline: [
      { status: 'Order Placed', date: '2025-12-24 10:30 AM', icon: '📦' },
      { status: 'Processing', date: '2025-12-24 02:00 PM', icon: '⚙️' },
      { status: 'Shipped', date: '2025-12-25 08:00 AM', icon: '🚚' },
      { status: 'Delivered', date: '2025-12-26 05:00 PM', icon: '✓' },
    ],
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <Link href="/user/orders">
        <button className="text-blue-600 hover:text-blue-800 mb-6 font-semibold">← Back to Orders</button>
      </Link>

      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">Order {order.id}</h1>
              <p className="text-gray-600">Order Date: {order.date}</p>
            </div>
            <span className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
              {order.status}
            </span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Order Status</h2>
          <div className="space-y-4">
            {order.timeline.map((step, idx) => (
              <div key={idx} className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-10 w-10 rounded-full bg-green-100">
                    <span className="text-lg">{step.icon}</span>
                  </div>
                </div>
                <div className="ml-4">
                  <p className="font-semibold text-lg">{step.status}</p>
                  <p className="text-sm text-gray-600">{step.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-2xl font-bold mb-6">Order Items</h2>
          <div className="space-y-4">
            {order.items.map((item) => (
              <div key={item.id} className="flex gap-4 pb-4 border-b">
                <div className="bg-gray-200 h-20 w-20 rounded flex items-center justify-center flex-shrink-0">
                  <span className="text-gray-400 text-xs text-center">{item.image}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-lg">Rs. {(item.quantity * item.price).toLocaleString()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
