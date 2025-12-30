'use client';

import React, { useState } from 'react';
import '../../admin.css';

interface BlogPost {
  id: string;
  title: string;
  author: string;
  status: 'Published' | 'Draft' | 'Archived';
  views: number;
  date: string;
}

export default function BlogManagement() {
  const [searchTerm, setSearchTerm] = useState('');

  const blogPosts: BlogPost[] = [
    {
      id: 'B001',
      title: 'Best Practices for Organic Farming',
      author: 'Admin',
      status: 'Published',
      views: 1245,
      date: '2025-12-20',
    },
    {
      id: 'B002',
      title: 'Guide to Pest Management',
      author: 'Staff',
      status: 'Published',
      views: 892,
      date: '2025-12-18',
    },
    {
      id: 'B003',
      title: 'Winter Gardening Tips',
      author: 'Admin',
      status: 'Draft',
      views: 0,
      date: '2025-12-15',
    },
  ];

  const filteredPosts = blogPosts.filter(
    (post) =>
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '24px', backgroundColor: '#f5f7fa', minHeight: '100vh' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '16px' }}>
        <h1 style={{ fontSize: '28px', fontWeight: '700', margin: '0' }}>Blog Management</h1>
        <a
          href="/admin/content/blog/new"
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
          + New Post
        </a>
      </div>

      <div style={{ marginBottom: '24px' }}>
        <input
          type="text"
          placeholder="Search posts..."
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
              <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#666', borderBottom: '2px solid #eee', fontSize: '11px', textTransform: 'uppercase' }}>Title</th>
              <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#666', borderBottom: '2px solid #eee', fontSize: '11px', textTransform: 'uppercase' }}>Author</th>
              <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#666', borderBottom: '2px solid #eee', fontSize: '11px', textTransform: 'uppercase' }}>Status</th>
              <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#666', borderBottom: '2px solid #eee', fontSize: '11px', textTransform: 'uppercase' }}>Views</th>
              <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#666', borderBottom: '2px solid #eee', fontSize: '11px', textTransform: 'uppercase' }}>Date</th>
              <th style={{ padding: '14px', textAlign: 'left', fontWeight: '600', color: '#666', borderBottom: '2px solid #eee', fontSize: '11px', textTransform: 'uppercase' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredPosts.map((post) => (
              <tr key={post.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '14px', fontWeight: '600' }}>{post.title}</td>
                <td style={{ padding: '14px' }}>{post.author}</td>
                <td style={{ padding: '14px' }}>
                  <span style={{
                    padding: '6px 12px',
                    borderRadius: '4px',
                    fontSize: '11px',
                    fontWeight: '600',
                    backgroundColor: post.status === 'Published' ? '#d4edda' : post.status === 'Draft' ? '#fff3cd' : '#f8d7da',
                    color: post.status === 'Published' ? '#155724' : post.status === 'Draft' ? '#856404' : '#721c24',
                  }}>
                    {post.status}
                  </span>
                </td>
                <td style={{ padding: '14px' }}>{post.views}</td>
                <td style={{ padding: '14px' }}>{post.date}</td>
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
