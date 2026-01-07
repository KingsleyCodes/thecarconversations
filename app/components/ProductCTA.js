const ProductCTA = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Ready to Power Your <span className="text-emerald-600">EV Journey?</span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Get expert advice, pricing, and installation quotes for your perfect EV charging solution.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {[
              {
                title: 'Product Inquiry',
                description: 'Get detailed specs and pricing for specific products',
                icon: '📋',
                button: 'Request Product Info'
              },
              {
                title: 'Bulk Purchase',
                description: 'Special pricing for multiple units or commercial orders',
                icon: '🏢',
                button: 'Contact Sales'
              },
              {
                title: 'Installation Quote',
                description: 'Get a complete quote including installation',
                icon: '🔧',
                button: 'Get Installation Quote'
              }
            ].map((option, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 border border-gray-200 hover:border-emerald-300 transition-colors">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center text-2xl mb-6 mx-auto">
                  {option.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{option.title}</h4>
                <p className="text-gray-600 mb-6">{option.description}</p>
                <button className="w-full py-3 bg-emerald-600 text-white rounded-lg font-bold hover:bg-emerald-700 transition-colors">
                  {option.button}
                </button>
              </div>
            ))}
          </div>
          
          {/* Contact Form */}
          <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl shadow-2xl p-8 md:p-12 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">
              Request Product Catalog
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className="block text-gray-300 mb-2">Full Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="John Adebayo"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  placeholder="+234 812 345 6789"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-2">Product Interest</label>
                <select className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                  <option className="bg-gray-900">Select product category</option>
                  <option className="bg-gray-900">Home Chargers</option>
                  <option className="bg-gray-900">Commercial Chargers</option>
                  <option className="bg-gray-900">Fast Chargers</option>
                  <option className="bg-gray-900">Portable Chargers</option>
                  <option className="bg-gray-900">All Products</option>
                </select>
              </div>
            </div>
            
            <div className="mb-6">
              <label className="block text-gray-300 mb-2">Additional Requirements</label>
              <textarea 
                rows="3"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                placeholder="Tell us about your specific needs..."
              ></textarea>
            </div>
            
            <div className="flex items-center mb-6">
              <input type="checkbox" id="catalog" className="w-4 h-4 text-emerald-600 rounded" />
              <label htmlFor="catalog" className="ml-2 text-gray-300">
                Send me the complete product catalog and pricing
              </label>
            </div>
            
            <button className="w-full bg-gradient-to-r from-emerald-500 to-green-500 text-white py-4 rounded-xl font-bold text-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300">
              Request Catalog & Pricing
            </button>
            
            <p className="text-center text-gray-400 text-sm mt-4">
              We'll respond with detailed information within 24 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCTA;