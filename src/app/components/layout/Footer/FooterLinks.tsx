'use client';

import React from 'react';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterLinksProps {
  title?: string;
  links?: FooterLink[];
}

const defaultLinks: FooterLink[] = [
  { label: 'Shop Products', href: '/products' },
  { label: 'Fertilizers', href: '/categories/fertilizers' },
  { label: 'Pesticides', href: '/categories/pesticides' },
  { label: 'Tools & Equipment', href: '/categories/tools' },
  { label: 'Resources & Guides', href: '/categories/resources' },
  { label: 'Blog', href: '/blog' },
];

const categoryLinks: FooterLink[] = [
  { label: 'Organic Fertilizers', href: '/categories/fertilizers/organic' },
  { label: 'Inorganic Fertilizers', href: '/categories/fertilizers/inorganic' },
  { label: 'NPK Blends', href: '/categories/fertilizers/npk' },
  { label: 'Insecticides', href: '/categories/pesticides/insecticides' },
  { label: 'Fungicides', href: '/categories/pesticides/fungicides' },
  { label: 'Herbicides', href: '/categories/pesticides/herbicides' },
];

export const FooterLinks: React.FC<FooterLinksProps> = ({ 
  title = 'Quick Links',
  links = defaultLinks 
}) => {
  return (
    <div className="footer-links">
      <h3 className="links-title">{title}</h3>
      <ul className="links-list">
        {links.map((link, index) => (
          <li key={index}>
            <a href={link.href} className="footer-link">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
