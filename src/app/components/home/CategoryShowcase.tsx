'use client';

import React from 'react';
import { CATEGORIES } from '@/app/lib/homePageData';

export const CategoryShowcase: React.FC = () => {
  return (
    <section className="category-showcase">
      <div className="showcase-content">
        <h2 className="showcase-title">Shop by Category</h2>
        <p className="showcase-subtitle">
          Explore our wide range of agricultural products
        </p>

        <div className="categories-grid">
          {CATEGORIES.map((category) => (
            <a
              key={category.id}
              href={`/categories/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
              className="category-card"
            >
              <div className="category-image-wrapper">
                <img src={category.image} alt={category.name} className="category-image" />
                <div className="category-overlay" />
              </div>

              <div className="category-content">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-name">{category.name}</h3>
                <p className="category-description">{category.description}</p>

                <div className="category-footer">
                  <span className="product-count">{category.productCount} products</span>
                  <span className="explore-arrow">→</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
