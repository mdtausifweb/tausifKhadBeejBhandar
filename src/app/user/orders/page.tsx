'use client';

import React, { useState } from 'react';
import Link from 'next/link';

interface Order {
  id: string;
  date: string;
  amount: string;
  status: 'Delivered' | 'Shipped' | 'Processing' | 'Cancelled';
  items: number;
}

export default function Orders() {
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const orders: Order[] = [
    { id: 'ORD-102', date: '2025-12-24', amount: 'Rs. 2,500', status: 'Delivered', items: 3 },
    { id: 'ORD-115', date: '2025-12-20', amount: 'Rs. 1,800', status: 'Shipped', items: 2 },
    { id: 'ORD-121', date: '2025-12-18', amount: 'Rs. 3,200', status: 'Processing', items: 4 },
    { id: 'ORD-089', date: '2025-12-10', amount: 'Rs. 1,200', status: 'Delivered', items: 2 },
    { id: 'ORD-078', date: '2025-12-05', amount: 'Rs. 4,500', status: 'Delivered', items: 5 },
  ];

  const filteredOrders = filterStatus === 'all' ? orders : orders.filter((o) => o.status === filterStatus);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-green-100 text-green-700';
      case 'Shipped':
        return 'bg-blue-100 text-blue-700';
      case 'Processing':
        return 'bg-yellow-100 text-yellow-700';
      case 'Cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Orders</h1>

      <div className="mb-8 flex flex-wrap gap-2">
        {['all', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded font-semibold transition-colors ${
              filterStatus === status
                ? 'bg-blue-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {status === 'all' ? 'All Orders' : status}
          </button>
        ))}
      </div>

      {filteredOrders.length > 0 ? (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <Link key={order.id} href={`/user/orders/${order.id}`}>
              <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <p className="font-bold text-lg">{order.id}</p>
                      <span className={`text-xs font-semibold px-3 py-1 rounded ${getStatusColor(order.status)}`}>
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">Order Date: {order.date}</p>
                    <p className="text-sm text-gray-600">{order.items} items</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">{order.amount}</p>
                    <button className="mt-2 text-blue-600 hover:text-blue-800 font-semibold text-sm">
                      View Details →
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <p className="text-gray-600 text-lg mb-4">No orders found</p>
          <Link href="/products">
            <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-semibold">
              Continue Shopping
            </button>
          </Link>
        </div>
      )}
    </main>
  );
}
