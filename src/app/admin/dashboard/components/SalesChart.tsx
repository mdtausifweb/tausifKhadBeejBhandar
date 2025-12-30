'use client';

import React, { useState } from 'react';
import '../dashboard.css';

export const SalesChart: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'weekly' | 'monthly'>('weekly');

  const weeklyData = [
    { label: 'Mon', sales: 4200 },
    { label: 'Tue', sales: 5800 },
    { label: 'Wed', sales: 4600 },
    { label: 'Thu', sales: 6200 },
    { label: 'Fri', sales: 7400 },
    { label: 'Sat', sales: 8200 },
    { label: 'Sun', sales: 6800 },
  ];

  const monthlyData = [
    { label: 'Jan', sales: 45200 },
    { label: 'Feb', sales: 52800 },
    { label: 'Mar', sales: 48600 },
    { label: 'Apr', sales: 62200 },
    { label: 'May', sales: 74400 },
    { label: 'Jun', sales: 82200 },
    { label: 'Jul', sales: 78800 },
    { label: 'Aug', sales: 85600 },
    { label: 'Sep', sales: 92400 },
    { label: 'Oct', sales: 88200 },
    { label: 'Nov', sales: 95600 },
    { label: 'Dec', sales: 102400 },
  ];

  const data = timeRange === 'weekly' ? weeklyData : monthlyData;
  const maxSales = Math.max(...data.map((d) => d.sales));

  return (
    <div className="chart-card">
      <div className="card-header">
        <h3>Sales Overview</h3>
        <div className="chart-controls">
          <button
            className={`control-btn ${timeRange === 'weekly' ? 'active' : ''}`}
            onClick={() => setTimeRange('weekly')}
          >
            Weekly
          </button>
          <button
            className={`control-btn ${timeRange === 'monthly' ? 'active' : ''}`}
            onClick={() => setTimeRange('monthly')}
          >
            Monthly
          </button>
        </div>
      </div>
      <div className="chart-container">
        <div className="chart-bars">
          {data.map((item, index) => (
            <div key={index} className="chart-bar-group">
              <div className="chart-bar-wrapper">
                <div
                  className="chart-bar"
                  style={{ height: `${(item.sales / maxSales) * 100}%` }}
                >
                  <span className="bar-value">Rs. {(item.sales / 1000).toFixed(1)}k</span>
                </div>
              </div>
              <span className="bar-label">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
