'use client';

import React, { useState } from 'react';

interface UserMenuProps {
  isAuthenticated?: boolean;
}

export const UserMenu: React.FC<UserMenuProps> = ({ isAuthenticated = false }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="user-menu">
      <button
        className="user-button"
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        aria-label="User menu"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
          <path d="M10 10C12.21 10 14 8.21 14 6C14 3.79 12.21 2 10 2C7.79 2 6 3.79 6 6C6 8.21 7.79 10 10 10ZM0 20V18C0 15.34 5.07 14 10 14C14.93 14 20 15.34 20 18V20H0Z"/>
        </svg>
        <span className="user-label">Account</span>
      </button>

      {/* Dropdown menu */}
      {isDropdownOpen && (
        <div className="user-dropdown">
          {isAuthenticated ? (
            <ul className="user-menu-list">
              <li><a href="/user/profile">My Profile</a></li>
              <li><a href="/user/orders">My Orders</a></li>
              <li><a href="/user/dashboard">Dashboard</a></li>
              <li><a href="/user/recommendations">Recommendations</a></li>
              <li className="divider"></li>
              <li><a href="/settings">Settings</a></li>
              <li><a href="/help">Help & Support</a></li>
              <li className="divider"></li>
              <li><a href="/logout" className="logout-link">Logout</a></li>
            </ul>
          ) : (
            <ul className="user-menu-list">
              <li><a href="/login">Sign In</a></li>
              <li><a href="/register">Create Account</a></li>
              <li className="divider"></li>
              <li><a href="/help">Help & Support</a></li>
            </ul>
          )}
        </div>
      )}
    </div>
  );
};
