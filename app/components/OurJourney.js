const OurJourney = () => {
  const timeline = [
    {
      year: '2019',
      quarter: 'Q1',
      title: 'Company Foundation',
      description: 'Founded with a vision to accelerate EV adoption in Nigeria',
      achievements: ['First team of 3 members', 'Initial R&D completed', 'First client acquisition']
    },
    {
      year: '2020',
      quarter: 'Q2',
      title: 'First Major Project',
      description: 'Successfully completed 50+ residential installations',
      achievements: ['Expanded to Lagos & Abuja', 'Established vendor partnerships', 'Developed training protocols']
    },
    {
      year: '2021',
      quarter: 'Q3',
      title: 'Commercial Expansion',
      description: 'Launched commercial division for businesses',
      achievements: ['First corporate client', 'Established 24/7 support', 'Team grew to 15 members']
    },
    {
      year: '2022',
      quarter: 'Q4',
      title: 'Training Academy',
      description: 'Established EV installer certification program',
      achievements: ['First certification batch', 'Partnership with technical schools', 'Standardized installation processes']
    },
    {
      year: '2023',
      quarter: 'Q1',
      title: 'Nationwide Reach',
      description: 'Expanded services to 6 major cities',
      achievements: ['500+ installations milestone', 'International certifications', 'Industry recognition']
    },
    {
      year: '2024',
      quarter: 'Present',
      title: 'Industry Leadership',
      description: 'Recognized as Nigeria\'s leading EV charging solutions provider',
      achievements: ['Innovation awards', 'Government partnerships', 'Future expansion plans']
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-emerald-600">Growth Journey</span>
          </h2>
          <p className="text-lg text-gray-600">
            From humble beginnings to industry leadership
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-emerald-500 via-green-400 to-emerald-300"></div>

          {/* Timeline Items */}
          <div className="space-y-12 md:space-y-0">
            {timeline.map((item, index) => (
              <div 
                key={index} 
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Year Marker */}
                <div className="flex-shrink-0 w-24 mb-6 md:mb-0">
                  <div className="bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-xl p-4 text-center shadow-lg">
                    <div className="text-2xl font-bold">{item.year}</div>
                    <div className="text-sm opacity-90">{item.quarter}</div>
                  </div>
                </div>

                {/* Connecting Line (Mobile) */}
                <div className="md:hidden absolute left-1/2 transform -translate-x-1/2 h-8 w-1 bg-gradient-to-b from-emerald-500 to-green-400 -top-4"></div>

                {/* Content Card */}
                <div className={`flex-1 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-shadow">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                    <p className="text-gray-600 mb-6">{item.description}</p>
                    
                    <div className="space-y-3">
                      {item.achievements.map((achievement, idx) => (
                        <div key={idx} className="flex items-center text-gray-700">
                          <svg className="w-5 h-5 text-emerald-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {achievement}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Connecting Dot */}
                <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-white border-4 border-emerald-500 rounded-full z-10"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Future Vision */}
        <div className="mt-16 bg-gradient-to-r from-emerald-900 to-gray-900 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-6">Looking to the Future</h3>
              <p className="text-emerald-100 mb-6">
                Our journey continues as we expand our services, innovate with new technologies, 
                and work towards our vision of a fully electric Nigeria.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full mr-4"></div>
                  Expansion to 10 more Nigerian cities by 2025
                </li>
                <li className="flex items-center">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full mr-4"></div>
                  Launch of solar-powered charging stations
                </li>
                <li className="flex items-center">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full mr-4"></div>
                  Training 100+ certified EV installers
                </li>
                <li className="flex items-center">
                  <div className="w-3 h-3 bg-emerald-400 rounded-full mr-4"></div>
                  Partnerships with automotive manufacturers
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="inline-block bg-white/10 backdrop-blur-sm rounded-2xl p-8">
                <h4 className="text-xl font-bold mb-4">Join Our Journey</h4>
                <p className="text-emerald-100 mb-6">
                  Be part of Nigeria's electric vehicle revolution
                </p>
                <button className="bg-gradient-to-r from-emerald-500 to-green-500 text-white px-8 py-3 rounded-lg font-bold hover:shadow-xl transition-all">
                  Partner With Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurJourney;