const ContactCTA = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Ready to Get <span className="text-emerald-600">Started?</span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Choose the option that works best for you. We're here to make your EV charging 
            installation experience smooth and hassle-free.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {[
              {
                title: 'Quick Quote',
                description: 'Get a fast, no-obligation quote for your EV charger installation',
                icon: '💰',
                features: ['Instant estimate', 'Multiple options', 'No commitment'],
                button: 'Get Instant Quote'
              },
              {
                title: 'Schedule Consultation',
                description: 'Book a free consultation with our EV experts',
                icon: '📅',
                features: ['30-minute session', 'Expert advice', 'Site assessment'],
                button: 'Book Now'
              },
              {
                title: 'Emergency Support',
                description: '24/7 technical support for urgent charging issues',
                icon: '🚨',
                features: ['Immediate response', 'Expert technicians', 'On-site support'],
                button: 'Emergency Call'
              }
            ].map((option, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 border border-gray-200 hover:border-emerald-300 transition-colors">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center text-2xl mb-6 mx-auto">
                  {option.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{option.title}</h4>
                <p className="text-gray-600 mb-6">{option.description}</p>
                
                <ul className="space-y-3 mb-6">
                  {option.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-gray-700">
                      <svg className="w-4 h-4 text-emerald-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                
                <button className="w-full py-3 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-colors">
                  {option.button}
                </button>
              </div>
            ))}
          </div>
          
          {/* Social Media */}
          <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-8 md:p-12 border border-emerald-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">
              Connect With Us on Social Media
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
              {[
                {
                  platform: 'Facebook',
                  handle: '@TCC NG',
                  icon: '📘',
                  followers: '15K+'
                },
                {
                  platform: 'Twitter',
                  handle: '@TCC NG',
                  icon: '🐦',
                  followers: '12K+'
                },
                {
                  platform: 'Instagram',
                  handle: '@TCC NG',
                  icon: '📸',
                  followers: '8K+'
                },
                {
                  platform: 'LinkedIn',
                  handle: 'TCC NG',
                  icon: '💼',
                  followers: '5K+'
                }
              ].map((social, index) => (
                <a 
                  key={index}
                  href="#" 
                  className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center text-xl mb-4 mx-auto">
                    {social.icon}
                  </div>
                  <div className="font-bold text-gray-900 mb-1">{social.platform}</div>
                  <div className="text-gray-600 mb-2">{social.handle}</div>
                  <div className="text-emerald-600 text-sm">{social.followers} followers</div>
                </a>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-emerald-300 text-center">
              <p className="text-gray-600 mb-4">
                Stay updated with the latest EV news, installation tips, and special offers
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-colors">
                  Follow Us
                </button>
                <button className="px-6 py-3 border border-emerald-600 text-emerald-600 rounded-lg font-bold hover:bg-emerald-50 transition-colors">
                  Join Community
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;