'use client';

import React from 'react';
import '../dashboard.css';

interface StatisticsCardProps {
  title: string;
  value: string;
  change: string;
  icon: string;
  trend: 'up' | 'down';
}

export const StatisticsCard: React.FC<StatisticsCardProps> = ({
  title,
  value,
  change,
  icon,
  trend,
}) => {
  return (
    <div className="statistics-card">
      <div className="card-icon">{icon}</div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-value">{value}</p>
        <span className={`card-change ${trend}`}>
          {trend === 'up' ? '📈' : '📉'} {change}
        </span>
      </div>
    </div>
  );
};
