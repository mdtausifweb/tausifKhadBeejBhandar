'use client';

import React, { useState } from 'react';

interface Notification {
  id: string;
  type: 'info' | 'warning' | 'success' | 'error';
  title: string;
  message: string;
  time: string;
  read: boolean;
}

export const NotificationsPanel: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'warning',
      title: 'Low Stock Alert',
      message: '5 products are running low on stock',
      time: '10 minutes ago',
      read: false,
    },
    {
      id: '2',
      type: 'success',
      title: 'Payment Received',
      message: 'Rs. 3,500 payment received for order #ORD-003',
      time: '1 hour ago',
      read: false,
    },
    {
      id: '3',
      type: 'info',
      title: 'New Customer',
      message: 'Ahmed Khan has registered as a new customer',
      time: '2 hours ago',
      read: true,
    },
    {
      id: '4',
      type: 'error',
      title: 'Order Issue',
      message: 'Order #ORD-004 requires attention',
      time: '3 hours ago',
      read: false,
    },
  ]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'warning':
        return '⚠️';
      case 'success':
        return '✅';
      case 'error':
        return '❌';
      default:
        return 'ℹ️';
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'warning':
        return '#f59e0b';
      case 'success':
        return '#10b981';
      case 'error':
        return '#ef4444';
      default:
        return '#3b82f6';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  return (
    <div className="notifications-panel">
      <div className="card-header">
        <h3>Notifications</h3>
        {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
      </div>
      <div className="notifications-list">
        {notifications.map((notification) => (
          <div
            key={notification.id}
            className={`notification-item ${notification.read ? 'read' : 'unread'}`}
            onClick={() => markAsRead(notification.id)}
          >
            <div
              className="notification-icon"
              style={{
                backgroundColor: `${getNotificationColor(notification.type)}15`,
                color: getNotificationColor(notification.type),
              }}
            >
              <span>{getNotificationIcon(notification.type)}</span>
            </div>
            <div className="notification-content">
              <h4>{notification.title}</h4>
              <p>{notification.message}</p>
              <span className="notification-time">{notification.time}</span>
            </div>
            {!notification.read && <div className="notification-dot"></div>}
          </div>
        ))}
      </div>
    </div>
  );
};

