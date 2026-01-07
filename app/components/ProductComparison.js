"use client";

import { useState } from 'react';

const ProductComparison = () => {
  const [comparison, setComparison] = useState([1, 2, 3]); // Default compared product IDs

  const products = [
    {
      id: 1,
      name: 'EVHome Basic',
      price: '₦320,000',
      type: 'Home Charger',
      power: '3.7kW',
      connector: 'Type 2',
      cableLength: '5m',
      smartFeatures: 'Basic',
      warranty: '2 Years',
      installation: 'Included',
      bestFor: 'Budget homes, single EV'
    },
    {
      id: 2,
      name: 'EVHome Pro',
      price: '₦680,000',
      type: 'Smart Home Charger',
      power: '11kW',
      connector: 'Type 2',
      cableLength: '7.5m',
      smartFeatures: 'Full',
      warranty: '3 Years',
      installation: 'Included',
      bestFor: 'Families, multiple EVs'
    },
    {
      id: 3,
      name: 'PowerFast 22kW',
      price: '₦1,200,000',
      type: 'Commercial Charger',
      power: '22kW',
      connector: 'Dual Type 2',
      cableLength: '7.5m',
      smartFeatures: 'Advanced',
      warranty: '5 Years',
      installation: 'Professional',
      bestFor: 'Businesses, offices'
    },
    {
      id: 4,
      name: 'BusinessCharge 50kW',
      price: '₦8,500,000',
      type: 'DC Fast Charger',
      power: '50kW',
      connector: 'CCS2',
      cableLength: 'Fixed',
      smartFeatures: 'Enterprise',
      warranty: '5 Years',
      installation: 'Expert',
      bestFor: 'Public charging, fleets'
    }
  ];

  const specs = [
    { key: 'type', label: 'Charger Type' },
    { key: 'power', label: 'Power Output' },
    { key: 'connector', label: 'Connector Type' },
    { key: 'cableLength', label: 'Cable Length' },
    { key: 'smartFeatures', label: 'Smart Features' },
    { key: 'warranty', label: 'Warranty' },
    { key: 'installation', label: 'Installation' },
    { key: 'bestFor', label: 'Best For' }
  ];

  const toggleComparison = (id) => {
    if (comparison.includes(id)) {
      if (comparison.length > 2) {
        setComparison(comparison.filter(item => item !== id));
      }
    } else {
      if (comparison.length < 4) {
        setComparison([...comparison, id]);
      }
    }
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Product <span className="text-emerald-600">Comparison</span>
          </h2>
          <p className="text-lg text-gray-600">
            Compare features and choose the perfect charger for your needs
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-2xl border border-gray-200 shadow-lg">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="p-6 text-left">
                  <h3 className="text-xl font-bold text-gray-900">Specifications</h3>
                </th>
                {products.map((product) => (
                  <th key={product.id} className="p-6 text-center">
                    <div className={`border-2 rounded-xl p-4 transition-all ${
                      comparison.includes(product.id) 
                        ? 'border-emerald-500 bg-emerald-50' 
                        : 'border-gray-200'
                    }`}>
                      <div className="flex justify-between items-start mb-4">
                        <button
                          onClick={() => toggleComparison(product.id)}
                          className={`w-6 h-6 rounded border flex items-center justify-center ${
                            comparison.includes(product.id)
                              ? 'bg-emerald-500 border-emerald-500'
                              : 'bg-white border-gray-300'
                          }`}
                        >
                          {comparison.includes(product.id) && (
                            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </button>
                        {comparison.includes(product.id) && (
                          <span className="px-2 py-1 bg-emerald-500 text-white text-xs rounded-full">
                            Compared
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-gray-900 mb-2">{product.name}</h4>
                      <div className="text-2xl font-bold text-emerald-700 mb-4">{product.price}</div>
                      <button className="w-full py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors">
                        {comparison.includes(product.id) ? 'Remove' : 'Add to Compare'}
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {specs.map((spec, idx) => (
                <tr key={spec.key} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="p-6 font-semibold text-gray-700">{spec.label}</td>
                  {products.map((product) => (
                    <td key={product.id} className="p-6 text-center">
                      <div className={comparison.includes(product.id) ? 'text-gray-900' : 'text-gray-400'}>
                        {product[spec.key]}
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="bg-gray-50">
                <td className="p-6 font-semibold text-gray-700">Actions</td>
                {products.map((product) => (
                  <td key={product.id} className="p-6 text-center">
                    <div className="flex gap-2">
                      <button className="px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg hover:bg-emerald-100 transition-colors">
                        Details
                      </button>
                      <button className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-lg hover:shadow-lg transition-all">
                        Get Quote
                      </button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Comparison Tips */}
        <div className="mt-12 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-8 border border-emerald-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            How to Choose Your Charger
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'For Home Use',
                tips: [
                  'Consider your daily driving distance',
                  'Check your electrical panel capacity',
                  'Think about future EV purchases',
                  'Choose smart features for convenience'
                ]
              },
              {
                title: 'For Business',
                tips: [
                  'Calculate expected usage frequency',
                  'Consider multiple charger installations',
                  'Plan for payment systems',
                  'Think about branding opportunities'
                ]
              },
              {
                title: 'Key Considerations',
                tips: [
                  'Power requirements (single/three phase)',
                  'Installation location & accessibility',
                  'Future-proofing with higher capacity',
                  'Warranty and support options'
                ]
              }
            ].map((section, idx) => (
              <div key={idx} className="bg-white rounded-xl p-6 shadow">
                <h4 className="font-bold text-emerald-700 mb-4">{section.title}</h4>
                <ul className="space-y-3">
                  {section.tips.map((tip, tipIdx) => (
                    <li key={tipIdx} className="flex items-start text-gray-700">
                      <svg className="w-5 h-5 text-emerald-500 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductComparison;