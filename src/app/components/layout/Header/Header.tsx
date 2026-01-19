'use client';

import React, { useState, useEffect } from 'react';
import { getLogoPlaceholder } from '@/app/utils/placeholders';
import { MainNav } from './MainNav';
import { SearchBar } from './SearchBar';
import { UserMenu } from './UserMenu';
import { CartIcon } from './CartIcon';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Close mobile menu when window is resized to desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header className="header" role="banner">
      <div className="header-main">
        <div className="container">
          <div className="header-wrapper">
            {/* Logo */}
            <div className="logo-section">
              <a href="/" className="logo" aria-label="KHAD Shop Home">
                <img 
                  src={getLogoPlaceholder('KHAD')} 
                  alt="KHAD Shop Logo" 
                  className="logo-img"
                  width="36"
                  height="36"
                />
                <span className="logo-text">KHAD Shop</span>
              </a>
            </div>

            {/* Navigation menu - Desktop */}
            <nav className="header-nav-desktop" aria-label="Main navigation">
              <MainNav isOpen={isMenuOpen} />
            </nav>

            {/* Search bar */}
            <div className="search-section">
              <SearchBar />
            </div>

            {/* Right section - User menu and Cart */}
            <div className="header-actions">
              <UserMenu isAuthenticated={isAuthenticated} />
              <CartIcon itemCount={cartCount} />

              {/* Mobile hamburger menu */}
              <button 
                className={`hamburger ${isMenuOpen ? 'active' : ''}`}
                onClick={toggleMenu}
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMenuOpen}
                type="button"
              >
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation menu - Mobile */}
      <nav 
        className={`header-nav-mobile ${isMenuOpen ? 'mobile-open' : ''}`}
        aria-label="Main navigation"
      >
        <div className="container">
          <MainNav isOpen={isMenuOpen} />
        </div>
      </nav>
    </header>
  );
};
