'use client';

import React from 'react';

interface CartIconProps {
  itemCount?: number;
}

export const CartIcon: React.FC<CartIconProps> = ({ itemCount = 0 }) => {
  return (
    <a href="/cart" className="cart-icon" aria-label={`Shopping cart with ${itemCount} items`}>
      <div className="cart-icon-wrapper">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="9" cy="21" r="1" fill="currentColor"/>
          <circle cx="20" cy="21" r="1" fill="currentColor"/>
          <path d="M1 1H5L7.68 14.39C7.77 14.8 8.02 15.15 8.37 15.37C8.73 15.59 9.15 15.67 9.56 15.62H19.5C19.99 15.62 20.45 15.37 20.7 14.95L23.42 6.5H6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
        {itemCount > 0 && (
          <span className="cart-badge">{itemCount > 99 ? '99+' : itemCount}</span>
        )}
      </div>
      <span className="cart-label">Cart</span>
    </a>
  );
};
