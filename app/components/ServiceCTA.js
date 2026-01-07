const ServiceCTA = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-900 to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Power Your <span className="text-emerald-400">EV Journey?</span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Get a free, no-obligation quote for your EV charger installation. Our experts will assess your needs and provide a customized solution.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto mb-12">
            {[
              {
                icon: '📞',
                title: 'Book Consultation',
                description: 'Schedule a free 30-minute consultation with our EV experts'
              },
              {
                icon: '📋',
                title: 'Get Free Quote',
                description: 'Receive a detailed quote within 24 hours'
              },
              {
                icon: '📅',
                title: 'Schedule Installation',
                description: 'Book your installation at a convenient time'
              }
            ].map((step, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 hover:border-emerald-500/50 transition-colors">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500/20 to-green-500/20 rounded-xl flex items-center justify-center text-2xl mb-6 mx-auto">
                  {step.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
                <p className="text-gray-400">{step.description}</p>
              </div>
            ))}
          </div>
          
          {/* Contact Form */}
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Request Your Free Quote
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="John Adebayo"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="+234 812 345 6789"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Service Interest</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                  <option>Select service</option>
                  <option>Home Charger Installation</option>
                  <option>Commercial Installation</option>
                  <option>Fast Charger Installation</option>
                  <option>Maintenance & Support</option>
                  <option>Not sure - need consultation</option>
                </select>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">Additional Notes</label>
              <textarea 
                rows="4"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="Tell us about your specific requirements..."
              ></textarea>
            </div>
            
            <div className="flex items-center mb-6">
              <input type="checkbox" id="newsletter" className="w-4 h-4 text-emerald-600 rounded" />
              <label htmlFor="newsletter" className="ml-2 text-gray-700">
                Send me updates about EV technology and special offers
              </label>
            </div>
            
            <button className="w-full bg-gradient-to-r from-emerald-600 to-green-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
              Submit Request for Free Quote
            </button>
            
            <p className="text-center text-gray-600 text-sm mt-4">
              We'll respond within 24 hours. No spam, ever.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceCTA;