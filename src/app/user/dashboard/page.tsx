'use client';

import React from 'react';
import styles from './page.module.css';

export default function UserDashboard() {
  const stats = [
    { title: 'Orders', value: 8 },
    { title: 'Spent', value: 'Rs. 12,450' },
    { title: 'Saved', value: 'Rs. 1,200' },
  ];

  const recentOrders = [
    { id: 'ORD-102', date: '2025-12-24', amount: 'Rs. 2,500', status: 'Delivered' },
    { id: 'ORD-115', date: '2025-12-20', amount: 'Rs. 1,800', status: 'Shipped' },
    { id: 'ORD-121', date: '2025-12-18', amount: 'Rs. 3,200', status: 'Processing' },
  ];

  return (
    <main className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1 className={styles.title}>Welcome back, Farmer!</h1>
          <p className={styles.subtitle}>Here's a quick overview of your account.</p>
        </div>
        <div className={styles.actions}>
          <button className={styles.primary}>New Order</button>
          <button className={styles.ghost}>Manage Profile</button>
        </div>
      </header>

      <section className={styles.statsGrid}>
        {stats.map((s) => (
          <div key={s.title} className={styles.statCard}>
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statTitle}>{s.title}</div>
          </div>
        ))}
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Recent Orders</h2>
        <ul className={styles.ordersList}>
          {recentOrders.map((o) => (
            <li key={o.id} className={styles.orderItem}>
              <div className={styles.orderInfo}>
                <strong>{o.id}</strong>
                <span className={styles.orderDate}>{o.date}</span>
              </div>
              <div className={styles.orderMeta}>
                <span className={styles.orderAmount}>{o.amount}</span>
                <span className={styles.orderStatus}>{o.status}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <footer className={styles.footer}>
        <p>Need help? Contact support@khad.example — we’re here to help.</p>
      </footer>
    </main>
  );
}
