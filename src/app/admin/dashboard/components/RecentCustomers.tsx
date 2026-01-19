'use client';

import React from 'react';
import Link from 'next/link';

interface Customer {
  id: string;
  name: string;
  email: string;
  joinDate: string;
  orders: number;
  totalSpent: string;
  avatar?: string;
}

export const RecentCustomers: React.FC = () => {
  const customers: Customer[] = [
    { id: '1', name: 'Ahmed Khan', email: 'ahmed@example.com', joinDate: '2025-12-28', orders: 5, totalSpent: 'Rs. 12,500' },
    { id: '2', name: 'Fatima Ali', email: 'fatima@example.com', joinDate: '2025-12-27', orders: 3, totalSpent: 'Rs. 8,200' },
    { id: '3', name: 'Muhammad Hassan', email: 'hassan@example.com', joinDate: '2025-12-26', orders: 8, totalSpent: 'Rs. 24,800' },
    { id: '4', name: 'Ayesha Malik', email: 'ayesha@example.com', joinDate: '2025-12-25', orders: 2, totalSpent: 'Rs. 4,500' },
  ];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="recent-customers-card">
      <div className="card-header">
        <h3>Recent Customers</h3>
        <Link href="/admin/users" className="view-all">View All →</Link>
      </div>
      <div className="customers-list">
        {customers.map((customer) => (
          <div key={customer.id} className="customer-item">
            <div className="customer-avatar">
              <span>{getInitials(customer.name)}</span>
            </div>
            <div className="customer-info">
              <h4>{customer.name}</h4>
              <p className="customer-email">{customer.email}</p>
              <div className="customer-stats">
                <span>{customer.orders} orders</span>
                <span>•</span>
                <span>{customer.totalSpent}</span>
              </div>
            </div>
            <div className="customer-date">
              <span>{new Date(customer.joinDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

