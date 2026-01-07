const OurMission = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-emerald-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-emerald-600">Purpose</span>
          </h2>
          <p className="text-lg text-gray-600">
            Driving sustainable transportation through innovative charging solutions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Mission */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center mb-6">
              <span className="text-3xl">🎯</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600">
              To accelerate Nigeria's transition to electric mobility by providing accessible, 
              reliable, and professional EV charging solutions that empower individuals and 
              businesses to embrace sustainable transportation.
            </p>
          </div>

          {/* Vision */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center mb-6">
              <span className="text-3xl">👁️</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600">
              To become West Africa's leading EV infrastructure provider, creating a future 
              where every Nigerian has access to convenient and sustainable electric vehicle 
              charging.
            </p>
          </div>

          {/* Impact */}
          <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
            <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center mb-6">
              <span className="text-3xl">🌱</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Impact</h3>
            <p className="text-gray-600">
              We've enabled the avoidance of thousands of tons of CO2 emissions, created 
              new green jobs, and contributed to Nigeria's sustainable development goals 
              through clean transportation infrastructure.
            </p>
          </div>
        </div>

        {/* Impact Stats */}
        <div className="mt-16 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl p-8 md:p-12 text-white">
          <div className="text-center mb-8">
            <h3 className="text-2xl md:text-3xl font-bold mb-4">Environmental Impact</h3>
            <p className="text-emerald-100">Through our installations, we've enabled</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '1,500+', label: 'Tons of CO₂ Avoided', icon: '🌍' },
              { value: '250K+', label: 'Liters of Fuel Saved', icon: '⛽' },
              { value: '50+', label: 'Green Jobs Created', icon: '👨‍🔧' },
              { value: '100%', label: 'Renewable Options', icon: '☀️' },
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-white/10 backdrop-blur-sm rounded-xl">
                <div className="text-3xl mb-4">{stat.icon}</div>
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
                <div className="text-emerald-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurMission;