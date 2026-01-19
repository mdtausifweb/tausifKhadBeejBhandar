'use client';

import React from 'react';
import { Newsletter } from './Newsletter';
import { SocialIcons } from './SocialIcons';
import { getLogoPlaceholder, getCertificationPlaceholder } from '../../../utils/placeholders';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info Section */}
            <div className="footer-section company-info">
              <div className="company-logo">
                <img src={getLogoPlaceholder('KHAD')} alt="KHAD" className="logo-img" />
                <h2 className="company-name">KHAD Shop</h2>
              </div>
              <p className="company-mission">
                KHAD is committed to providing premium agricultural products and resources to help farmers and gardeners achieve their best results.
              </p>
              <div className="contact-info">
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <a href="tel:+923001234567">+92 (300) 123-4567</a>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <a href="mailto:support@khad.com">support@khad.com</a>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span>Karachi, Pakistan</span>
                </div>
              </div>
            </div>

            {/* Quick Links Section */}
            <div className="footer-section quick-links">
              <h3 className="section-title">Quick Links</h3>
              <ul className="links-list">
                <li><a href="/products">Shop Products</a></li>
                <li><a href="/categories/fertilizers">Fertilizers</a></li>
                <li><a href="/categories/pesticides">Pesticides</a></li>
                <li><a href="/categories/tools">Tools</a></li>
                <li><a href="/blog">Blog & Resources</a></li>
                <li><a href="/faq">FAQ</a></li>
              </ul>
            </div>

            {/* Product Categories Section */}
            <div className="footer-section product-categories">
              <h3 className="section-title">Categories</h3>
              <ul className="links-list">
                <li><a href="/categories/fertilizers/organic">Organic Fertilizers</a></li>
                <li><a href="/categories/fertilizers/inorganic">Inorganic Fertilizers</a></li>
                <li><a href="/categories/pesticides/insecticides">Insecticides</a></li>
                <li><a href="/categories/pesticides/fungicides">Fungicides</a></li>
                <li><a href="/categories/tools/hand-tools">Hand Tools</a></li>
                <li><a href="/categories/tools/power-tools">Power Tools</a></li>
              </ul>
            </div>

            {/* Company Links Section */}
            <div className="footer-section company-links">
              <h3 className="section-title">Company</h3>
              <ul className="links-list">
                <li><a href="/about">About Us</a></li>
                <li><a href="/contact">Contact Us</a></li>
                <li><a href="/careers">Careers</a></li>
                <li><a href="/press">Press</a></li>
                <li><a href="/sustainability">Sustainability</a></li>
                <li><a href="/newsroom">Newsroom</a></li>
              </ul>
            </div>

            {/* Newsletter Section */}
            <div className="footer-section newsletter-section">
              <Newsletter />
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges Section */}
      <div className="trust-badges-section">
        <div className="container">
          <div className="trust-badges-grid">
            <div className="trust-badge">
              <span className="badge-icon">✓</span>
              <div className="badge-content">
                <h4>100% Authentic</h4>
                <p>Genuine products guaranteed</p>
              </div>
            </div>
            <div className="trust-badge">
              <span className="badge-icon">🚚</span>
              <div className="badge-content">
                <h4>Fast Delivery</h4>
                <p>Free shipping on orders over Rs. 2000</p>
              </div>
            </div>
            <div className="trust-badge">
              <span className="badge-icon">🔒</span>
              <div className="badge-content">
                <h4>Secure Payment</h4>
                <p>SSL encrypted transactions</p>
              </div>
            </div>
            <div className="trust-badge">
              <span className="badge-icon">🤝</span>
              <div className="badge-content">
                <h4>24/7 Support</h4>
                <p>Dedicated customer service</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Certifications & Social Media Section */}
      <div className="footer-secondary">
        <div className="container">
          <div className="secondary-content">
            {/* Certifications */}
            <div className="certifications">
              <h4 className="certifications-title">Certifications & Awards</h4>
              <div className="certification-badges">
                <div className="cert-badge">
                  <img src={getCertificationPlaceholder('ISO 9001')} alt="ISO 9001 Certified" title="ISO 9001 Certified" />
                </div>
                <div className="cert-badge">
                  <img src={getCertificationPlaceholder('PGMI Member')} alt="PGMI Member" title="PGMI Member" />
                </div>
                <div className="cert-badge">
                  <img src={getCertificationPlaceholder('Trusted')} alt="Trusted Business" title="Trusted Business" />
                </div>
              </div>
            </div>

            {/* Social Media Links */}
            <SocialIcons />
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; {currentYear} KHAD Shop. All rights reserved.</p>
            </div>
            <div className="legal-links">
              <a href="/privacy-policy">Privacy Policy</a>
              <span className="separator">|</span>
              <a href="/terms-of-service">Terms of Service</a>
              <span className="separator">|</span>
              <a href="/refund-policy">Refund Policy</a>
              <span className="separator">|</span>
              <a href="/sitemap">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
