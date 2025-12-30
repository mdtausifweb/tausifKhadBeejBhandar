'use client';

import React, { useState } from 'react';

interface MainNavProps {
  isOpen?: boolean;
}

const categories = [
  { id: 1, name: 'Fertilizers', href: '/categories/fertilizers', subcategories: ['Organic', 'Inorganic', 'NPK Mix'] },
  { id: 2, name: 'Pesticides', href: '/categories/pesticides', subcategories: ['Insecticides', 'Fungicides', 'Herbicides'] },
  { id: 3, name: 'Tools', href: '/categories/tools', subcategories: ['Hand Tools', 'Power Tools', 'Accessories'] },
  { id: 4, name: 'Resources', href: '/categories/resources', subcategories: ['Guides', 'Videos', 'Articles'] },
];

export const MainNav: React.FC<MainNavProps> = ({ isOpen = false }) => {
  const [activeMegaMenu, setActiveMegaMenu] = useState<number | null>(null);

  return (
    <nav className="main-nav">
      <ul className="nav-menu">
        <li className="nav-item">
          <a href="/" className="nav-link">Home</a>
        </li>
        
        {categories.map((category) => (
          <li 
            key={category.id}
            className="nav-item mega-menu-item"
            onMouseEnter={() => setActiveMegaMenu(category.id)}
            onMouseLeave={() => setActiveMegaMenu(null)}
          >
            <a href={category.href} className="nav-link">
              {category.name}
            </a>
            
            {/* Mega menu dropdown */}
            <div className={`mega-menu ${activeMegaMenu === category.id ? 'active' : ''}`}>
              <div className="mega-menu-content">
                <div className="mega-menu-section">
                  <h4>{category.name}</h4>
                  <ul className="submenu-list">
                    {category.subcategories.map((sub) => (
                      <li key={sub}>
                        <a href={`${category.href}/${sub.toLowerCase().replace(/\s/g, '-')}`}>
                          {sub}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mega-menu-image">
                  <img 
                    src={`/images/category-${category.id}.jpg`} 
                    alt={category.name}
                    className="category-image"
                  />
                </div>
              </div>
            </div>
          </li>
        ))}

        <li className="nav-item">
          <a href="/blog" className="nav-link">Blog</a>
        </li>
        <li className="nav-item">
          <a href="/about" className="nav-link">About Us</a>
        </li>
        <li className="nav-item">
          <a href="/contact" className="nav-link">Contact</a>
        </li>
      </ul>
    </nav>
  );
};
