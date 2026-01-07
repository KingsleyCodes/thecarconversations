const OurTeam = () => {
  const teamMembers = [
    {
      name: 'Adebayo Johnson',
      role: 'Founder & CEO',
      bio: 'Electrical engineer with 15+ years experience. Passionate about sustainable energy.',
      expertise: ['EV Infrastructure', 'Business Strategy', 'Renewable Energy'],
      image: '👨🏾‍💼'
    },
    {
      name: 'Chinwe Okonkwo',
      role: 'Chief Operations Officer',
      bio: 'Operations expert specializing in scalable service delivery across Nigeria.',
      expertise: ['Project Management', 'Quality Control', 'Team Leadership'],
      image: '👩🏾‍💼'
    },
    {
      name: 'Emeka Nwosu',
      role: 'Head of Technical Services',
      bio: 'Certified master electrician with expertise in EV charging systems.',
      expertise: ['Electrical Systems', 'Installation Standards', 'Safety Protocols'],
      image: '👨🏾‍🔧'
    },
    {
      name: 'Funke Adebayo',
      role: 'Customer Success Director',
      bio: 'Dedicated to ensuring every client has an exceptional experience.',
      expertise: ['Client Relations', 'Support Systems', 'Training Programs'],
      image: '👩🏾‍💻'
    },
    {
      name: 'Ibrahim Musa',
      role: 'Lead Installer',
      bio: 'Certified EV installer with 200+ successful installations.',
      expertise: ['On-site Installation', 'Troubleshooting', 'Technical Training'],
      image: '👷🏾‍♂️'
    },
    {
      name: 'Grace Chukwu',
      role: 'Technical Support Lead',
      bio: 'Provides 24/7 technical support and maintenance services.',
      expertise: ['Technical Support', 'Maintenance', 'Remote Diagnostics'],
      image: '👩🏾‍🔬'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Meet Our <span className="text-emerald-600">Expert Team</span>
          </h2>
          <p className="text-lg text-gray-600">
            Certified professionals dedicated to delivering exceptional EV charging solutions
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {teamMembers.map((member, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              {/* Member Header */}
              <div className="p-8">
                <div className="flex items-start gap-6">
                  {/* Avatar */}
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-2xl flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
                      {member.image}
                    </div>
                  </div>

                  {/* Name & Role */}
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                    <div className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold inline-block mb-3">
                      {member.role}
                    </div>
                    <p className="text-gray-600 text-sm">{member.bio}</p>
                  </div>
                </div>
              </div>

              {/* Expertise */}
              <div className="px-8 pb-8">
                <h4 className="font-semibold text-gray-900 mb-3">Areas of Expertise</h4>
                <div className="flex flex-wrap gap-2">
                  {member.expertise.map((skill, idx) => (
                    <span 
                      key={idx} 
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-emerald-100 hover:text-emerald-700 transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Hover Card */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/90 to-green-600/90 rounded-2xl p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-white">
                <div className="text-center">
                  <h3 className="text-xl font-bold mb-3">{member.name}</h3>
                  <p className="mb-4">{member.bio}</p>
                  <button className="px-6 py-2 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-emerald-50 transition-colors">
                    Connect on LinkedIn
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Team Stats */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
              Why Choose Our Team?
            </h3>
            <p className="text-gray-600">
              Our team brings together decades of experience and specialized expertise
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '50+', label: 'Years Combined Experience', icon: '📈' },
              { value: '100%', label: 'Certified Installers', icon: '✅' },
              { value: '24/7', label: 'Support Team', icon: '🛡️' },
              { value: '15+', label: 'Technical Certifications', icon: '🎓' },
            ].map((stat, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
                <div className="text-3xl mb-4">{stat.icon}</div>
                <div className="text-3xl font-bold text-emerald-700 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurTeam;