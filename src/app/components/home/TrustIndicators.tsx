'use client';

import React from 'react';
import { TRUST_BADGES } from '@/app/lib/homePageData';

export const TrustIndicators: React.FC = () => {
  return (
    <section className="trust-indicators">
      <div className="trust-content">
        <h2 className="trust-title">Why Choose KHAD?</h2>

        <div className="badges-grid">
          {TRUST_BADGES.map((badge) => (
            <div key={badge.id} className="trust-badge">
              <div className="badge-icon">{badge.icon}</div>
              <h3 className="badge-title">{badge.title}</h3>
              <p className="badge-description">{badge.description}</p>
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div className="certifications-section">
          <h3 className="certifications-title">Certifications & Awards</h3>
          <div className="certifications-grid">
            <div className="cert-badge">
              <div className="cert-icon">✓</div>
              <p>ISO 9001 Certified</p>
            </div>
            <div className="cert-badge">
              <div className="cert-icon">✓</div>
              <p>PGMI Member</p>
            </div>
            <div className="cert-badge">
              <div className="cert-icon">✓</div>
              <p>Trusted Business</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
