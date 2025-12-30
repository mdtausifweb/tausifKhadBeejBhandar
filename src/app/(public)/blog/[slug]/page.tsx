import React from 'react';
import Link from 'next/link';

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params;

  // Mock blog data - in production, fetch from API or database
  const blogs: { [key: string]: any } = {
    'organic-farming-tips': {
      title: 'Complete Guide to Organic Farming',
      author: 'Ahmed Khan',
      date: '2025-12-20',
      readTime: '8 min read',
      image: 'Blog Image',
      category: 'Farming Tips',
      excerpt: 'Learn the best practices for organic farming and increase your crop yield naturally.',
      content: `
        <h2>Introduction</h2>
        <p>Organic farming is a sustainable approach to agriculture that focuses on soil health and natural pest management. In this comprehensive guide, we'll explore the key principles and practices that will help you transition to organic farming successfully.</p>

        <h2>1. Soil Health is Foundation</h2>
        <p>The most important aspect of organic farming is maintaining healthy soil. This includes:</p>
        <ul>
          <li>Regular composting to improve soil structure</li>
          <li>Crop rotation to prevent nutrient depletion</li>
          <li>Adding organic matter like manure and compost</li>
          <li>Testing soil regularly for nutrient levels</li>
        </ul>

        <h2>2. Natural Pest Management</h2>
        <p>Instead of chemical pesticides, use natural methods to control pests:</p>
        <ul>
          <li>Beneficial insects like ladybugs and lacewings</li>
          <li>Neem oil spray for pest control</li>
          <li>Companion planting to deter pests</li>
          <li>Physical barriers like row covers</li>
        </ul>

        <h2>3. Composting Techniques</h2>
        <p>Create nutrient-rich compost for your fields:</p>
        <ul>
          <li>Hot composting for faster results (2-3 months)</li>
          <li>Cold composting for convenience (6-12 months)</li>
          <li>Use kitchen waste, grass clippings, and leaves</li>
          <li>Maintain proper moisture and aeration</li>
        </ul>

        <h2>4. Crop Selection and Rotation</h2>
        <p>Choose crops wisely and practice rotation:</p>
        <ul>
          <li>Select crops suited to your climate and soil</li>
          <li>Practice 3-4 year crop rotation</li>
          <li>Include nitrogen-fixing crops like legumes</li>
          <li>Monitor market demand for better profit</li>
        </ul>

        <h2>Conclusion</h2>
        <p>Transitioning to organic farming requires patience and dedication, but the long-term benefits for your soil, health, and income are substantial. Start with small changes, monitor results, and gradually expand your organic practices.</p>
      `,
      relatedPosts: ['fertilizer-types', 'monsoon-farming'],
    },
    'monsoon-farming': {
      title: 'Best Practices for Monsoon Farming',
      author: 'Malik Hassan',
      date: '2025-12-15',
      readTime: '6 min read',
      image: 'Blog Image',
      category: 'Seasonal Tips',
      excerpt: 'Maximize your harvest during monsoon season with these proven farming techniques.',
      content: `
        <h2>Monsoon Farming Essentials</h2>
        <p>The monsoon season brings both opportunities and challenges for farmers. Learn how to make the most of it...</p>
      `,
      relatedPosts: ['organic-farming-tips'],
    },
    'fertilizer-types': {
      title: 'Understanding Different Fertilizer Types',
      author: 'Dr. Fatima',
      date: '2025-12-10',
      readTime: '10 min read',
      image: 'Blog Image',
      category: 'Product Knowledge',
      excerpt: 'A detailed comparison of NPK, organic, and specialty fertilizers for different crops.',
      content: `
        <h2>Fertilizer Types Explained</h2>
        <p>Understanding the different types of fertilizers is crucial for optimal crop growth...</p>
      `,
      relatedPosts: ['organic-farming-tips'],
    },
  };

  const post = blogs[slug] || {
    title: `Blog Post — ${slug}`,
    author: 'KHAD Admin',
    date: new Date().toLocaleDateString(),
    readTime: '5 min read',
    image: 'Blog Image',
    category: 'General',
    excerpt: `Read about ${slug} on our farming blog.`,
    content: `<p>Content for <strong>${slug}</strong> will appear here.</p>`,
    relatedPosts: [],
  };

  return (
    <main className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-gray-600 mb-8">
        <Link href="/" className="hover:text-blue-600">
          Home
        </Link>
        <span className="mx-2">/</span>
        <Link href="/blog" className="hover:text-blue-600">
          Blog
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{post.title}</span>
      </div>

      <article className="max-w-3xl mx-auto">
        {/* Header */}
        <header className="mb-8">
          <div className="mb-4">
            <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">
              {post.category}
            </span>
          </div>
          <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
          <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-6">
            <span>By {post.author}</span>
            <span>•</span>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
            <span className="text-gray-400 text-lg">{post.image}</span>
          </div>
        </header>

        {/* Content */}
        <div className="prose prose-lg max-w-none mb-12">
          <p className="text-lg text-gray-700 mb-6">{post.excerpt}</p>
          <div
            className="text-gray-700 space-y-4"
            dangerouslySetInnerHTML={{
              __html: post.content
                .replace(/<h2>/g, '<h2 class="text-2xl font-bold mt-8 mb-4">')
                .replace(/<p>/g, '<p class="mb-4">')
                .replace(/<ul>/g, '<ul class="list-disc list-inside mb-4 space-y-2">')
                .replace(/<li>/g, '<li class="mb-2">'),
            }}
          />
        </div>

        {/* Author Card */}
        <div className="bg-blue-50 rounded-lg p-6 mb-12 border border-blue-200">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gray-300 rounded-full flex-shrink-0" />
            <div>
              <h3 className="font-bold text-lg">{post.author}</h3>
              <p className="text-gray-600 text-sm">
                Experienced farmer and agriculture expert sharing knowledge to help fellow farmers succeed.
              </p>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        {post.relatedPosts && post.relatedPosts.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold mb-6">Related Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {post.relatedPosts.map((relatedSlug: string) => {
                const relatedPost = blogs[relatedSlug] || { title: relatedSlug };
                return (
                  <Link key={relatedSlug} href={`/blog/${relatedSlug}`}>
                    <div className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow cursor-pointer p-4">
                      <div className="bg-gray-200 h-40 rounded mb-4 flex items-center justify-center">
                        <span className="text-gray-400">Blog Image</span>
                      </div>
                      <h3 className="font-semibold text-lg mb-2 line-clamp-2">{relatedPost.title}</h3>
                      <p className="text-sm text-gray-600">Read more →</p>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        )}

        {/* Comments Section */}
        <section className="border-t pt-12">
          <h2 className="text-2xl font-bold mb-6">Comments</h2>
          <div className="space-y-6 mb-8">
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex-shrink-0" />
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold">Farmer Muhammad</p>
                    <p className="text-xs text-gray-600">2 days ago</p>
                  </div>
                </div>
                <p className="text-gray-700">This was very helpful! I'll try the composting technique mentioned in the article.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 bg-gray-300 rounded-full flex-shrink-0" />
              <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="font-semibold">Hassan Ali</p>
                    <p className="text-xs text-gray-600">1 day ago</p>
                  </div>
                </div>
                <p className="text-gray-700">Thanks for sharing. Can you recommend specific organic fertilizers for sugarcane?</p>
              </div>
            </div>
          </div>

          <form className="bg-gray-50 rounded-lg p-6">
            <h3 className="font-semibold mb-4">Leave a Comment</h3>
            <textarea
              placeholder="Share your thoughts..."
              className="w-full border rounded-lg p-3 mb-4 focus:outline-none focus:border-blue-600"
              rows={4}
            />
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-semibold">
              Post Comment
            </button>
          </form>
        </section>
      </article>
    </main>
  );
}
