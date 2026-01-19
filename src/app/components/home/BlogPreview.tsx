'use client';

import React from 'react';
import { BLOG_POSTS } from '@/app/lib/homePageData';

export const BlogPreview: React.FC = () => {
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <section className="blog-preview">
      <div className="blog-content">
        <h2 className="blog-title">Latest Resources & Articles</h2>
        <p className="blog-subtitle">
          Expert tips and guides to improve your farming practices
        </p>

        <div className="blog-grid">
          {featuredPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <a href={`/blog/${post.slug}`} className="blog-image-link">
                <img src={post.image} alt={post.title} className="blog-image" />
                <span className="blog-category">{post.category}</span>
              </a>

              <div className="blog-info">
                <div className="blog-meta">
                  <span className="blog-date">{formatDate(post.date)}</span>
                  <span className="blog-read-time">{post.readTime} min read</span>
                </div>

                <h3 className="blog-post-title">
                  <a href={`/blog/${post.slug}`}>{post.title}</a>
                </h3>

                <p className="blog-excerpt">{post.excerpt}</p>

                <a href={`/blog/${post.slug}`} className="read-more">
                  Read More →
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="blog-cta">
          <a href="/blog" className="view-all-btn">
            View All Articles
          </a>
        </div>
      </div>
    </section>
  );
};
