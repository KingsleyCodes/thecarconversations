const ServiceComparison = () => {
  const plans = [
    {
      name: 'Basic Home',
      price: '₦250,000',
      period: 'one-time',
      bestFor: 'Single EV households',
      features: [
        { name: '7kW Charger', included: true },
        { name: 'Basic Installation', included: true },
        { name: '1-Year Warranty', included: true },
        { name: 'Smart Features', included: false },
        { name: 'Mobile App', included: false },
        { name: '24/7 Priority Support', included: false },
        { name: 'Regular Maintenance', included: false },
      ],
      color: 'blue'
    },
    {
      name: 'Premium Home',
      price: '₦550,000',
      period: 'one-time',
      bestFor: 'Multiple EV households',
      features: [
        { name: '11kW Charger', included: true },
        { name: 'Premium Installation', included: true },
        { name: '3-Year Warranty', included: true },
        { name: 'Smart Features', included: true },
        { name: 'Mobile App', included: true },
        { name: '24/7 Priority Support', included: true },
        { name: 'Regular Maintenance', included: false },
      ],
      color: 'emerald',
      popular: true
    },
    {
      name: 'Commercial Pro',
      price: '₦1,500,000',
      period: 'per station',
      bestFor: 'Businesses & Public Use',
      features: [
        { name: '22kW+ Charger', included: true },
        { name: 'Professional Installation', included: true },
        { name: '5-Year Warranty', included: true },
        { name: 'Smart Features', included: true },
        { name: 'Mobile App', included: true },
        { name: '24/7 Priority Support', included: true },
        { name: 'Regular Maintenance', included: true },
      ],
      color: 'purple'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Service <span className="text-emerald-600">Packages Comparison</span>
          </h2>
          <p className="text-lg text-gray-600">
            Choose the perfect package for your EV charging needs
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`relative rounded-2xl overflow-hidden border-2 transition-all duration-300 hover:scale-[1.02] ${
                plan.popular 
                  ? 'border-emerald-500 shadow-2xl transform scale-105' 
                  : 'border-gray-200 shadow-lg'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-emerald-600 to-green-500 text-white text-center py-2 font-bold">
                  MOST POPULAR
                </div>
              )}
              
              <div className="p-8">
                {/* Plan Header */}
                <div className="text-center mb-8">
                  <h3 className={`text-2xl font-bold mb-2 ${
                    plan.popular ? 'text-emerald-700' : 'text-gray-900'
                  }`}>
                    {plan.name}
                  </h3>
                  <div className="mb-4">
                    <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                    <span className="text-gray-600"> / {plan.period}</span>
                  </div>
                  <p className="text-gray-600 mb-6">{plan.bestFor}</p>
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center">
                      {feature.included ? (
                        <svg className="w-5 h-5 text-emerald-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      ) : (
                        <svg className="w-5 h-5 text-gray-300 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                      <span className={feature.included ? 'text-gray-900' : 'text-gray-400'}>
                        {feature.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <button className={`w-full py-4 rounded-lg font-bold transition-all ${
                  plan.popular
                    ? 'bg-gradient-to-r from-emerald-600 to-green-500 text-white hover:shadow-xl'
                    : 'bg-gray-900 text-white hover:bg-gray-800'
                }`}>
                  Select This Package
                </button>

                {/* Additional Info */}
                <div className="mt-6 text-center text-sm text-gray-500">
                  All packages include professional installation
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Package */}
        <div className="mt-16 bg-gradient-to-r from-emerald-500 to-green-500 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-4">
                Need a Custom Solution?
              </h3>
              <p className="text-emerald-100 mb-6">
                We create tailored EV charging solutions for unique requirements, large-scale deployments, or special projects.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Custom power requirements
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Large-scale deployments
                </li>
                <li className="flex items-center">
                  <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Special project requirements
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="inline-block bg-white/20 backdrop-blur-sm rounded-xl p-8">
                <h4 className="text-xl font-bold mb-4">Request Custom Quote</h4>
                <button className="bg-white text-emerald-700 px-8 py-4 rounded-lg font-bold hover:bg-emerald-50 transition-colors">
                  Contact Sales Team
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceComparison;