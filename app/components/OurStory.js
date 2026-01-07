const OurStory = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-6">
              Our Story
            </span>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8">
              From Vision to <span className="text-emerald-600">Reality</span>
            </h2>
            
            <div className="space-y-6">
              <p className="text-lg text-gray-600">
                Founded in 2019, TCC NG began as a vision to accelerate Nigeria's adoption of 
                electric vehicles. We saw the need for reliable, professional EV charging infrastructure 
                as more Nigerians embraced sustainable transportation.
              </p>
              
              <p className="text-lg text-gray-600">
                What started as a small team of electrical engineers and EV enthusiasts has grown into 
                Nigeria's leading EV charging installation company, serving residential, commercial, 
                and industrial clients across the country.
              </p>
              
              <p className="text-lg text-gray-600">
                Today, we're proud to have installed hundreds of charging stations, trained dozens 
                of certified installers, and played a key role in shaping Nigeria's EV ecosystem.
              </p>
            </div>

            {/* Founder Quote */}
            <div className="mt-10 p-6 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl border border-emerald-200">
              <div className="flex items-start">
                <svg className="w-8 h-8 text-emerald-500 mr-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM5 7a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1zm1 3a1 1 0 100 2h3a1 1 0 100-2H6z" clipRule="evenodd" />
                </svg>
                <div>
                  <p className="text-gray-800 italic mb-2">
                    "Our mission is simple: make EV charging accessible, reliable, and hassle-free for every Nigerian."
                  </p>
                  <div className="text-gray-600">
                    <span className="font-semibold">Adebayo Johnson</span>, Founder & CEO
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-gray-50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Our Milestones</h3>
            
            <div className="space-y-8">
              {[
                { year: '2019', title: 'Company Founded', description: 'Started with 3 team members and our first installation' },
                { year: '2020', title: 'Expanded Nationally', description: 'Launched services in 3 major Nigerian cities' },
                { year: '2021', title: 'Commercial Division', description: 'Began serving corporate and industrial clients' },
                { year: '2022', title: 'Training Academy', description: 'Established EV installer certification program' },
                { year: '2023', title: '500+ Installations', description: 'Reached major milestone in installations completed' },
                { year: '2024', title: 'Industry Leadership', description: 'Recognized as Nigeria\'s leading EV installer' },
              ].map((milestone, index) => (
                <div key={index} className="flex items-start group">
                  <div className="flex-shrink-0 w-16">
                    <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <span className="text-white font-bold">{milestone.year}</span>
                    </div>
                  </div>
                  <div className="ml-6">
                    <h4 className="font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                      {milestone.title}
                    </h4>
                    <p className="text-gray-600 mt-1">{milestone.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurStory;