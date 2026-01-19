'use client';

import React, { useState, useEffect } from 'react';
import { getCategoryPlaceholder } from '../../../utils/placeholders';

interface MainNavProps {
  isOpen?: boolean;
}

interface Category {
  id: number;
  name: string;
  href: string;
  subcategories: string[];
}

const categories: Category[] = [
  { id: 1, name: 'Fertilizers', href: '/categories/fertilizers', subcategories: ['Organic', 'Inorganic', 'NPK Mix'] },
  { id: 2, name: 'Pesticides', href: '/categories/pesticides', subcategories: ['Insecticides', 'Fungicides', 'Herbicides'] },
  { id: 3, name: 'Tools', href: '/categories/tools', subcategories: ['Hand Tools', 'Power Tools', 'Accessories'] },
  { id: 4, name: 'Resources', href: '/categories/resources', subcategories: ['Guides', 'Videos', 'Articles'] },
];

const moreMenuItems = [
  { name: 'Tools', href: '/categories/tools' },
  { name: 'Resources', href: '/categories/resources' },
  { name: 'Blog', href: '/blog' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

export const MainNav: React.FC<MainNavProps> = ({ isOpen = false }) => {
  const [activeMegaMenu, setActiveMegaMenu] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleCategoryClick = (categoryId: number) => {
    if (isMobile) {
      setActiveMegaMenu(activeMegaMenu === categoryId ? null : categoryId);
    } else {
      // On desktop, clicking "More" should toggle it
      if (categoryId === 999) {
        setActiveMegaMenu(activeMegaMenu === 999 ? null : 999);
      }
    }
  };

  const handleMouseEnter = (categoryId: number) => {
    if (!isMobile) {
      setActiveMegaMenu(categoryId);
    }
  };

  const handleMouseLeave = () => {
    if (!isMobile) {
      setActiveMegaMenu(null);
    }
  };

  return (
    <nav className="main-nav" aria-label="Main navigation">
      <ul className="nav-menu" role="menubar">
        <li className="nav-item" role="none">
          <a href="/" className="nav-link" role="menuitem">Home</a>
        </li>
        
        {categories.slice(0, 2).map((category) => (
          <li 
            key={category.id}
            className="nav-item mega-menu-item"
            onMouseEnter={() => handleMouseEnter(category.id)}
            onMouseLeave={handleMouseLeave}
            role="none"
          >
            <a 
              href={category.href} 
              className="nav-link"
              onClick={() => handleCategoryClick(category.id)}
              role="menuitem"
              aria-haspopup="true"
              aria-expanded={activeMegaMenu === category.id}
            >
              {category.name}
            </a>
            
            {/* Mega menu dropdown */}
            <div 
              className={`mega-menu ${activeMegaMenu === category.id ? 'active' : ''}`}
              role="menu"
              aria-label={`${category.name} submenu`}
            >
              <div className="mega-menu-content">
                <div className="mega-menu-section">
                  <h4>{category.name}</h4>
                  <ul className="submenu-list">
                    {category.subcategories.map((sub) => (
                      <li key={sub} role="none">
                        <a 
                          href={`${category.href}/${sub.toLowerCase().replace(/\s/g, '-')}`}
                          role="menuitem"
                        >
                          {sub}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="mega-menu-image">
                  <img 
                    src={getCategoryPlaceholder(category.name)} 
                    alt={`${category.name} category`}
                    className="category-image"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </li>
        ))}

        {/* More Menu with Tools, Resources, Blog, About Us, Contact */}
        <li 
          className="nav-item mega-menu-item"
          onMouseEnter={() => handleMouseEnter(999)}
          onMouseLeave={handleMouseLeave}
          role="none"
        >
          <a 
            href="#" 
            className="nav-link"
            onClick={(e) => {
              e.preventDefault();
              handleCategoryClick(999);
            }}
            role="menuitem"
            aria-haspopup="true"
            aria-expanded={activeMegaMenu === 999}
          >
            More
          </a>
          
          {/* Mega menu dropdown for More items */}
          <div 
            className={`mega-menu mega-menu-simple ${activeMegaMenu === 999 ? 'active' : ''}`}
            role="menu"
            aria-label="More menu"
          >
            <div className="mega-menu-content">
              <div className="mega-menu-section">
                <h4>More</h4>
                <ul className="submenu-list">
                  {moreMenuItems.map((item) => (
                    <li key={item.name} role="none">
                      <a 
                        href={item.href}
                        role="menuitem"
                      >
                        {item.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </li>
      </ul>
    </nav>
  );
};
