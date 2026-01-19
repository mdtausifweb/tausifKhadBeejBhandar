'use client';

import React, { useState } from 'react';
import { TESTIMONIALS } from '@/app/lib/homePageData';

export const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const testimonial = TESTIMONIALS[activeIndex];

  return (
    <section className="testimonials">
      <div className="testimonials-content">
        <h2 className="testimonials-title">What Our Customers Say</h2>
        <p className="testimonials-subtitle">
          Real stories from farmers and agricultural professionals
        </p>

        <div className="testimonial-card">
          <div className="testimonial-text">
            <div className="quote-icon">"</div>
            <p className="testimonial-content">{testimonial.content}</p>

            <div className="testimonial-rating">
              {Array.from({ length: Math.floor(testimonial.rating) }).map((_, i) => (
                <span key={i} className="star">
                  ★
                </span>
              ))}
              {testimonial.rating % 1 !== 0 && <span className="star half">★</span>}
            </div>
          </div>

          <div className="testimonial-author">
            <img src={testimonial.image} alt={testimonial.name} className="author-image" />
            <div className="author-info">
              <h3 className="author-name">{testimonial.name}</h3>
              <p className="author-role">{testimonial.role}</p>
            </div>
          </div>
        </div>

        <div className="testimonials-navigation">
          <button className="nav-btn prev-btn" onClick={handlePrev} aria-label="Previous">
            ←
          </button>

          <div className="dots">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                className={`dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>

          <button className="nav-btn next-btn" onClick={handleNext} aria-label="Next">
            →
          </button>
        </div>
      </div>
    </section>
  );
};
