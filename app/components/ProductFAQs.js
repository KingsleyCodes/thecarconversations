"use client";

import { useState } from 'react';

const ProductFAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'What warranty do your products come with?',
      answer: 'Our products come with 2-5 years warranty depending on the model. Premium models include extended warranty options.',
      category: 'Warranty'
    },
    {
      question: 'Do you provide installation with product purchase?',
      answer: 'Yes! All our chargers include professional installation. Our certified electricians handle everything from electrical upgrades to final testing.',
      category: 'Installation'
    },
    {
      question: 'Can I use these chargers with my specific EV model?',
      answer: 'All our chargers use standard Type 2 connectors compatible with all modern EVs in Nigeria. We provide adapters if needed.',
      category: 'Compatibility'
    },
    {
      question: 'What maintenance is required for EV chargers?',
      answer: 'Basic cleaning and visual inspection. We recommend professional maintenance every 6-12 months which we provide as a service.',
      category: 'Maintenance'
    },
    {
      question: 'How long does shipping take?',
      answer: 'Most products are available for immediate dispatch. Delivery takes 3-7 days across Nigeria. Fast-track shipping available.',
      category: 'Shipping'
    },
    {
      question: 'Do you offer financing options?',
      answer: 'Yes! We offer flexible payment plans starting from 6 months. Contact our sales team for financing options.',
      category: 'Payment'
    },
    {
      question: 'What if I need to upgrade later?',
      answer: 'We provide upgrade paths for all our products. Trade-in options available for existing customers.',
      category: 'Upgrades'
    },
    {
      question: 'Are your products certified for Nigeria?',
      answer: 'All our products are SON certified and meet Nigerian electrical standards. We handle all regulatory compliance.',
      category: 'Certification'
    }
  ];

  const categories = ['All', 'Warranty', 'Installation', 'Compatibility', 'Maintenance', 'Shipping', 'Payment', 'Upgrades', 'Certification'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredFaqs = activeCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Product <span className="text-emerald-600">FAQs</span>
          </h2>
          <p className="text-lg text-gray-600">
            Common questions about our EV chargers and accessories
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-3 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeCategory === category
                  ? 'bg-emerald-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FAQs */}
        <div className="max-w-4xl mx-auto space-y-4">
          {filteredFaqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center">
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mr-4">
                    {faq.category}
                  </span>
                  <span className="font-bold text-gray-900 text-lg">{faq.question}</span>
                </div>
                <svg 
                  className={`w-6 h-6 text-gray-500 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {openIndex === index && (
                <div className="p-6 border-t border-gray-100">
                  <p className="text-gray-700 mb-4">{faq.answer}</p>
                  {faq.category === 'Payment' && (
                    <button className="text-emerald-600 font-semibold flex items-center hover:text-emerald-700">
                      View Financing Options
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Expert Advice */}
        <div className="mt-16 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">
                Need Expert Advice on Product Selection?
              </h3>
              <p className="text-emerald-100 mb-6">
                Our EV experts can help you choose the perfect charger based on your vehicle, usage patterns, and electrical setup.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-white text-emerald-700 px-8 py-3 rounded-lg font-bold hover:bg-emerald-50 transition-colors">
                  Schedule Consultation
                </button>
                <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors">
                  Call Expert: +234 812 345 6789
                </button>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-8">
              <h4 className="font-bold text-xl mb-4">Free Product Selection Guide</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Personalized charger recommendations
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Installation cost estimation
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Government incentive information
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductFAQs;