/**
 * Demo data for products, categories, testimonials, and blog posts
 */

import { getProductPlaceholder, getCategoryPlaceholder, getBlogPlaceholder } from '../utils/placeholders';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  description: string;
  inStock: boolean;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  productCount: number;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  date: string;
  category: string;
  readTime: number;
  slug: string;
}

// Featured Products
export const FEATURED_PRODUCTS: Product[] = [
  {
    id: 'prod-001',
    name: 'Organic NPK Fertilizer 15-15-15',
    category: 'Fertilizers',
    price: 1250,
    image: getProductPlaceholder('Organic NPK Fertilizer'),
    rating: 4.8,
    reviews: 247,
    description: 'Premium organic fertilizer blend for all crops',
    inStock: true,
  },
  {
    id: 'prod-002',
    name: 'Advanced Pesticide Spray 500ml',
    category: 'Pesticides',
    price: 850,
    image: getProductPlaceholder('Pesticide Spray'),
    rating: 4.6,
    reviews: 189,
    description: 'Effective protection against common crop pests',
    inStock: true,
  },
  {
    id: 'prod-003',
    name: 'Professional Hand Sprayer Pump',
    category: 'Tools',
    price: 1450,
    image: getProductPlaceholder('Hand Sprayer Pump'),
    rating: 4.7,
    reviews: 156,
    description: 'Durable hand-operated sprayer for precise application',
    inStock: true,
  },
  {
    id: 'prod-004',
    name: 'Organic Compost 20kg Bag',
    category: 'Fertilizers',
    price: 950,
    image: getProductPlaceholder('Organic Compost'),
    rating: 4.9,
    reviews: 312,
    description: 'Rich organic compost for soil enrichment',
    inStock: true,
  },
  {
    id: 'prod-005',
    name: 'Fungicide Power Formula',
    category: 'Pesticides',
    price: 1100,
    image: getProductPlaceholder('Fungicide Formula'),
    rating: 4.5,
    reviews: 134,
    description: 'Effective fungicide against plant diseases',
    inStock: true,
  },
  {
    id: 'prod-006',
    name: 'Garden Spade Tool Set',
    category: 'Tools',
    price: 2200,
    image: getProductPlaceholder('Garden Spade Set'),
    rating: 4.7,
    reviews: 198,
    description: 'Complete set of essential gardening tools',
    inStock: true,
  },
];

// Categories
export const CATEGORIES: Category[] = [
  {
    id: 'cat-001',
    name: 'Fertilizers',
    description: 'Organic and inorganic fertilizers for all crop types',
    image: getCategoryPlaceholder('Fertilizers'),
    productCount: 45,
    icon: '🌱',
  },
  {
    id: 'cat-002',
    name: 'Pesticides',
    description: 'Effective pest and disease control solutions',
    image: getCategoryPlaceholder('Pesticides'),
    productCount: 38,
    icon: '🛡️',
  },
  {
    id: 'cat-003',
    name: 'Tools & Equipment',
    description: 'Professional farming tools and equipment',
    image: getCategoryPlaceholder('Tools'),
    productCount: 52,
    icon: '🔧',
  },
];

// Testimonials
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-001',
    name: 'Ahmed Khan',
    role: 'Wheat Farmer, Punjab',
    content:
      'KHAD has transformed my farming practices. The quality of fertilizers and timely delivery has significantly improved my crop yield. Highly recommended!',
    rating: 5,
    image: 'https://via.placeholder.com/80/4CAF50/ffffff?text=AK',
  },
  {
    id: 'test-002',
    name: 'Fatima Malik',
    role: 'Vegetable Cultivator, Sindh',
    content:
      'Excellent customer service and authentic products. The pesticide recommendations from their team were perfect for my vegetable garden.',
    rating: 5,
    image: 'https://via.placeholder.com/80/E91E63/ffffff?text=FM',
  },
  {
    id: 'test-003',
    name: 'Hassan Raza',
    role: 'Orchard Owner, KPK',
    content:
      'The tools and equipment I purchased are of superior quality. They have made my work efficient and cost-effective. Worth every penny!',
    rating: 4.5,
    image: 'https://via.placeholder.com/80/2196F3/ffffff?text=HR',
  },
  {
    id: 'test-004',
    name: 'Aisha Ahmad',
    role: 'Small Scale Farmer, Balochistan',
    content:
      'KHAD provides affordable quality products that truly make a difference. Their support team is always helpful and responsive.',
    rating: 5,
    image: 'https://via.placeholder.com/80/FF9800/ffffff?text=AA',
  },
];

// Blog Posts
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-001',
    title: 'Complete Guide to Organic Fertilizers',
    excerpt:
      'Learn how to choose and apply organic fertilizers for maximum crop yield and soil health.',
    content:
      'Organic fertilizers are essential for sustainable agriculture. They improve soil structure and promote beneficial microorganisms...',
    image: getBlogPlaceholder('Organic Fertilizers Guide'),
    date: '2024-12-15',
    category: 'Fertilizers',
    readTime: 8,
    slug: 'guide-organic-fertilizers',
  },
  {
    id: 'blog-002',
    title: 'Pest Management Best Practices',
    excerpt:
      'Effective strategies for managing crop pests while maintaining environmental safety.',
    content:
      'Proper pest management requires understanding pest lifecycles and implementing integrated approaches. This guide covers the latest techniques...',
    image: getBlogPlaceholder('Pest Management'),
    date: '2024-12-10',
    category: 'Pesticides',
    readTime: 10,
    slug: 'pest-management-best-practices',
  },
  {
    id: 'blog-003',
    title: 'Essential Farming Tools for Modern Agriculture',
    excerpt: 'Discover the must-have tools that every modern farmer should invest in.',
    content:
      'Modern farming requires the right tools. From hand tools to powered equipment, choosing the right gear can significantly improve productivity...',
    image: getBlogPlaceholder('Farming Tools'),
    date: '2024-12-05',
    category: 'Tools',
    readTime: 7,
    slug: 'essential-farming-tools',
  },
  {
    id: 'blog-004',
    title: 'Seasonal Crop Care Guide',
    excerpt:
      'Month-by-month guide for proper crop care throughout the agricultural year.',
    content:
      'Each season brings unique challenges and opportunities for farmers. Learn how to optimize your practices for each season...',
    image: getBlogPlaceholder('Seasonal Crop Care'),
    date: '2024-11-28',
    category: 'Resources',
    readTime: 12,
    slug: 'seasonal-crop-care-guide',
  },
];

// Statistics
export interface Statistic {
  label: string;
  value: string;
  icon: string;
}

export const STATISTICS: Statistic[] = [
  {
    label: 'Active Customers',
    value: '15,000+',
    icon: '👥',
  },
  {
    label: 'Products Listed',
    value: '500+',
    icon: '📦',
  },
  {
    label: 'Orders Delivered',
    value: '50,000+',
    icon: '🚚',
  },
  {
    label: 'Average Rating',
    value: '4.8/5',
    icon: '⭐',
  },
];

// Trust Indicators
export interface TrustBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const TRUST_BADGES: TrustBadge[] = [
  {
    id: 'trust-001',
    title: '100% Authentic Products',
    description: 'Genuine products guaranteed from verified suppliers',
    icon: '✓',
  },
  {
    id: 'trust-002',
    title: 'Fast Delivery',
    description: 'Nationwide delivery within 2-5 business days',
    icon: '🚚',
  },
  {
    id: 'trust-003',
    title: 'Secure Payment',
    description: 'Safe and encrypted payment processing',
    icon: '🔒',
  },
  {
    id: 'trust-004',
    title: 'Expert Support',
    description: 'Dedicated customer support 24/7',
    icon: '💬',
  },
];
