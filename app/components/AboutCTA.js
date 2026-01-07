const AboutCTA = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Ready to <span className="text-emerald-600">Partner With Us?</span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Whether you're looking for EV charging solutions, partnership opportunities, or 
            career possibilities, we'd love to connect with you.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {[
              {
                title: 'For Clients',
                description: 'Get professional EV charging solutions for your home or business',
                icon: '🏠',
                features: ['Free consultation', 'Custom solutions', 'Professional installation'],
                button: 'Get a Quote'
              },
              {
                title: 'For Partners',
                description: 'Explore collaboration opportunities with TCC NG',
                icon: '🤝',
                features: ['Business partnerships', 'Vendor programs', 'Reseller opportunities'],
                button: 'Partner With Us'
              },
              {
                title: 'For Careers',
                description: 'Join our team of EV experts and innovators',
                icon: '👨‍💼',
                features: ['Competitive packages', 'Training programs', 'Growth opportunities'],
                button: 'View Careers'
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
          
          {/* Contact Info */}
          <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-8 md:p-12 border border-emerald-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: '📍',
                  title: 'Our Locations',
                  details: ['Lagos HQ', 'Abuja Office', 'Port Harcourt', 'Nationwide Service']
                },
                {
                  icon: '📞',
                  title: 'Contact Us',
                  details: ['+234 812 345 6789', 'info@TCC NG.com', 'Mon-Fri: 8AM-6PM', '24/7 Emergency Support']
                },
                {
                  icon: '📧',
                  title: 'Connect With Us',
                  details: ['LinkedIn', 'Twitter', 'Instagram', 'Facebook']
                }
              ].map((info, index) => (
                <div key={index} className="text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center text-xl mb-4 mx-auto">
                    {info.icon}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-4">{info.title}</h4>
                  <ul className="space-y-2">
                    {info.details.map((detail, idx) => (
                      <li key={idx} className="text-gray-600">{detail}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <div className="mt-8 pt-8 border-t border-emerald-300 text-center">
              <p className="text-gray-600 mb-4">
                Have questions or want to learn more about our company?
              </p>
              <button className="bg-gradient-to-r from-emerald-600 to-green-500 text-white px-8 py-3 rounded-lg font-bold hover:shadow-xl transition-all">
                Contact Our Team
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutCTA;