'use client';

import React from 'react';
import Link from 'next/link';

interface LowStockProduct {
  id: string;
  name: string;
  currentStock: number;
  minStock: number;
  category: string;
}

export const LowStockAlerts: React.FC = () => {
  const lowStockProducts: LowStockProduct[] = [
    { id: '1', name: 'Organic Fertilizer NPK', currentStock: 5, minStock: 20, category: 'Fertilizers' },
    { id: '2', name: 'Pesticide Spray 500ml', currentStock: 8, minStock: 25, category: 'Pesticides' },
    { id: '3', name: 'Hand Sprayer Pump', currentStock: 3, minStock: 15, category: 'Tools' },
    { id: '4', name: 'Fungicide Powder 1kg', currentStock: 12, minStock: 30, category: 'Pesticides' },
  ];

  const getStockStatus = (current: number, min: number) => {
    const percentage = (current / min) * 100;
    if (percentage < 30) return { label: 'Critical', color: '#ef4444' };
    if (percentage < 50) return { label: 'Low', color: '#f59e0b' };
    return { label: 'Warning', color: '#fbbf24' };
  };

  return (
    <div className="low-stock-card">
      <div className="card-header">
        <h3>Low Stock Alerts</h3>
        <Link href="/admin/products?filter=low-stock" className="view-all">View All →</Link>
      </div>
      <div className="low-stock-list">
        {lowStockProducts.map((product) => {
          const status = getStockStatus(product.currentStock, product.minStock);
          return (
            <div key={product.id} className="low-stock-item">
              <div className="stock-info">
                <h4>{product.name}</h4>
                <p className="stock-category">{product.category}</p>
                <div className="stock-details">
                  <span className="stock-current">Current: {product.currentStock} units</span>
                  <span className="stock-min">Min: {product.minStock} units</span>
                </div>
              </div>
              <div className="stock-status">
                <span className="status-badge" style={{ backgroundColor: `${status.color}15`, color: status.color }}>
                  {status.label}
                </span>
                <div className="stock-bar">
                  <div
                    className="stock-fill"
                    style={{
                      width: `${(product.currentStock / product.minStock) * 100}%`,
                      backgroundColor: status.color,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

