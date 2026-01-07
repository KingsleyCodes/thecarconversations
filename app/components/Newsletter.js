const Newsletter = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-emerald-900 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-block p-3 bg-emerald-500/20 rounded-full mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl">✉️</span>
            </div>
          </div>
          
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Stay Updated on <span className="text-emerald-400">EV News</span>
          </h2>
          
          <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
            Get the latest EV charging insights, installation tips, and industry news 
            delivered directly to your inbox.
          </p>
          
          {/* Newsletter Form */}
          <div className="max-w-2xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-gray-300 mb-2 text-left">First Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 text-left">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="Adebayo"
                  />
                </div>
                <div>
                  <label className="block text-gray-300 mb-2 text-left">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
              </div>
              
              <div className="mb-6">
                <label className="block text-gray-300 mb-3 text-left">Topics of Interest</label>
                <div className="flex flex-wrap gap-3">
                  {['Installation Guides', 'Maintenance Tips', 'Industry News', 'Product Reviews', 'Government Policies', 'Solar Charging'].map((topic) => (
                    <label key={topic} className="inline-flex items-center">
                      <input type="checkbox" className="w-4 h-4 text-emerald-600 rounded bg-white/10 border-white/20 focus:ring-emerald-500" />
                      <span className="ml-2 text-gray-300">{topic}</span>
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center mb-6">
                <input type="checkbox" id="privacy" className="w-4 h-4 text-emerald-600 rounded bg-white/10 border-white/20" />
                <label htmlFor="privacy" className="ml-2 text-gray-300 text-sm">
                  I agree to receive emails and accept the privacy policy
                </label>
              </div>
              
              <button className="w-full bg-gradient-to-r from-emerald-500 to-green-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
                Subscribe to Newsletter
              </button>
              
              <p className="text-center text-gray-400 text-sm mt-4">
                No spam, ever. Unsubscribe anytime.
              </p>
            </div>
          </div>
          
          {/* Trust Signals */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">✅</span>
              </div>
              <div className="text-white font-semibold">Weekly Updates</div>
              <div className="text-gray-400 text-sm">Fresh content every week</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <div className="text-white font-semibold">Expert Insights</div>
              <div className="text-gray-400 text-sm">From industry professionals</div>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-2xl">🎁</span>
              </div>
              <div className="text-white font-semibold">Exclusive Content</div>
              <div className="text-gray-400 text-sm">Subscriber-only articles</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;