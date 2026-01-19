'use client';

import React, { useState } from 'react';

export const HeroBanner: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <section className="hero-banner">
      <div className="hero-background" />

      <div className="hero-content">
        <div className="hero-text">
          <span className="hero-badge">🌱 Welcome to KHAD</span>
          <h1 className="hero-title">Quality Farm Inputs for Maximum Yield</h1>
          <p className="hero-subtitle">
            Shop premium fertilizers, pesticides, and farming tools with fast delivery across Pakistan
          </p>

          <div className="hero-cta">
            <button className="primary-btn">
              <a href="/products">Shop Now</a>
            </button>
            <button className="secondary-btn">
              <a href="#featured">Explore Products</a>
            </button>
          </div>
        </div>

        <div className="hero-search">
          <h3 className="search-title">What are you looking for?</h3>
          <div className="search-box">
            <input
              type="text"
              placeholder="Search fertilizers, pesticides, tools..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="search-input"
            />
            <button onClick={handleSearch} className="search-btn">
              🔍
            </button>
          </div>

          <div className="popular-searches">
            <span>Popular:</span>
            <a href="/products?search=fertilizer">Fertilizers</a>
            <a href="/products?search=pesticide">Pesticides</a>
            <a href="/products?search=tools">Tools</a>
          </div>
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat">
          <span className="stat-value">15K+</span>
          <span className="stat-label">Active Customers</span>
        </div>
        <div className="stat">
          <span className="stat-value">50K+</span>
          <span className="stat-label">Orders Delivered</span>
        </div>
        <div className="stat">
          <span className="stat-value">4.8★</span>
          <span className="stat-label">Customer Rating</span>
        </div>
      </div>
    </section>
  );
};
