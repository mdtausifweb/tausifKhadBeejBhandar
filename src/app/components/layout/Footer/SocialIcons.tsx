'use client';

import React from 'react';

interface SocialLink {
  name: string;
  url: string;
  icon: string;
  label: string;
}

export const SocialIcons: React.FC = () => {
  const socialLinks: SocialLink[] = [
    {
      name: 'Facebook',
      url: 'https://facebook.com/khadshop',
      icon: '📘',
      label: 'Follow us on Facebook',
    },
    {
      name: 'Instagram',
      url: 'https://instagram.com/khadshop',
      icon: '📷',
      label: 'Follow us on Instagram',
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com/khadshop',
      icon: '𝕏',
      label: 'Follow us on Twitter',
    },
    {
      name: 'YouTube',
      url: 'https://youtube.com/@khadshop',
      icon: '▶️',
      label: 'Subscribe on YouTube',
    },
    {
      name: 'TikTok',
      url: 'https://tiktok.com/@khadshop',
      icon: '🎵',
      label: 'Follow us on TikTok',
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com/company/khadshop',
      icon: '💼',
      label: 'Follow us on LinkedIn',
    },
  ];

  return (
    <div className="social-icons">
      <h4 className="social-title">Follow Us</h4>
      <div className="social-links">
        {socialLinks.map((link) => (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            title={link.label}
            aria-label={link.label}
          >
            <span className="social-icon">{link.icon}</span>
            <span className="social-name">{link.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
};
