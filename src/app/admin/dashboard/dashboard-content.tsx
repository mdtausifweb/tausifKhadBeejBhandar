'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { StatisticsCard } from './components/StatisticsCard';
import { RecentOrdersTable } from './components/RecentOrdersTable';
import { TopProducts } from './components/TopProducts';
import { SalesChart } from './components/SalesChart';
import { OrderStatusChart } from './components/OrderStatusChart';
import { ActivityFeed } from './components/ActivityFeed';
import { LowStockAlerts } from './components/LowStockAlerts';
import { RecentCustomers } from './components/RecentCustomers';
import { NotificationsPanel } from './components/NotificationsPanel';

export default function AdminDashboard() {
  const [timeRange, setTimeRange] = useState('month');
  const [currentDateTime, setCurrentDateTime] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDateTime = (date: Date) => {
    return date.toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1000);
  };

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
    {
      title: 'Average Order Value',
      value: 'Rs. 2,730',
      change: '+4.2%',
      icon: '📊',
      trend: 'up' as const,
    },
    {
      title: 'Conversion Rate',
      value: '3.8%',
      change: '+0.5%',
      icon: '🎯',
      trend: 'up' as const,
    },
    {
      title: 'Pending Orders',
      value: '45',
      change: '-12.3%',
      icon: '⏳',
      trend: 'down' as const,
    },
    {
      title: 'Return Rate',
      value: '2.1%',
      change: '-0.8%',
      icon: '↩️',
      trend: 'down' as const,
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

  const quickActions = [
    { label: 'Add Product', icon: '➕', href: '/admin/products', color: '#10b981' },
    { label: 'New Order', icon: '📝', href: '/admin/orders', color: '#3b82f6' },
    { label: 'Add User', icon: '👤', href: '/admin/users', color: '#8b5cf6' },
    { label: 'View Reports', icon: '📊', href: '/admin/analytics', color: '#f59e0b' },
  ];

  return (
    <div className="admin-dashboard">
      <div className="dashboard-header">
        <div className="header-content">
          <div>
            <h1>Dashboard Overview</h1>
            <p>Welcome back! Here's your business summary.</p>
            <div className="date-time">{formatDateTime(currentDateTime)}</div>
          </div>
          <div className="header-actions">
            <button 
              className={`refresh-btn ${isRefreshing ? 'refreshing' : ''}`}
              onClick={handleRefresh}
              title="Refresh Dashboard"
            >
              <span className="refresh-icon">🔄</span>
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <section className="quick-actions-section">
        <h3 className="section-title">Quick Actions</h3>
        <div className="quick-actions-grid">
          {quickActions.map((action, index) => (
            <Link key={index} href={action.href} className="quick-action-card">
              <div className="quick-action-icon" style={{ backgroundColor: `${action.color}15`, color: action.color }}>
                <span>{action.icon}</span>
              </div>
              <span className="quick-action-label">{action.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Statistics Cards */}
      <section className="statistics-section">
        <h3 className="section-title">Key Metrics</h3>
        <div className="statistics-grid">
          {statistics.map((stat, index) => {
            const getHref = () => {
              switch (index) {
                case 0: return '/admin/analytics';
                case 1: return '/admin/orders';
                case 2: return '/admin/users';
                case 3: return '/admin/products';
                case 4: return '/admin/analytics';
                case 5: return '/admin/analytics';
                case 6: return '/admin/orders?status=pending';
                case 7: return '/admin/orders?filter=returns';
                default: return '/admin/dashboard';
              }
            };
            
            return (
              <Link 
                key={index} 
                href={getHref()}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <StatisticsCard {...stat} />
              </Link>
            );
          })}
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

      {/* Second Row - Order Status and Activity */}
      <div className="dashboard-content-row-2">
        {/* Order Status Chart */}
        <section className="order-status-section">
          <OrderStatusChart />
        </section>

        {/* Activity Feed */}
        <section className="activity-section">
          <ActivityFeed />
        </section>
      </div>

      {/* Third Row - Alerts and Customers */}
      <div className="dashboard-content-row-3">
        {/* Low Stock Alerts */}
        <section className="alerts-section">
          <LowStockAlerts />
        </section>

        {/* Recent Customers */}
        <section className="customers-section">
          <RecentCustomers />
        </section>

        {/* Notifications */}
        <section className="notifications-section">
          <NotificationsPanel />
        </section>
      </div>

      {/* Top Products */}
      <section className="products-section">
        <TopProducts products={topProducts} />
      </section>
    </div>
  );
}
