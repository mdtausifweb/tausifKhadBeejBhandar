'use client';

import React, { useState } from 'react';
import { FEATURED_PRODUCTS } from '@/app/lib/homePageData';

export const FeaturedProducts: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const productsPerSlide = 3;
  const totalSlides = Math.ceil(FEATURED_PRODUCTS.length / productsPerSlide);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalSlides);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const startIndex = currentIndex * productsPerSlide;
  const visibleProducts = FEATURED_PRODUCTS.slice(startIndex, startIndex + productsPerSlide);

  return (
    <section className="featured-products">
      <div className="featured-header">
        <h2 className="featured-title">Featured Products</h2>
        <p className="featured-subtitle">Top-rated products trusted by thousands of farmers</p>
      </div>

      <div className="carousel-wrapper">
        <button className="carousel-btn prev-btn" onClick={handlePrev} aria-label="Previous">
          ←
        </button>

        <div className="carousel-container">
          <div className="products-grid">
            {visibleProducts.map((product) => (
              <article key={product.id} className="product-card">
                <div className="product-image-wrapper">
                  <img src={product.image} alt={product.name} className="product-image" />
                  {!product.inStock && <span className="out-of-stock">Out of Stock</span>}
                </div>

                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>

                  <div className="product-rating">
                    <span className="stars">★★★★★</span>
                    <span className="rating-value">{product.rating}</span>
                    <span className="review-count">({product.reviews} reviews)</span>
                  </div>

                  <div className="product-footer">
                    <span className="product-price">Rs. {product.price.toLocaleString()}</span>
                    <button className="add-to-cart-btn" disabled={!product.inStock}>
                      {product.inStock ? 'Add to Cart' : 'Unavailable'}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <button className="carousel-btn next-btn" onClick={handleNext} aria-label="Next">
          →
        </button>
      </div>

      <div className="carousel-indicators">
        {Array.from({ length: totalSlides }).map((_, idx) => (
          <button
            key={idx}
            className={`indicator ${idx === currentIndex ? 'active' : ''}`}
            onClick={() => setCurrentIndex(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
};
