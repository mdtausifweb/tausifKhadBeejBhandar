'use client';

import React, { useState, useEffect, useRef } from 'react';

interface UserMenuProps {
  isAuthenticated?: boolean;
}

export const UserMenu: React.FC<UserMenuProps> = ({ isAuthenticated = false }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: Event) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('touchstart', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const toggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleLinkClick = () => {
    setIsDropdownOpen(false);
  };

  return (
    <div className="user-menu" ref={menuRef}>
      <button
        className="user-button"
        onClick={toggleDropdown}
        aria-label="User menu"
        aria-expanded={isDropdownOpen}
        aria-haspopup="true"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path d="M10 10C12.21 10 14 8.21 14 6C14 3.79 12.21 2 10 2C7.79 2 6 3.79 6 6C6 8.21 7.79 10 10 10ZM0 20V18C0 15.34 5.07 14 10 14C14.93 14 20 15.34 20 18V20H0Z"/>
        </svg>
        <span className="user-label">Account</span>
      </button>

      {/* Dropdown menu */}
      {isDropdownOpen && (
        <div className="user-dropdown" role="menu">
          {isAuthenticated ? (
            <ul className="user-menu-list">
              <li>
                <a href="/user/profile" onClick={handleLinkClick} role="menuitem">
                  My Profile
                </a>
              </li>
              <li>
                <a href="/user/orders" onClick={handleLinkClick} role="menuitem">
                  My Orders
                </a>
              </li>
              <li>
                <a href="/user/dashboard" onClick={handleLinkClick} role="menuitem">
                  Dashboard
                </a>
              </li>
              <li>
                <a href="/user/recommendations" onClick={handleLinkClick} role="menuitem">
                  Recommendations
                </a>
              </li>
              <li className="divider" role="separator"></li>
              <li>
                <a href="/settings" onClick={handleLinkClick} role="menuitem">
                  Settings
                </a>
              </li>
              <li>
                <a href="/help" onClick={handleLinkClick} role="menuitem">
                  Help & Support
                </a>
              </li>
              <li className="divider" role="separator"></li>
              <li>
                <a href="/logout" className="logout-link" onClick={handleLinkClick} role="menuitem">
                  Logout
                </a>
              </li>
            </ul>
          ) : (
            <ul className="user-menu-list">
              <li>
                <a href="/login" onClick={handleLinkClick} role="menuitem">
                  Sign In
                </a>
              </li>
              <li>
                <a href="/register" onClick={handleLinkClick} role="menuitem">
                  Create Account
                </a>
              </li>
              <li className="divider" role="separator"></li>
              <li>
                <a href="/help" onClick={handleLinkClick} role="menuitem">
                  Help & Support
                </a>
              </li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
