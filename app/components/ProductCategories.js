"use client";

import { useState } from 'react';

const ProductCategories = () => {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    {
      id: 'all',
      name: 'All Products',
      icon: '📦',
      count: 28
    },
    {
      id: 'home',
      name: 'Home Chargers',
      icon: '🏠',
      count: 12,
      description: 'Residential charging solutions'
    },
    {
      id: 'commercial',
      name: 'Commercial Chargers',
      icon: '🏢',
      count: 8,
      description: 'Business & public stations'
    },
    {
      id: 'fast',
      name: 'Fast Chargers',
      icon: '⚡',
      count: 6,
      description: 'DC fast charging solutions'
    },
    {
      id: 'portable',
      name: 'Portable Chargers',
      icon: '🎒',
      count: 5,
      description: 'Mobile charging options'
    },
    {
      id: 'accessories',
      name: 'Accessories',
      icon: '🔧',
      count: 7,
      description: 'Cables, mounts & more'
    },
    {
      id: 'smart',
      name: 'Smart Solutions',
      icon: '📱',
      count: 9,
      description: 'App-controlled chargers'
    },
    {
      id: 'solar',
      name: 'Solar Integrated',
      icon: '☀️',
      count: 4,
      description: 'Solar-powered charging'
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`group relative p-4 rounded-xl border-2 transition-all duration-300 hover:scale-105 ${
                activeCategory === category.id
                  ? 'border-emerald-500 bg-emerald-50 shadow-lg'
                  : 'border-gray-200 hover:border-emerald-300'
              }`}
            >
              <div className="text-center">
                <div className={`text-3xl mb-2 transition-transform duration-300 group-hover:scale-110 ${
                  activeCategory === category.id ? 'scale-110' : ''
                }`}>
                  {category.icon}
                </div>
                <h3 className={`font-bold text-sm mb-1 ${
                  activeCategory === category.id ? 'text-emerald-700' : 'text-gray-900'
                }`}>
                  {category.name}
                </h3>
                <div className={`text-xs ${
                  activeCategory === category.id ? 'text-emerald-600' : 'text-gray-500'
                }`}>
                  {category.count} items
                </div>
                {category.description && (
                  <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                    {category.description}
                    <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                  </div>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Active Category Info */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center bg-gray-100 rounded-full px-4 py-2">
            <span className="text-gray-700 mr-2">Showing:</span>
            <span className="font-bold text-emerald-700">
              {categories.find(c => c.id === activeCategory)?.name}
            </span>
            <span className="ml-2 px-2 py-1 bg-emerald-500 text-white text-xs rounded-full">
              {categories.find(c => c.id === activeCategory)?.count} products
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCategories;