"use client";

import { useState } from 'react';

const FeaturedProducts = () => {
  const [activeTab, setActiveTab] = useState('home');

  const tabs = [
    { id: 'home', label: 'Home Chargers' },
    { id: 'commercial', label: 'Commercial Chargers' },
    { id: 'portable', label: 'Portable Chargers' }
  ];

  const products = {
    home: [
      {
        id: 1,
        name: 'EVHome Pro 7kW',
        type: 'Wall-mounted',
        price: '₦450,000',
        features: ['7kW Fast Charging', 'WiFi Smart Control', 'Weatherproof IP65'],
        imageColor: 'bg-gradient-to-br from-blue-100 to-blue-50'
      },
      {
        id: 2,
        name: 'ChargeMaster 11kW',
        type: 'Smart Charger',
        price: '₦680,000',
        features: ['11kW Ultra Fast', 'Solar Integration', 'Load Management'],
        imageColor: 'bg-gradient-to-br from-emerald-100 to-emerald-50'
      },
      {
        id: 3,
        name: 'EcoCharge 22kW',
        type: 'Three-Phase',
        price: '₦950,000',
        features: ['22kW Commercial Grade', 'RFID Access', 'Multiple Users'],
        imageColor: 'bg-gradient-to-br from-purple-100 to-purple-50'
      }
    ],
    commercial: [
      {
        id: 4,
        name: 'PowerStation 50kW',
        type: 'DC Fast Charger',
        price: '₦8,500,000',
        features: ['50kW DC Fast Charge', 'Dual Ports', 'Payment System'],
        imageColor: 'bg-gradient-to-br from-orange-100 to-orange-50'
      },
      {
        id: 5,
        name: 'BusinessCharge 22kW',
        type: 'Wall-mounted Twin',
        price: '₦1,200,000',
        features: ['Dual 22kW Output', 'User Management', 'Billing Software'],
        imageColor: 'bg-gradient-to-br from-cyan-100 to-cyan-50'
      }
    ],
    portable: [
      {
        id: 6,
        name: 'GoCharge Portable',
        type: 'Mobile Charger',
        price: '₦280,000',
        features: ['Portable Design', 'Type 2 Connector', '10m Cable'],
        imageColor: 'bg-gradient-to-br from-gray-100 to-gray-50'
      }
    ]
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Featured <span className="text-emerald-600">EV Chargers</span>
          </h2>
          <p className="text-lg text-gray-600">
            Choose from our range of certified and reliable EV chargers for every need
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-xl bg-gray-100 p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-white text-emerald-700 shadow-lg'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products[activeTab].map((product) => (
            <div 
              key={product.id} 
              className="group bg-white rounded-2xl border border-gray-200 hover:border-emerald-300 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Product Image */}
              <div className={`h-48 ${product.imageColor} rounded-t-2xl flex items-center justify-center p-8`}>
                <div className="w-32 h-32 rounded-full bg-white/50 flex items-center justify-center">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-r from-emerald-400 to-green-500 flex items-center justify-center">
                    <span className="text-white text-2xl font-bold">EV</span>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{product.name}</h3>
                    <p className="text-gray-500 text-sm">{product.type}</p>
                  </div>
                  <span className="text-2xl font-bold text-emerald-700">{product.price}</span>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-600">
                      <svg className="w-4 h-4 text-emerald-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <div className="flex gap-3">
                  <button className="flex-1 bg-emerald-50 text-emerald-700 font-semibold py-3 rounded-lg hover:bg-emerald-100 transition-colors">
                    Learn More
                  </button>
                  <button className="flex-1 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-semibold py-3 rounded-lg hover:shadow-lg transition-all">
                    Get Quote
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Note */}
        <div className="mt-12 text-center">
          <p className="text-gray-600">
            All products include professional installation, 2-year warranty, and 24/7 support
          </p>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;