const ProductHero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-br from-emerald-900 via-gray-900 to-black">
      {/* Animated background elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent animate-pulse"></div>
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500 to-transparent animate-pulse"></div>
      
      {/* Floating circles */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-emerald-500 rounded-full opacity-30 animate-bounce"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-green-500 rounded-full opacity-20 animate-bounce" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-1/3 left-1/4 w-3 h-3 bg-emerald-400 rounded-full opacity-40 animate-bounce" style={{ animationDelay: '1s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-full text-sm font-semibold mb-6">
              Premium Products
            </span>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              High-Quality <span className="text-emerald-400">EV Chargers</span> & Accessories
            </h1>
            
            <p className="text-xl text-gray-300 mb-8">
              Discover our range of certified, reliable, and smart EV charging solutions designed for Nigerian conditions. From home chargers to commercial stations.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-105">
                Shop Chargers
              </button>
              <button className="bg-white/10 backdrop-blur-sm text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/20 transition-all duration-300">
                Download Catalog
              </button>
            </div>
          </div>

          {/* Featured Product */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 transform hover:scale-[1.02] transition-all duration-300">
            <div className="text-center mb-6">
              <div className="inline-block px-4 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-sm font-semibold mb-4">
                Featured Product
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">EVHome Pro 11kW</h3>
              <p className="text-gray-300 mb-4">Smart Home Charger</p>
            </div>
            
            {/* Product Image */}
            <div className="h-48 bg-gradient-to-br from-emerald-900/50 to-gray-900/50 rounded-xl flex items-center justify-center mb-6">
              <div className="relative">
                <div className="w-40 h-40 rounded-full bg-gradient-to-r from-emerald-500 to-green-500 flex items-center justify-center">
                  <span className="text-white text-4xl font-bold">EV</span>
                </div>
                <div className="absolute -top-2 -right-2 w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold">🔥</span>
                </div>
              </div>
            </div>
            
            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { label: 'Power', value: '11kW' },
                { label: 'Connector', value: 'Type 2' },
                { label: 'Cable', value: '7.5m' },
                { label: 'Warranty', value: '3 Years' },
              ].map((item, idx) => (
                <div key={idx} className="bg-white/5 rounded-lg p-3 text-center">
                  <div className="text-sm text-gray-400">{item.label}</div>
                  <div className="font-bold text-white">{item.value}</div>
                </div>
              ))}
            </div>
            
            <button className="w-full bg-gradient-to-r from-emerald-600 to-green-500 text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all">
              View Details • ₦680,000
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductHero;