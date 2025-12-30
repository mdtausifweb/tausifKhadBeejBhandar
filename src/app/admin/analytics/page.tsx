'use client';

import React, { useState } from 'react';
import '../admin.css';

export default function AdminAnalytics() {
  const [timeRange, setTimeRange] = useState('monthly');

  const analyticsData = {
    salesReport: {
      total: 'Rs. 1,24,500',
      change: '+12.5%',
      topDay: 'December 24',
    },
    productPerformance: [
      { name: 'Organic Fertilizer NPK', sales: 245, revenue: 'Rs. 24,500', trend: '+8.2%' },
      { name: 'Pesticide Spray', sales: 189, revenue: 'Rs. 18,900', trend: '+5.3%' },
      { name: 'Hand Sprayer', sales: 156, revenue: 'Rs. 15,600', trend: '+2.1%' },
    ],
    customerMetrics: {
      newCustomers: '156',
      returningCustomers: '1,078',
      conversionRate: '3.2%',
      avgOrderValue: 'Rs. 2,734',
    },
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', margin: '0 0 8px 0' }}>
          Analytics & Reports
        </h1>
        <p style={{ color: '#666', margin: '0' }}>Comprehensive business metrics and insights</p>
      </div>

      {/* Time Range Selector */}
      <div style={{ marginBottom: '24px', display: 'flex', gap: '8px' }}>
        {['weekly', 'monthly', 'quarterly', 'yearly'].map((range) => (
          <button
            key={range}
            onClick={() => setTimeRange(range)}
            style={{
              padding: '8px 16px',
              border: '1px solid #ddd',
              background: timeRange === range ? '#2ecc71' : 'white',
              color: timeRange === range ? 'white' : '#333',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '13px',
              transition: 'all 0.2s',
            }}
          >
            {range.charAt(0).toUpperCase() + range.slice(1)}
          </button>
        ))}
      </div>

      {/* Sales Report */}
      <div style={{ background: 'white', padding: '24px', borderRadius: '8px', marginBottom: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h3 style={{ margin: '0 0 16px 0', fontSize: '18px', fontWeight: '600' }}>Sales Report</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '16px', background: '#f9f9f9', borderRadius: '6px' }}>
            <p style={{ margin: '0 0 8px 0', color: '#666', fontSize: '12px' }}>TOTAL SALES</p>
            <p style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>{analyticsData.salesReport.total}</p>
            <p style={{ margin: '8px 0 0 0', color: '#27ae60', fontSize: '12px', fontWeight: '600' }}>
              {analyticsData.salesReport.change}
            </p>
          </div>
          <div style={{ padding: '16px', background: '#f9f9f9', borderRadius: '6px' }}>
            <p style={{ margin: '0 0 8px 0', color: '#666', fontSize: '12px' }}>TOP SALES DAY</p>
            <p style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>{analyticsData.salesReport.topDay}</p>
          </div>
        </div>
      </div>

      {/* Product Performance */}
      <div style={{ background: 'white', padding: '24px', borderRadius: '8px', marginBottom: '24px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '600' }}>Top Performing Products</h3>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ background: '#f9f9f9' }}>
              <tr>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', fontSize: '11px', color: '#666', borderBottom: '2px solid #eee', textTransform: 'uppercase' }}>Product</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', fontSize: '11px', color: '#666', borderBottom: '2px solid #eee', textTransform: 'uppercase' }}>Sales</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', fontSize: '11px', color: '#666', borderBottom: '2px solid #eee', textTransform: 'uppercase' }}>Revenue</th>
                <th style={{ padding: '12px', textAlign: 'left', fontWeight: '600', fontSize: '11px', color: '#666', borderBottom: '2px solid #eee', textTransform: 'uppercase' }}>Growth</th>
              </tr>
            </thead>
            <tbody>
              {analyticsData.productPerformance.map((product, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid #f0f0f0' }}>
                  <td style={{ padding: '14px' }}>{product.name}</td>
                  <td style={{ padding: '14px', fontWeight: '600' }}>{product.sales} units</td>
                  <td style={{ padding: '14px', fontWeight: '600' }}>{product.revenue}</td>
                  <td style={{ padding: '14px', color: '#27ae60', fontWeight: '600' }}>{product.trend}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Acquisition */}
      <div style={{ background: 'white', padding: '24px', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <h3 style={{ margin: '0 0 20px 0', fontSize: '18px', fontWeight: '600' }}>Customer Acquisition Metrics</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
          <div style={{ padding: '16px', background: '#f9f9f9', borderRadius: '6px' }}>
            <p style={{ margin: '0 0 8px 0', color: '#666', fontSize: '12px' }}>NEW CUSTOMERS</p>
            <p style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>{analyticsData.customerMetrics.newCustomers}</p>
          </div>
          <div style={{ padding: '16px', background: '#f9f9f9', borderRadius: '6px' }}>
            <p style={{ margin: '0 0 8px 0', color: '#666', fontSize: '12px' }}>RETURNING CUSTOMERS</p>
            <p style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>{analyticsData.customerMetrics.returningCustomers}</p>
          </div>
          <div style={{ padding: '16px', background: '#f9f9f9', borderRadius: '6px' }}>
            <p style={{ margin: '0 0 8px 0', color: '#666', fontSize: '12px' }}>CONVERSION RATE</p>
            <p style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>{analyticsData.customerMetrics.conversionRate}</p>
          </div>
          <div style={{ padding: '16px', background: '#f9f9f9', borderRadius: '6px' }}>
            <p style={{ margin: '0 0 8px 0', color: '#666', fontSize: '12px' }}>AVG ORDER VALUE</p>
            <p style={{ margin: '0', fontSize: '24px', fontWeight: '700' }}>{analyticsData.customerMetrics.avgOrderValue}</p>
          </div>
        </div>
      </div>

      {/* Export Button */}
      <div style={{ marginTop: '24px' }}>
        <button
          style={{
            padding: '10px 20px',
            background: '#2ecc71',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '600',
            fontSize: '13px',
            transition: 'all 0.2s',
          }}
        >
          📊 Export Report
        </button>
      </div>
    </div>
  );
}
