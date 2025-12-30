'use client';

import React, { useState } from 'react';
import './Header.css';
import { MainNav } from './MainNav';
import { SearchBar } from './SearchBar';
import { UserMenu } from './UserMenu';
import { CartIcon } from './CartIcon';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [language, setLanguage] = useState('en');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
  };

  return (
    <header className="header">
      {/* Top bar with language selector */}
      <div className="header-top">
        <div className="container">
          <div className="top-bar-content">
            <div className="language-selector">
              <select 
                value={language}
                onChange={(e) => handleLanguageChange(e.target.value)}
                className="language-select"
              >
                <option value="en">English</option>
                <option value="ur">اردو</option>
                <option value="ar">العربية</option>
              </select>
            </div>
            <div className="top-links">
              {isAuthenticated ? (
                <span className="welcome-text">Welcome back!</span>
              ) : (
                <>
                  <a href="/login" className="top-link">Sign In</a>
                  <span className="separator">|</span>
                  <a href="/register" className="top-link">Create Account</a>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="header-main">
        <div className="container">
          <div className="header-wrapper">
            {/* Logo */}
            <div className="logo-section">
              <a href="/" className="logo">
                <img src="/logo.png" alt="KHAD" className="logo-img" />
                <span className="logo-text">KHAD Shop</span>
              </a>
            </div>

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
                aria-label="Toggle menu"
              >
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
                <span className="hamburger-line"></span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation menu */}
      <nav className={`header-nav ${isMenuOpen ? 'mobile-open' : ''}`}>
        <div className="container">
          <MainNav isOpen={isMenuOpen} />
        </div>
      </nav>
    </header>
  );
};
