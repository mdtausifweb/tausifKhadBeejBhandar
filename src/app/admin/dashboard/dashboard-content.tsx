'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { StatisticsCard } from './components/StatisticsCard';
import { RecentOrdersTable } from './components/RecentOrdersTable';
import { TopProducts } from './components/TopProducts';
import { SalesChart } from './components/SalesChart';
import './dashboard.css';

export default function AdminDashboard() {
  const [timeRange, setTimeRange] = useState('month');

  // Mock statistics data
  const statistics = [
    {
      title: 'Total Revenue',
      value: 'Rs. 1,24,500',
      change: '+12.5%',
      icon: '💰',
      trend: 'up' as const,
    },
    {
      title: 'Total Orders',
      value: '456',
      change: '+8.2%',
      icon: '📦',
      trend: 'up' as const,
    },
    {
      title: 'Total Customers',
      value: '1,234',
      change: '+5.3%',
      icon: '👥',
      trend: 'up' as const,
    },
    {
      title: 'Products Listed',
      value: '89',
      change: '+2.1%',
      icon: '🛍️',
      trend: 'up' as const,
    },
  ];

  const recentOrders = [
    {
      id: 'ORD-001',
      customer: 'Ahmed Khan',
      amount: 'Rs. 2,500',
      status: 'Delivered',
      date: '2025-12-28',
    },
    {
      id: 'ORD-002',
      customer: 'Fatima Ali',
      amount: 'Rs. 1,800',
      status: 'Shipped',
      date: '2025-12-27',
    },
    {
      id: 'ORD-003',
      customer: 'Muhammad Hassan',
      amount: 'Rs. 3,200',
      status: 'Processing',
      date: '2025-12-27',
    },
    {
      id: 'ORD-004',
      customer: 'Ayesha Malik',
      amount: 'Rs. 1,500',
      status: 'Pending',
      date: '2025-12-26',
    },
  ];

  const topProducts = [
    { name: 'Organic Fertilizer NPK 15-15-15', sales: 245, revenue: 'Rs. 24,500' },
    { name: 'Pesticide Spray 500ml', sales: 189, revenue: 'Rs. 18,900' },
    { name: 'Hand Sprayer Pump', sales: 156, revenue: 'Rs. 15,600' },
    { name: 'Fungicide Powder 1kg', sales: 134, revenue: 'Rs. 13,400' },
    { name: 'Leaf Mulch Premium', sales: 98, revenue: 'Rs. 9,800' },
  ];

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <h1>Dashboard Overview</h1>
        <p>Welcome back! Here's your business summary.</p>
      </div>

      {/* Statistics Cards */}
      <section className="statistics-section">
        <div className="statistics-grid">
          {statistics.map((stat, index) => (
            <StatisticsCard key={index} {...stat} />
          ))}
        </div>
      </section>

      {/* Charts and Tables Section */}
      <div className="dashboard-content">
        {/* Sales Chart */}
        <section className="chart-section">
          <SalesChart />
        </section>

        {/* Recent Orders */}
        <section className="orders-section">
          <RecentOrdersTable orders={recentOrders} />
        </section>
      </div>

      {/* Top Products */}
      <section className="products-section">
        <TopProducts products={topProducts} />
      </section>
    </div>
  );
}
