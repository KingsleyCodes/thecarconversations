const InstallationProcess = () => {
  const steps = [
    {
      number: '01',
      title: 'Initial Consultation',
      description: 'We discuss your needs, vehicle type, and installation location to recommend the perfect charger.',
      icon: '💬',
      details: ['Free assessment', 'Charger recommendations', 'Cost estimation']
    },
    {
      number: '02',
      title: 'Site Survey & Planning',
      description: 'Our experts visit your location to assess electrical capacity and plan the optimal installation.',
      icon: '📐',
      details: ['Electrical assessment', 'Installation plan', 'Permit guidance']
    },
    {
      number: '03',
      title: 'Charger Selection',
      description: 'Choose from our range of certified EV chargers that match your vehicle and usage needs.',
      icon: '🔌',
      details: ['Brand options', 'Speed selection', 'Smart features']
    },
    {
      number: '04',
      title: 'Installation',
      description: 'Professional installation by certified electricians with safety as our top priority.',
      icon: '⚡',
      details: ['Professional installation', 'Safety testing', 'Clean setup']
    },
    {
      number: '05',
      title: 'Testing & Training',
      description: 'We test the installation thoroughly and train you on how to use your new EV charger.',
      icon: '✅',
      details: ['System testing', 'User training', 'App setup']
    },
    {
      number: '06',
      title: 'Ongoing Support',
      description: '24/7 support, regular maintenance, and warranty services for peace of mind.',
      icon: '🛠️',
      details: ['24/7 support', 'Maintenance plans', 'Warranty coverage']
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
            Simple <span className="text-emerald-400">Installation Process</span>
          </h2>
          <p className="text-xl text-gray-300">
            From consultation to charging - a seamless journey to power your electric vehicle
          </p>
        </div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Vertical line for desktop */}
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-emerald-500/50 to-emerald-400/20"></div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {steps.map((step, index) => (
              <div 
                key={step.number} 
                className={`relative ${index % 2 === 0 ? 'lg:text-right lg:pr-12' : 'lg:pl-12 lg:mt-24'}`}
              >
                {/* Desktop connector dots */}
                <div className="hidden lg:block absolute top-8 w-4 h-4 rounded-full bg-emerald-500 border-4 border-gray-900"
                  style={index % 2 === 0 ? { right: '-2.1rem' } : { left: '-2.1rem' }}
                ></div>

                {/* Step Card */}
                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border border-gray-700/50 hover:border-emerald-500/50 transition-all duration-300 hover:scale-[1.02]">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-14 h-14 bg-gradient-to-br from-emerald-600 to-emerald-400 rounded-xl flex items-center justify-center">
                        <span className="text-2xl">{step.icon}</span>
                      </div>
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-emerald-400 px-3 py-1 bg-emerald-400/10 rounded-full">
                          Step {step.number}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                      <p className="text-gray-300 mb-4">{step.description}</p>
                      
                      <ul className="space-y-2">
                        {step.details.map((detail, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-400">
                            <svg className="w-4 h-4 text-emerald-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-emerald-600/20 to-green-500/20 border border-emerald-500/30 rounded-2xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Start Your EV Journey?</h3>
            <p className="text-gray-300 mb-6">
              Book a free consultation and get a personalized quote for your EV charger installation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-gradient-to-r from-emerald-600 to-green-500 text-white px-8 py-3 rounded-xl font-bold hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105">
                Book Free Consultation
              </button>
              <button className="bg-white/10 backdrop-blur-sm text-white border border-white/30 px-8 py-3 rounded-xl font-bold hover:bg-white/20 transition-all duration-300">
                Download Process Guide
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstallationProcess;