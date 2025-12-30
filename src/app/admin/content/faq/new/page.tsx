'use client';

import React, { useState } from 'react';
import '../../../admin.css';

export default function NewFAQ() {
  const [formData, setFormData] = useState({
    question: '',
    answer: '',
    category: 'General',
    status: 'Active',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('FAQ data:', formData);
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '700', margin: '0 0 32px 0' }}>Add New FAQ</h1>

      <form onSubmit={handleSubmit} style={{ background: 'white', padding: '32px', borderRadius: '8px', maxWidth: '900px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '600' }}>Question *</label>
          <input
            type="text"
            name="question"
            value={formData.question}
            onChange={handleInputChange}
            placeholder="Enter FAQ question"
            required
            style={{
              width: '100%',
              padding: '10px 12px',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '13px',
            }}
          />
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '600' }}>Answer *</label>
          <textarea
            name="answer"
            value={formData.answer}
            onChange={handleInputChange}
            placeholder="Enter detailed answer"
            rows={6}
            required
            style={{
              width: '100%',
              padding: '10px 12px',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontSize: '13px',
            }}
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '16px', marginBottom: '24px' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '600' }}>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '13px',
              }}
            >
              <option>General</option>
              <option>Orders</option>
              <option>Shipping</option>
              <option>Returns</option>
              <option>Products</option>
            </select>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: '600' }}>Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleInputChange}
              style={{
                width: '100%',
                padding: '10px 12px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                fontSize: '13px',
              }}
            >
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            type="submit"
            style={{
              padding: '10px 24px',
              background: '#2ecc71',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: '600',
              fontSize: '13px',
            }}
          >
            Add FAQ
          </button>
          <a
            href="/admin/content/faq"
            style={{
              padding: '10px 24px',
              background: '#f0f0f0',
              color: '#333',
              textDecoration: 'none',
              border: '1px solid #ddd',
              borderRadius: '6px',
              fontWeight: '600',
              fontSize: '13px',
            }}
          >
            Cancel
          </a>
        </div>
      </form>
    </div>
  );
}
