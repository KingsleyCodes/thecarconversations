const OfficeLocations = () => {
  const offices = [
    {
      city: 'Lagos',
      type: 'Headquarters',
      address: '123 EV Street, Ikeja, Lagos, Nigeria',
      phone: '+234 812 345 6789',
      email: 'lagos@TCC NG.com',
      hours: 'Mon-Fri: 8AM-6PM | Sat: 9AM-4PM',
      services: ['Sales', 'Installation', 'Support', 'Training'],
      coordinates: { lat: 6.5244, lng: 3.3792 }
    },
    {
      city: 'Abuja',
      type: 'Regional Office',
      address: '456 Power Avenue, Garki, Abuja, Nigeria',
      phone: '+234 812 345 6790',
      email: 'abuja@TCC NG.com',
      hours: 'Mon-Fri: 8AM-6PM | Sat: 9AM-2PM',
      services: ['Sales', 'Installation', 'Consultation'],
      coordinates: { lat: 9.0765, lng: 7.3986 }
    },
    {
      city: 'Port Harcourt',
      type: 'Regional Office',
      address: '789 Energy Road, GRA, Port Harcourt, Nigeria',
      phone: '+234 812 345 6791',
      email: 'ph@TCC NG.com',
      hours: 'Mon-Fri: 8AM-5PM | Sat: 9AM-1PM',
      services: ['Sales', 'Installation', 'Maintenance'],
      coordinates: { lat: 4.8156, lng: 7.0498 }
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-emerald-600">Office Locations</span>
          </h2>
          <p className="text-lg text-gray-600">
            Visit us at any of our offices across Nigeria
          </p>
        </div>

        {/* Office Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {offices.map((office, index) => (
            <div 
              key={index} 
              className="bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
            >
              {/* Office Header */}
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{office.city}</h3>
                    <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mt-2">
                      {office.type}
                    </span>
                  </div>
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                    <span className="text-2xl">📍</span>
                  </div>
                </div>
              </div>

              {/* Office Details */}
              <div className="p-6">
                {/* Address */}
                <div className="mb-6">
                  <div className="flex items-start mb-3">
                    <svg className="w-5 h-5 text-gray-400 mt-1 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <div>
                      <div className="font-medium text-gray-900">Address</div>
                      <div className="text-gray-600">{office.address}</div>
                    </div>
                  </div>
                </div>

                {/* Contact Info */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <div>
                      <div className="font-medium text-gray-900">Phone</div>
                      <div className="text-gray-600">{office.phone}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <div>
                      <div className="font-medium text-gray-900">Email</div>
                      <div className="text-gray-600">{office.email}</div>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <svg className="w-5 h-5 text-gray-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <div>
                      <div className="font-medium text-gray-900">Business Hours</div>
                      <div className="text-gray-600">{office.hours}</div>
                    </div>
                  </div>
                </div>

                {/* Services */}
                <div className="mb-6">
                  <div className="font-medium text-gray-900 mb-3">Services Available</div>
                  <div className="flex flex-wrap gap-2">
                    {office.services.map((service, idx) => (
                      <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                        {service}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
                    Get Directions
                  </button>
                  <button className="flex-1 py-3 border border-emerald-600 text-emerald-600 rounded-lg font-semibold hover:bg-emerald-50 transition-colors">
                    Book Appointment
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Service Area Map */}
        <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-8 border border-emerald-200">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Nationwide Service Coverage</h3>
              <p className="text-gray-600 mb-6">
                We provide EV charging installation and support services across major cities in Nigeria. 
                Our mobile installation teams can reach locations beyond our office locations.
              </p>
              <ul className="space-y-4">
                {[
                  'Lagos Metropolitan Area',
                  'Abuja & Surrounding Areas',
                  'Port Harcourt & Rivers State',
                  'Ibadan & Oyo State',
                  'Kano & Northern Region',
                  'Enugu & Eastern Region'
                ].map((area, idx) => (
                  <li key={idx} className="flex items-center">
                    <svg className="w-5 h-5 text-emerald-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    {area}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <div className="text-center mb-6">
                <h4 className="font-bold text-gray-900 mb-2">Service Request Form</h4>
                <p className="text-gray-600">Not near our offices? We can still serve you!</p>
              </div>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Location"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Service Needed"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                />
                <button className="w-full py-3 bg-gradient-to-r from-emerald-600 to-green-500 text-white rounded-lg font-bold hover:shadow-lg transition-all">
                  Check Service Availability
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficeLocations;