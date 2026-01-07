const Services = () => {
  const services = [
    {
      id: 1,
      icon: '⚡',
      title: 'Home Charger Installation',
      description: 'Professional installation of EV chargers for residential properties with proper electrical setup.',
      features: ['Fast Charging', 'Smart Connectivity', '24/7 Support']
    },
    {
      id: 2,
      icon: '🏢',
      title: 'Commercial Installation',
      description: 'EV charging solutions for businesses, offices, and commercial complexes.',
      features: ['Multiple Ports', 'Billing Systems', 'Management Dashboard']
    },
    {
      id: 3,
      icon: '🔧',
      title: 'Maintenance & Repair',
      description: 'Regular maintenance and prompt repair services for all EV charger brands.',
      features: ['Regular Checkups', 'Emergency Repair', 'Warranty Claims']
    },
    {
      id: 4,
      icon: '📋',
      title: 'Consultation & Planning',
      description: 'Expert advice on choosing the right EV charger and optimal installation planning.',
      features: ['Site Survey', 'Cost Analysis', 'Permit Assistance']
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Our <span className="text-emerald-600">EV Solutions</span>
          </h2>
          <p className="text-lg text-gray-600">
            Comprehensive EV charging solutions tailored for residential, commercial, and industrial needs across Nigeria.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="group bg-white rounded-2xl p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <span className="text-3xl">{service.icon}</span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6">{service.description}</p>
              
              <ul className="space-y-2">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-700">
                    <svg className="w-4 h-4 text-emerald-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className="mt-6 text-emerald-600 font-semibold flex items-center group-hover:text-emerald-700 transition-colors">
                Learn More
                <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button className="bg-gradient-to-r from-emerald-600 to-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105">
            View All Services
          </button>
        </div>
      </div>
    </section>
  );
};

export default Services;