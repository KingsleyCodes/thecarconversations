const ServiceDetail = () => {
  const services = [
    {
      id: 1,
      title: 'Home Charger Installation',
      description: 'Professional installation of EV chargers for residential properties, apartments, and private homes.',
      icon: '🏠',
      features: [
        'Single-family homes',
        'Apartment complexes',
        'Gated communities',
        'Private residences'
      ],
      process: [
        'Site assessment & planning',
        'Electrical system upgrade',
        'Charger installation',
        'Testing & training'
      ],
      benefits: [
        'Convenient home charging',
        'Lower electricity rates',
        'Increased property value',
        '24/7 charging access'
      ],
      priceRange: '₦250,000 - ₦800,000'
    },
    {
      id: 2,
      title: 'Commercial Installation',
      description: 'EV charging solutions for businesses, offices, hotels, and commercial properties.',
      icon: '🏢',
      features: [
        'Office buildings',
        'Shopping malls',
        'Hotels & resorts',
        'Public parking'
      ],
      process: [
        'Business consultation',
        'Multi-port planning',
        'Payment system setup',
        'Maintenance plan'
      ],
      benefits: [
        'Revenue generation',
        'Employee satisfaction',
        'Green certification',
        'Customer attraction'
      ],
      priceRange: '₦1,500,000+'
    },
    {
      id: 3,
      title: 'Fast Charger Installation',
      description: 'DC fast charging stations for commercial and public use with rapid charging capabilities.',
      icon: '⚡',
      features: [
        'DC fast charging',
        'Multiple connectors',
        'Cloud management',
        'Payment integration'
      ],
      process: [
        'Power capacity assessment',
        'Commercial permitting',
        'Grid connection',
        'System commissioning'
      ],
      benefits: [
        '80% charge in 30 minutes',
        'High utilization',
        'Premium pricing',
        'Brand visibility'
      ],
      priceRange: '₦5,000,000 - ₦25,000,000'
    },
    {
      id: 4,
      title: 'Maintenance & Support',
      description: 'Regular maintenance, emergency repair, and 24/7 support for all EV charging stations.',
      icon: '🔧',
      features: [
        'Preventive maintenance',
        'Emergency repair',
        'Remote monitoring',
        'Warranty service'
      ],
      process: [
        'Regular inspection',
        'Performance testing',
        'Software updates',
        'Component replacement'
      ],
      benefits: [
        'Maximum uptime',
        'Extended lifespan',
        'Safety compliance',
        'Peace of mind'
      ],
      priceRange: '₦50,000/month'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Detailed <span className="text-emerald-600">Service Breakdown</span>
          </h2>
          <p className="text-lg text-gray-600">
            Each service includes professional installation, quality assurance, and ongoing support
          </p>
        </div>

        {/* Services Grid */}
        <div className="space-y-12">
          {services.map((service, index) => (
            <div 
              key={service.id} 
              className={`bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200 ${
                index % 2 === 0 ? '' : ''
              }`}
            >
              <div className="p-6 md:p-8 lg:p-10">
                {/* Service Header */}
                <div className="flex flex-col md:flex-row md:items-start gap-6 mb-8">
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-2xl flex items-center justify-center">
                      <span className="text-4xl">{service.icon}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                      <div>
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                          {service.title}
                        </h3>
                        <p className="text-gray-600 mb-4">
                          {service.description}
                        </p>
                      </div>
                      <div className="bg-emerald-50 text-emerald-700 font-bold px-4 py-2 rounded-lg">
                        {service.priceRange}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {/* Features */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h4 className="font-bold text-gray-900">Features</h4>
                    </div>
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Process */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                        </svg>
                      </div>
                      <h4 className="font-bold text-gray-900">Process</h4>
                    </div>
                    <ul className="space-y-3">
                      {service.process.map((step, idx) => (
                        <li key={idx} className="flex items-start text-gray-700">
                          <span className="text-sm font-bold text-emerald-600 mr-3">{idx + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Benefits */}
                  <div className="bg-gray-50 rounded-xl p-6">
                    <div className="flex items-center mb-4">
                      <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mr-3">
                        <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <h4 className="font-bold text-gray-900">Benefits</h4>
                    </div>
                    <ul className="space-y-3">
                      {service.benefits.map((benefit, idx) => (
                        <li key={idx} className="flex items-center text-gray-700">
                          <svg className="w-4 h-4 text-emerald-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-between items-center pt-8 border-t border-gray-200">
                  <div className="text-gray-600">
                    <span className="font-semibold">Includes:</span> 2-year warranty • 24/7 support • Professional installation
                  </div>
                  <div className="flex gap-3">
                    <button className="px-6 py-3 bg-emerald-50 text-emerald-700 font-semibold rounded-lg hover:bg-emerald-100 transition-colors">
                      Download Brochure
                    </button>
                    <button className="px-6 py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white font-semibold rounded-lg hover:shadow-lg transition-all">
                      Get Quote for This Service
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceDetail;