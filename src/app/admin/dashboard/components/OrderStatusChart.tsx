'use client';

import React from 'react';

export const OrderStatusChart: React.FC = () => {
  const orderStatusData = [
    { status: 'Pending', count: 45, color: '#f59e0b', icon: '⏳' },
    { status: 'Delivered', count: 320, color: '#10b981', icon: '✅' },
    { status: 'Payment', count: 28, color: '#3b82f6', icon: '💳' },
    { status: 'Cancelled', count: 12, color: '#ef4444', icon: '❌' },
  ];

  const totalOrders = orderStatusData.reduce((sum, item) => sum + item.count, 0);
  const maxCount = Math.max(...orderStatusData.map((d) => d.count));

  return (
    <div className="chart-card">
      <div className="card-header">
        <h3>Order Status Overview</h3>
      </div>
      <div className="chart-container">
        <div className="order-status-chart">
          {orderStatusData.map((item, index) => {
            const percentage = (item.count / totalOrders) * 100;
            const barHeight = (item.count / maxCount) * 100;
            
            return (
              <div key={index} className="order-status-group">
                <div className="order-status-bar-wrapper">
                  <div
                    className="order-status-bar"
                    style={{
                      height: `${barHeight}%`,
                      background: `linear-gradient(180deg, ${item.color} 0%, ${item.color}dd 100%)`,
                    }}
                  >
                    <span className="order-status-value">{item.count}</span>
                  </div>
                </div>
                <div className="order-status-info">
                  <span className="order-status-icon">{item.icon}</span>
                  <span className="order-status-label">{item.status}</span>
                  <span className="order-status-percentage">{percentage.toFixed(1)}%</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="order-status-legend">
        {orderStatusData.map((item, index) => (
          <div key={index} className="legend-item">
            <div
              className="legend-color"
              style={{ backgroundColor: item.color }}
            ></div>
            <span className="legend-label">{item.status}</span>
            <span className="legend-count">{item.count} orders</span>
          </div>
        ))}
      </div>
    </div>
  );
};

