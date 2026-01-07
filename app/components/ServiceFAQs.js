"use client";

import { useState } from 'react';

const ServiceFAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How long does installation take?',
      answer: 'Home installations typically take 1-2 days, while commercial installations may take 3-7 days depending on complexity. Fast-track service available for urgent requirements.',
      category: 'Installation'
    },
    {
      question: 'Do you provide warranty?',
      answer: 'Yes! We offer 2-5 years warranty depending on the package. Premium packages include extended warranty and priority support.',
      category: 'Support'
    },
    {
      question: 'What maintenance is required?',
      answer: 'Basic maintenance includes quarterly inspections. We offer maintenance packages starting from ₦50,000/month covering regular checkups and emergency support.',
      category: 'Maintenance'
    },
    {
      question: 'Can I install a charger in an apartment?',
      answer: 'Yes! We specialize in apartment installations with solutions for both individual units and shared parking facilities.',
      category: 'Residential'
    },
    {
      question: 'What power supply is needed?',
      answer: 'Basic chargers require 220V single-phase, while fast chargers need 380V three-phase power. We conduct free power assessments.',
      category: 'Technical'
    },
    {
      question: 'Do you handle permits and approvals?',
      answer: 'Yes, we handle all necessary permits, DISCO approvals, and regulatory requirements as part of our installation service.',
      category: 'Regulatory'
    },
    {
      question: 'What happens during power outages?',
      answer: 'Our chargers have built-in protection systems. We also offer backup power integration solutions for uninterrupted charging.',
      category: 'Technical'
    },
    {
      question: 'Can I upgrade my charger later?',
      answer: 'Absolutely! We provide upgrade paths for all our installations. Contact us for upgrade options and pricing.',
      category: 'Upgrades'
    }
  ];

  const categories = ['All', 'Installation', 'Support', 'Maintenance', 'Residential', 'Technical', 'Regulatory', 'Upgrades'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredFaqs = activeCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Frequently Asked <span className="text-emerald-600">Questions</span>
          </h2>
          <p className="text-lg text-gray-600">
            Get answers to common questions about our EV charging services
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
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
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
              className="border border-gray-200 rounded-2xl overflow-hidden hover:border-emerald-300 transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-6 text-left flex justify-between items-center bg-gray-50 hover:bg-gray-100 transition-colors"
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
                <div className="p-6 bg-white border-t border-gray-200">
                  <p className="text-gray-700">{faq.answer}</p>
                  {faq.category === 'Technical' && (
                    <button className="mt-4 text-emerald-600 font-semibold flex items-center hover:text-emerald-700">
                      Schedule Power Assessment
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

        {/* Still Have Questions */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-8 border border-emerald-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Still have questions?</h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Our team of EV experts is ready to answer any questions you may have about installation, pricing, or technical requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-emerald-600 to-green-500 text-white px-8 py-3 rounded-lg font-bold hover:shadow-lg transition-all">
                Chat with Support
              </button>
              <button className="bg-white text-emerald-700 border border-emerald-300 px-8 py-3 rounded-lg font-bold hover:bg-emerald-50 transition-colors">
                Call: +234 812 345 6789
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceFAQs;