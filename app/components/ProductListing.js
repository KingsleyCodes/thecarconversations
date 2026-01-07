"use client";

import { useState } from 'react';

const ProductListing = () => {
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');

  const products = [
    {
      id: 1,
      name: 'EVHome Pro 7kW',
      category: 'home',
      price: '₦450,000',
      originalPrice: '₦520,000',
      rating: 4.8,
      reviews: 124,
      features: ['7kW Power', 'Smart App', 'Weatherproof'],
      tags: ['Bestseller', 'Smart Home'],
      imageColor: 'from-blue-100 to-blue-50'
    },
    {
      id: 2,
      name: 'PowerFast 22kW',
      category: 'commercial',
      price: '₦1,200,000',
      rating: 4.9,
      reviews: 89,
      features: ['22kW Power', 'Dual Ports', 'RFID Access'],
      tags: ['Commercial', 'Heavy Duty'],
      imageColor: 'from-purple-100 to-purple-50'
    },
    {
      id: 3,
      name: 'GoCharge Portable',
      category: 'portable',
      price: '₦280,000',
      rating: 4.5,
      reviews: 67,
      features: ['Portable', 'Type 2', '10m Cable'],
      tags: ['Portable', 'Travel'],
      imageColor: 'from-gray-100 to-gray-50'
    },
    {
      id: 4,
      name: 'SolarCharge Pro',
      category: 'solar',
      price: '₦850,000',
      originalPrice: '₦950,000',
      rating: 4.7,
      reviews: 42,
      features: ['Solar Ready', '11kW', 'Energy Monitor'],
      tags: ['Solar', 'Eco-Friendly'],
      imageColor: 'from-orange-100 to-orange-50'
    },
    {
      id: 5,
      name: 'SmartWall 11kW',
      category: 'smart',
      price: '₦680,000',
      rating: 4.8,
      reviews: 156,
      features: ['WiFi Control', '11kW', 'Load Balancing'],
      tags: ['Smart Home', 'Popular'],
      imageColor: 'from-emerald-100 to-emerald-50'
    },
    {
      id: 6,
      name: 'BusinessCharge 50kW',
      category: 'fast',
      price: '₦8,500,000',
      rating: 4.9,
      reviews: 31,
      features: ['DC Fast Charge', 'Dual CCS2', 'Payment System'],
      tags: ['Fast Charger', 'Commercial'],
      imageColor: 'from-red-100 to-red-50'
    },
    {
      id: 7,
      name: 'EVHome Basic 3.7kW',
      category: 'home',
      price: '₦320,000',
      rating: 4.3,
      reviews: 98,
      features: ['3.7kW', 'Simple Setup', 'Reliable'],
      tags: ['Budget', 'Basic'],
      imageColor: 'from-cyan-100 to-cyan-50'
    },
    {
      id: 8,
      name: 'WallMount Pro',
      category: 'accessories',
      price: '₦45,000',
      rating: 4.6,
      reviews: 56,
      features: ['Universal Fit', 'Sturdy', 'Easy Install'],
      tags: ['Accessory', 'Mount'],
      imageColor: 'from-yellow-100 to-yellow-50'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header with Controls */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Our <span className="text-emerald-600">Product Range</span>
            </h2>
            <p className="text-gray-600">Browse our collection of premium EV charging products</p>
          </div>
          
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            {/* View Toggle */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-white shadow' : ''}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded ${viewMode === 'list' ? 'bg-white shadow' : ''}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

            {/* Sort Dropdown */}
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="popular">Most Popular</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        <div className={`grid gap-6 ${
          viewMode === 'grid' 
            ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
            : 'grid-cols-1'
        }`}>
          {products.map((product) => (
            <div 
              key={product.id} 
              className={`bg-white rounded-2xl border border-gray-200 hover:border-emerald-300 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                viewMode === 'list' ? 'flex' : ''
              }`}
            >
              {/* Product Image */}
              <div className={`${viewMode === 'list' ? 'w-48 flex-shrink-0' : ''}`}>
                <div className={`h-48 ${viewMode === 'list' ? 'h-full' : ''} bg-gradient-to-br ${product.imageColor} rounded-t-2xl ${viewMode === 'list' ? 'rounded-l-2xl rounded-tr-none' : ''} flex items-center justify-center p-6`}>
                  <div className="w-32 h-32 rounded-full bg-white/50 flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 flex items-center justify-center">
                      <span className="text-white text-2xl font-bold">EV</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {product.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-semibold rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Name & Category */}
                <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
                <div className="flex items-center text-gray-500 text-sm mb-4">
                  <span className="capitalize">{product.category}</span>
                  <span className="mx-2">•</span>
                  <div className="flex items-center">
                    <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {product.rating} ({product.reviews} reviews)
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <ul className="space-y-2">
                    {product.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-gray-600 text-sm">
                        <svg className="w-4 h-4 text-emerald-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-emerald-700">{product.price}</div>
                    {product.originalPrice && (
                      <div className="text-sm text-gray-500 line-through">{product.originalPrice}</div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 bg-emerald-50 text-emerald-700 font-semibold rounded-lg hover:bg-emerald-100 transition-colors">
                      Details
                    </button>
                    <button className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all">
                      Add to Quote
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-12 flex justify-center">
          <nav className="flex items-center space-x-2">
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Previous
            </button>
            {[1, 2, 3, '...', 8].map((page, idx) => (
              <button
                key={idx}
                className={`w-10 h-10 rounded-lg ${
                  page === 1
                    ? 'bg-emerald-600 text-white'
                    : 'border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {page}
              </button>
            ))}
            <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
              Next
            </button>
          </nav>
        </div>
      </div>
    </section>
  );
};

export default ProductListing;