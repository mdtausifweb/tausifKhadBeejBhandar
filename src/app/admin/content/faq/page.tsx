'use client';

import React, { useState } from 'react';
import '../../admin.css';

interface FAQ {
  id: string;
  question: string;
  category: string;
  status: 'Active' | 'Inactive';
  date: string;
}

export default function FAQManagement() {
  const [searchTerm, setSearchTerm] = useState('');

  const faqs: FAQ[] = [
    {
      id: 'FAQ-001',
      question: 'How do I place an order?',
      category: 'Orders',
      status: 'Active',
      date: '2025-12-20',
    },
    {
      id: 'FAQ-002',
      question: 'What is your return policy?',
      category: 'Returns',
      status: 'Active',
      date: '2025-12-18',
    },
    {
      id: 'FAQ-003',
      question: 'How long does delivery take?',
      category: 'Shipping',
      status: 'Active',
      date: '2025-12-15',
    },
  ];

  const filteredFAQs = faqs.filter((faq) =>
    faq.question.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '24px', backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', margin: '0' }}>FAQ Management</h1>
        <a
          href="/admin/content/faq/new"
          style={{
            padding: '10px 20px',
            background: '#2ecc71',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '6px',
            fontWeight: '600',
            fontSize: '13px',
          }}
        >
          + Add FAQ
        </a>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <input
          type="text"
          placeholder="Search FAQs..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{
            width: '100%',
            maxWidth: '400px',
            padding: '10px 14px',
            border: '1px solid #ddd',
            borderRadius: '6px',
            fontSize: '13px',
          }}
        />
      </div>

      <div style={{ background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
          <thead style={{ background: '#f9f9f9' }}>
            <tr>
              <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#666', borderBottom: '2px solid #eee', fontSize: '11px', textTransform: 'uppercase' }}>Question</th>
              <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#666', borderBottom: '2px solid #eee', fontSize: '11px', textTransform: 'uppercase' }}>Category</th>
              <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#666', borderBottom: '2px solid #eee', fontSize: '11px', textTransform: 'uppercase' }}>Status</th>
              <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#666', borderBottom: '2px solid #eee', fontSize: '11px', textTransform: 'uppercase' }}>Date</th>
              <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#666', borderBottom: '2px solid #eee', fontSize: '11px', textTransform: 'uppercase' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredFAQs.map((faq) => (
              <tr key={faq.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '14px', fontWeight: '600' }}>{faq.question}</td>
                <td style={{ padding: '14px' }}>{faq.category}</td>
                <td style={{ padding: '14px' }}>
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: '600',
                    backgroundColor: faq.status === 'Active' ? '#d4edda' : '#f8d7da',
                    color: faq.status === 'Active' ? '#155724' : '#721c24',
                  }}>
                    {faq.status}
                  </span>
                </td>
                <td style={{ padding: '14px' }}>{faq.date}</td>
                <td style={{ padding: '14px' }}>
                  <button style={{ padding: '6px 10px', background: 'none', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer', marginRight: '4px' }}>✏️</button>
                  <button style={{ padding: '6px 10px', background: 'none', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' }}>🗑️</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
