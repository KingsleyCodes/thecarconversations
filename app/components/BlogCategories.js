"use client";

import { useState } from 'react';

const BlogCategories = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    {
      id: 'all',
      name: 'All Articles',
      count: 156,
      icon: '📚'
    },
    {
      id: 'installation',
      name: 'Installation',
      count: 42,
      icon: '🔧',
      description: 'Setup guides and best practices'
    },
    {
      id: 'maintenance',
      name: 'Maintenance',
      count: 28,
      icon: '🛠️',
      description: 'Care and troubleshooting tips'
    },
    {
      id: 'news',
      name: 'Industry News',
      count: 35,
      icon: '📰',
      description: 'Latest EV industry updates'
    },
    {
      id: 'guides',
      name: 'How-to Guides',
      count: 24,
      icon: '📖',
      description: 'Step-by-step tutorials'
    },
    {
      id: 'solar',
      name: 'Solar Charging',
      count: 18,
      icon: '☀️',
      description: 'Renewable energy integration'
    },
    {
      id: 'commercial',
      name: 'Commercial EV',
      count: 22,
      icon: '🏢',
      description: 'Business charging solutions'
    },
    {
      id: 'tips',
      name: 'Tips & Tricks',
      count: 31,
      icon: '💡',
      description: 'Expert advice and hacks'
    }
  ];

  return (
    <section className="py-8 md:py-12 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="overflow-x-auto">
          <div className="flex space-x-4 pb-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex-shrink-0 flex items-center space-x-3 px-6 py-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                  activeCategory === category.id
                    ? 'border-emerald-500 bg-emerald-50 shadow-lg'
                    : 'border-gray-200 hover:border-emerald-300'
                }`}
              >
                <div className={`text-2xl ${activeCategory === category.id ? 'scale-110' : ''}`}>
                  {category.icon}
                </div>
                <div className="text-left">
                  <div className="font-bold text-gray-900">{category.name}</div>
                  <div className={`text-sm ${
                    activeCategory === category.id ? 'text-emerald-600' : 'text-gray-500'
                  }`}>
                    {category.count} articles
                  </div>
                  {category.description && (
                    <div className="text-xs text-gray-400 mt-1">{category.description}</div>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Active Category Info */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center bg-gray-100 rounded-full px-4 py-2">
            <span className="text-gray-700 mr-2">Showing:</span>
            <span className="font-bold text-emerald-700">
              {categories.find(c => c.id === activeCategory)?.name}
            </span>
            <span className="ml-2 px-2 py-1 bg-emerald-500 text-white text-xs rounded-full">
              {categories.find(c => c.id === activeCategory)?.count} articles
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogCategories;