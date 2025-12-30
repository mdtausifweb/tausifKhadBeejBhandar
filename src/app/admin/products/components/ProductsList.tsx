'use client';

import React, { useState } from 'react';
import '../../admin.css';

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  stock: number;
  status: string;
}

export const ProductsList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const products: Product[] = [
    {
      id: '1',
      name: 'Organic Fertilizer NPK 15-15-15',
      category: 'Fertilizers',
      price: 'Rs. 500',
      stock: 45,
      status: 'In Stock',
    },
    {
      id: '2',
      name: 'Pesticide Spray 500ml',
      category: 'Pesticides',
      price: 'Rs. 350',
      stock: 12,
      status: 'Low Stock',
    },
    {
      id: '3',
      name: 'Hand Sprayer Pump',
      category: 'Tools',
      price: 'Rs. 800',
      stock: 28,
      status: 'In Stock',
    },
    {
      id: '4',
      name: 'Fungicide Powder 1kg',
      category: 'Pesticides',
      price: 'Rs. 420',
      stock: 0,
      status: 'Out of Stock',
    },
  ];

  const categories = ['Fertilizers', 'Pesticides', 'Tools', 'Resources'];

  const filteredProducts = products.filter(
    (product) =>
      (filterCategory === 'all' || product.category === filterCategory) &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStockColor = (status: string) => {
    switch (status) {
      case 'In Stock':
        return 'stock-in';
      case 'Low Stock':
        return 'stock-low';
      case 'Out of Stock':
        return 'stock-out';
      default:
        return '';
    }
  };

  return (
    <div className="products-management">
      <div className="page-header">
        <h1>Product Management</h1>
        <a href="/admin/products/new" className="btn-primary">
          + Add New Product
        </a>
      </div>

      {/* Filters and Search */}
      <div className="filters-section">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="filter-select"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="bulk-actions">
          <button className="btn-secondary">📥 Import CSV</button>
          <button className="btn-secondary">📤 Export CSV</button>
        </div>
      </div>

      {/* Products Table */}
      <div className="table-wrapper">
        <table className="products-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td className="product-name">{product.name}</td>
                <td>{product.category}</td>
                <td className="price">{product.price}</td>
                <td className="stock">
                  <span className={`stock-indicator ${product.stock <= 15 ? 'warning' : ''}`}>
                    {product.stock} units
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${getStockColor(product.status)}`}>
                    {product.status}
                  </span>
                </td>
                <td>
                  <div className="action-buttons">
                    <a href={`/admin/products/${product.id}/edit`} className="btn-icon">
                      ✏️
                    </a>
                    <button className="btn-icon delete">🗑️</button>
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
