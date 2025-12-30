'use client';

import React, { useState } from 'react';
import '../../admin.css';

interface Order {
  id: string;
  customer: string;
  amount: string;
  status: 'Pending' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  date: string;
  items: number;
}

export const OrdersList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const orders: Order[] = [
    {
      id: 'ORD-001',
      customer: 'Ahmed Khan',
      amount: 'Rs. 2,500',
      status: 'Delivered',
      date: '2025-12-28',
      items: 3,
    },
    {
      id: 'ORD-002',
      customer: 'Fatima Ali',
      amount: 'Rs. 1,800',
      status: 'Shipped',
      date: '2025-12-27',
      items: 2,
    },
    {
      id: 'ORD-003',
      customer: 'Muhammad Hassan',
      amount: 'Rs. 3,200',
      status: 'Processing',
      date: '2025-12-27',
      items: 4,
    },
    {
      id: 'ORD-004',
      customer: 'Ayesha Malik',
      amount: 'Rs. 1,500',
      status: 'Pending',
      date: '2025-12-26',
      items: 1,
    },
  ];

  const statuses = ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'];

  const filteredOrders = orders.filter(
    (order) =>
      (filterStatus === 'all' || order.status === filterStatus) &&
      (order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const getStatusClass = (status: string) => {
    return `status-${status.toLowerCase()}`;
  };

  const handleStatusChange = (orderId: string, newStatus: string) => {
    console.log(`Update order ${orderId} to ${newStatus}`);
    // TODO: API call
  };

  return (
    <div className="orders-management">
      <div className="page-header">
        <h1>Order Management</h1>
        <div className="header-stats">
          <span>Total Orders: {orders.length}</span>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by Order ID or Customer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Status</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <button className="btn-secondary">📤 Export Orders</button>
      </div>

      {/* Orders Table */}
      <div className="table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Items</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map((order) => (
              <tr key={order.id}>
                <td className="order-id">{order.id}</td>
                <td>{order.customer}</td>
                <td>{order.items}</td>
                <td className="price">{order.amount}</td>
                <td>
                  <select
                    value={order.status}
                    onChange={(e) => handleStatusChange(order.id, e.target.value)}
                    className={`status-select ${getStatusClass(order.status)}`}
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
                <td>{order.date}</td>
                <td>
                  <div className="action-buttons">
                    <a href={`/admin/orders/${order.id}`} className="btn-icon">
                      👁️
                    </a>
                    <button className="btn-icon">🧾</button>
                    <button className="btn-icon">💬</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
