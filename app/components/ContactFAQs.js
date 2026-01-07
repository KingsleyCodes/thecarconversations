"use client";

import { useState } from 'react';

const ContactFAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'How quickly will I receive a response to my inquiry?',
      answer: 'We respond to all inquiries within 24 hours during business days. Emergency support requests receive immediate attention 24/7.',
      category: 'Response Time'
    },
    {
      question: 'Do you provide free consultations and quotes?',
      answer: 'Yes! We offer free virtual consultations and no-obligation quotes for all our services. Just contact us to schedule a consultation.',
      category: 'Quotes'
    },
    {
      question: 'What information should I provide when requesting a quote?',
      answer: 'For accurate quotes, please provide: your location, EV model, preferred charger type, installation location details, and any special requirements.',
      category: 'Quotes'
    },
    {
      question: 'Can I visit your office without an appointment?',
      answer: 'We recommend scheduling an appointment to ensure the right expert is available to assist you. Walk-ins are welcome but may experience wait times.',
      category: 'Office Visits'
    },
    {
      question: 'What are your emergency support hours?',
      answer: 'Our emergency technical support line (+234 812 345 6791) is available 24/7 for urgent charging issues. Non-emergency inquiries are handled during business hours.',
      category: 'Support'
    },
    {
      question: 'Do you service areas outside your office locations?',
      answer: 'Yes! We provide mobile installation and support services across Nigeria. Contact us to check service availability in your area.',
      category: 'Service Area'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept bank transfers, credit/debit cards, and payment plans. All major Nigerian banks and payment platforms are supported.',
      category: 'Payments'
    },
    {
      question: 'How do I schedule an installation?',
      answer: 'Contact our sales team for a consultation. After quote approval, we\'ll schedule installation at your preferred date and time.',
      category: 'Installation'
    }
  ];

  const categories = ['All', 'Response Time', 'Quotes', 'Office Visits', 'Support', 'Service Area', 'Payments', 'Installation'];
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredFaqs = activeCategory === 'All' 
    ? faqs 
    : faqs.filter(faq => faq.category === activeCategory);

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Contact <span className="text-emerald-600">FAQs</span>
          </h2>
          <p className="text-lg text-gray-600">
            Common questions about contacting and working with TCC NG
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
                  {faq.category === 'Quotes' && (
                    <button className="text-emerald-600 font-semibold flex items-center hover:text-emerald-700">
                      Request Free Quote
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
          <div className="inline-block bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl p-8 md:p-12 text-white max-w-3xl">
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              Still Have Questions?
            </h3>
            <p className="text-emerald-100 mb-6">
              Our team is ready to answer any questions you have about our services, 
              pricing, or technical requirements.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-emerald-700 px-8 py-3 rounded-lg font-bold hover:bg-emerald-50 transition-colors">
                Live Chat Now
              </button>
              <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors">
                Call: +234 812 345 6789
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFAQs;