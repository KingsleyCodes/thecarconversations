import React from 'react';

const OurValues = () => {
  const values = [
    {
      title: 'Excellence',
      description: "We deliver exceptional quality in every installation and maintain the highest standards of professionalism.",
      icon: '⭐',
      principles: ['Quality First', 'Continuous Improvement', 'Attention to Detail']
    },
    {
      title: 'Innovation',
      description: "We embrace new technologies and constantly seek better solutions for our clients.",
      icon: '💡',
      principles: ['Technology Forward', 'Creative Solutions', 'Future Ready']
    },
    {
      title: 'Reliability',
      description: "Our clients trust us because we deliver on our promises, every time.",
      icon: '🛡️',
      principles: ['Dependable Service', '24/7 Support', 'Consistent Quality']
    },
    {
      title: 'Sustainability',
      description: "We're committed to environmental responsibility and promoting clean energy.", // Fixed: Used double quotes
      icon: '🌿',
      principles: ['Eco-Friendly', 'Resource Efficient', 'Clean Energy Advocacy']
    },
    {
      title: 'Customer Focus',
      description: "Our clients' success is our success. We listen, understand, and deliver.", // Fixed: Used double quotes
      icon: '👥',
      principles: ['Client Partnership', 'Transparent Communication', 'Exceptional Service']
    },
    {
      title: 'Safety First',
      description: "The safety of our team and clients is our top priority in every project.",
      icon: '⚠️',
      principles: ['Certified Practices', 'Risk Management', 'Safety Training']
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-emerald-600">Core Values</span>
          </h2>
          <p className="text-lg text-gray-600">
            The principles that guide everything we do at TCC NG
          </p>
        </div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl border border-gray-200 p-8 hover:border-emerald-300 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">{value.icon}</span>
              </div>

              {/* Title & Description */}
              <h3 className="text-2xl font-bold text-gray-900 mb-4">{value.title}</h3>
              <p className="text-gray-600 mb-6">{value.description}</p>

              {/* Principles */}
              <div className="space-y-3">
                {value.principles.map((principle, idx) => (
                  <div key={idx} className="flex items-center text-gray-700">
                    <svg className="w-4 h-4 text-emerald-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {principle}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Value Statement */}
        <div className="mt-16 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-8 md:p-12 border border-emerald-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
                More Than Just Installations
              </h3>
              <p className="text-gray-600">
                Our values aren't just words on a wall — they're the foundation of our company culture. 
                They guide our decisions, shape our services, and ensure we deliver exceptional value 
                to every client we serve.
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <h4 className="font-bold text-emerald-700 mb-4">Our Commitment</h4>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                  Every installation meets international safety standards
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                  Ongoing training for all our technicians
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                  Transparent pricing with no hidden costs
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                  24/7 support for all our clients
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurValues;