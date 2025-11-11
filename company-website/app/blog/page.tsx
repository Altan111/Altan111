'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Posts' },
    { id: 'cloud', name: 'Cloud Computing' },
    { id: 'ai', name: 'AI & Machine Learning' },
    { id: 'security', name: 'Cybersecurity' },
    { id: 'digital', name: 'Digital Transformation' },
    { id: 'trends', name: 'Industry Trends' },
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Cloud Computing: Trends to Watch in 2024',
      excerpt: 'Explore the latest trends shaping cloud computing, from serverless architecture to edge computing and multi-cloud strategies.',
      category: 'cloud',
      author: 'Sarah Thompson',
      date: 'November 5, 2024',
      readTime: '8 min read',
      featured: true,
    },
    {
      id: 2,
      title: 'AI-Powered Business Intelligence: Transforming Data into Insights',
      excerpt: 'Learn how artificial intelligence is revolutionizing business intelligence and enabling data-driven decision making.',
      category: 'ai',
      author: 'Lisa Chen',
      date: 'November 1, 2024',
      readTime: '6 min read',
      featured: true,
    },
    {
      id: 3,
      title: 'Cybersecurity Best Practices for Remote Workforce',
      excerpt: 'Essential security measures to protect your organization in the era of remote and hybrid work environments.',
      category: 'security',
      author: 'James Wilson',
      date: 'October 28, 2024',
      readTime: '7 min read',
      featured: false,
    },
    {
      id: 4,
      title: 'Digital Transformation: A Step-by-Step Guide for Enterprises',
      excerpt: 'A comprehensive guide to successfully implementing digital transformation initiatives in large organizations.',
      category: 'digital',
      author: 'David Martinez',
      date: 'October 25, 2024',
      readTime: '10 min read',
      featured: false,
    },
    {
      id: 5,
      title: 'Kubernetes in Production: Lessons Learned',
      excerpt: 'Real-world insights and best practices for running Kubernetes clusters in production environments.',
      category: 'cloud',
      author: 'Robert Kumar',
      date: 'October 20, 2024',
      readTime: '9 min read',
      featured: false,
    },
    {
      id: 6,
      title: 'Machine Learning Model Deployment: From Development to Production',
      excerpt: 'Best practices for deploying and maintaining machine learning models in production systems.',
      category: 'ai',
      author: 'Lisa Chen',
      date: 'October 15, 2024',
      readTime: '8 min read',
      featured: false,
    },
    {
      id: 7,
      title: 'Zero Trust Security Architecture: Implementation Guide',
      excerpt: 'How to implement a zero trust security model to protect your organization from modern threats.',
      category: 'security',
      author: 'James Wilson',
      date: 'October 10, 2024',
      readTime: '7 min read',
      featured: false,
    },
    {
      id: 8,
      title: 'The Rise of Low-Code Development Platforms',
      excerpt: 'Exploring how low-code platforms are democratizing software development and accelerating digital transformation.',
      category: 'trends',
      author: 'Emily Davis',
      date: 'October 5, 2024',
      readTime: '6 min read',
      featured: false,
    },
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPosts = blogPosts.filter(post => post.featured);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Blog & Insights</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              Expert insights, industry trends, and technology best practices
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-8 bg-gray-50 border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="w-full md:w-96">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-primary-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Posts */}
      {selectedCategory === 'all' && !searchQuery && (
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Articles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow">
                  <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600"></div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                        {categories.find(c => c.id === post.category)?.name}
                      </span>
                      <span className="text-gray-500 text-sm">⭐ Featured</span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{post.title}</h3>
                    <p className="text-gray-600 mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
                      <div className="flex items-center gap-4">
                        <span>{post.author}</span>
                        <span>{post.date}</span>
                      </div>
                      <span>{post.readTime}</span>
                    </div>
                    <Link
                      href={`/blog/${post.id}`}
                      className="inline-block mt-4 text-primary-600 font-medium hover:text-primary-700"
                    >
                      Read More →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Posts */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            {searchQuery ? 'Search Results' : selectedCategory === 'all' ? 'Latest Articles' : `${categories.find(c => c.id === selectedCategory)?.name} Articles`}
          </h2>
          
          {filteredPosts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <div key={post.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-40 bg-gradient-to-br from-primary-300 to-primary-500"></div>
                  <div className="p-6">
                    <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold">
                      {categories.find(c => c.id === post.category)?.name}
                    </span>
                    <h3 className="text-xl font-bold text-gray-900 mt-3 mb-2">{post.title}</h3>
                    <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                      <span>{post.author}</span>
                      <span>{post.readTime}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-500">{post.date}</span>
                      <Link
                        href={`/blog/${post.id}`}
                        className="text-primary-600 font-medium hover:text-primary-700 text-sm"
                      >
                        Read More →
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No articles found matching your criteria.</p>
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-lg p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-xl text-primary-100 mb-8">
              Get the latest insights and updates delivered to your inbox
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-md text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-white text-primary-600 font-medium rounded-md hover:bg-gray-50 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Categories Overview */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore Topics</h2>
            <p className="text-xl text-gray-600">Browse articles by category</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.filter(c => c.id !== 'all').map((category) => {
              const count = blogPosts.filter(p => p.category === category.id).length;
              return (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow text-center"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                  <p className="text-sm text-gray-600">{count} articles</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
