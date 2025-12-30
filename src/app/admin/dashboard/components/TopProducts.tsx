'use client';

import React from 'react';
import '../dashboard.css';

interface Product {
  name: string;
  sales: number;
  revenue: string;
}

interface TopProductsProps {
  products: Product[];
}

export const TopProducts: React.FC<TopProductsProps> = ({ products }) => {
  const maxSales = Math.max(...products.map((p) => p.sales));

  return (
    <div className="top-products-card">
      <div className="card-header">
        <h3>Top Selling Products</h3>
        <a href="/admin/products" className="view-all">View All →</a>
      </div>
      <div className="products-list">
        {products.map((product, index) => (
          <div key={index} className="product-item">
            <div className="product-rank">#{index + 1}</div>
            <div className="product-details">
              <h4>{product.name}</h4>
              <p>{product.sales} units sold</p>
            </div>
            <div className="product-stats">
              <div className="stat-bar">
                <div
                  className="stat-fill"
                  style={{ width: `${(product.sales / maxSales) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="product-revenue">{product.revenue}</div>
          </div>
        ))}
      </div>
    </div>
  );
};
