"use client";

import { useState } from 'react';

const RecentPosts = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const recentPosts = [
    {
      id: 1,
      title: 'How to Choose the Right EV Charger for Your Vehicle',
      excerpt: 'Factors to consider when selecting an EV charger based on your vehicle model, usage patterns, and budget.',
      category: 'Guides',
      readTime: '7 min read',
      date: 'Mar 20, 2024',
      author: 'Technical Team',
      views: '1.8K',
      image: '🚗'
    },
    {
      id: 2,
      title: 'Maintaining Your EV Charger in Nigeria\'s Climate',
      excerpt: 'Essential maintenance tips to ensure your EV charger performs optimally in hot and humid conditions.',
      category: 'Maintenance',
      readTime: '5 min read',
      date: 'Mar 18, 2024',
      author: 'Maintenance Team',
      views: '2.1K',
      image: '🌡️'
    },
    {
      id: 3,
      title: 'Government Policies Supporting EV Adoption in Nigeria',
      excerpt: 'Current and upcoming government initiatives to promote electric vehicle usage across the country.',
      category: 'News',
      readTime: '10 min read',
      date: 'Mar 16, 2024',
      author: 'Policy Team',
      views: '3.2K',
      image: '🏛️'
    },
    {
      id: 4,
      title: 'Cost Breakdown: EV Charger Installation in Lagos',
      excerpt: 'Detailed cost analysis of installing different types of EV chargers in Lagos metropolitan areas.',
      category: 'Installation',
      readTime: '8 min read',
      date: 'Mar 14, 2024',
      author: 'Finance Team',
      views: '2.5K',
      image: '💰'
    },
    {
      id: 5,
      title: 'Smart Charging: Apps and Features You Should Know',
      excerpt: 'Explore smart charging features, mobile apps, and automation tools for modern EV chargers.',
      category: 'Tips',
      readTime: '6 min read',
      date: 'Mar 12, 2024',
      author: 'Tech Team',
      views: '1.9K',
      image: '📱'
    },
    {
      id: 6,
      title: 'EV Charging Safety: Best Practices for Nigerian Homes',
      excerpt: 'Essential safety guidelines for installing and using EV chargers in residential settings.',
      category: 'Safety',
      readTime: '9 min read',
      date: 'Mar 10, 2024',
      author: 'Safety Team',
      views: '2.8K',
      image: '⚠️'
    },
    {
      id: 7,
      title: 'How Businesses Can Benefit From EV Charging Stations',
      excerpt: 'Case studies of Nigerian businesses increasing revenue through EV charging installations.',
      category: 'Commercial EV',
      readTime: '11 min read',
      date: 'Mar 8, 2024',
      author: 'Business Team',
      views: '2.3K',
      image: '📈'
    },
    {
      id: 8,
      title: 'Solar-Powered EV Charging: Is It Worth It in Nigeria?',
      excerpt: 'Analysis of solar charging ROI and practical considerations for Nigerian households.',
      category: 'Solar',
      readTime: '12 min read',
      date: 'Mar 6, 2024',
      author: 'Energy Team',
      views: '3.5K',
      image: '🔋'
    },
    {
      id: 9,
      title: 'EV Charger Troubleshooting: Common Issues & Solutions',
      excerpt: 'Step-by-step guide to diagnosing and fixing common EV charging problems.',
      category: 'Maintenance',
      readTime: '8 min read',
      date: 'Mar 4, 2024',
      author: 'Support Team',
      views: '2.7K',
      image: '🔧'
    }
  ];

  const totalPages = Math.ceil(recentPosts.length / postsPerPage);
  const startIndex = (currentPage - 1) * postsPerPage;
  const currentPosts = recentPosts.slice(startIndex, startIndex + postsPerPage);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Recent <span className="text-emerald-600">Articles</span>
            </h2>
            <p className="text-gray-600 mt-2">Latest insights and updates from our experts</p>
          </div>
          <div className="flex items-center space-x-4">
            <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
              <option>Sort by: Newest</option>
              <option>Sort by: Popular</option>
              <option>Sort by: Category</option>
            </select>
          </div>
        </div>

        {/* Recent Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {currentPosts.map((post) => (
            <article 
              key={post.id} 
              className="bg-white rounded-2xl border border-gray-200 hover:border-emerald-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
              {/* Post Image */}
              <div className="h-48 bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center p-6">
                <div className="w-32 h-32 rounded-2xl bg-white/50 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 flex items-center justify-center text-2xl">
                    {post.image}
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <div className="p-6">
                {/* Category & Meta */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">
                      {post.category}
                    </span>
                    <span className="text-gray-500 text-sm">{post.readTime}</span>
                  </div>
                  <div className="text-gray-500 text-sm">
                    {post.views} views
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 mb-6 line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Author & Date */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center">
                    <div className="w-8 h-8 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mr-2 text-xs font-bold text-gray-700">
                      {post.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{post.author}</div>
                      <div className="text-xs text-gray-500">{post.date}</div>
                    </div>
                  </div>
                  <button className="text-emerald-600 font-semibold text-sm hover:text-emerald-700">
                    Read →
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex justify-center">
          <nav className="flex items-center space-x-2">
            <button 
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`px-4 py-2 rounded-lg border ${
                currentPage === 1
                  ? 'border-gray-300 text-gray-400 cursor-not-allowed'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              Previous
            </button>
            
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPage(index + 1)}
                className={`w-10 h-10 rounded-lg ${
                  currentPage === index + 1
                    ? 'bg-emerald-600 text-white'
                    : 'border border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {index + 1}
              </button>
            ))}
            
            <button 
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`px-4 py-2 rounded-lg border ${
                currentPage === totalPages
                  ? 'border-gray-300 text-gray-400 cursor-not-allowed'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              Next
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
};

export default RecentPosts;