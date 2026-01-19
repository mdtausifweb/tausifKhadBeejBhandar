'use client';

import React from 'react';

interface Activity {
  id: string;
  type: 'order' | 'user' | 'product' | 'payment';
  message: string;
  time: string;
  icon: string;
  color: string;
}

export const ActivityFeed: React.FC = () => {
  const activities: Activity[] = [
    {
      id: '1',
      type: 'order',
      message: 'New order #ORD-005 received from Ali Ahmed',
      time: '2 minutes ago',
      icon: '📦',
      color: '#10b981',
    },
    {
      id: '2',
      type: 'payment',
      message: 'Payment of Rs. 3,500 received for order #ORD-003',
      time: '15 minutes ago',
      icon: '💳',
      color: '#3b82f6',
    },
    {
      id: '3',
      type: 'user',
      message: 'New customer registered: Fatima Khan',
      time: '1 hour ago',
      icon: '👤',
      color: '#8b5cf6',
    },
    {
      id: '4',
      type: 'product',
      message: 'Product "Organic Fertilizer" stock updated',
      time: '2 hours ago',
      icon: '🛍️',
      color: '#f59e0b',
    },
    {
      id: '5',
      type: 'order',
      message: 'Order #ORD-002 marked as delivered',
      time: '3 hours ago',
      icon: '✅',
      color: '#10b981',
    },
  ];

  return (
    <div className="activity-feed-card">
      <div className="card-header">
        <h3>Recent Activity</h3>
        <a href="/admin/activity" className="view-all">View All →</a>
      </div>
      <div className="activity-list">
        {activities.map((activity) => (
          <div key={activity.id} className="activity-item">
            <div className="activity-icon" style={{ backgroundColor: `${activity.color}15`, color: activity.color }}>
              <span>{activity.icon}</span>
            </div>
            <div className="activity-content">
              <p className="activity-message">{activity.message}</p>
              <span className="activity-time">{activity.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

