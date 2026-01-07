const ContactMethods = () => {
  const contactOptions = [
    {
      icon: '📞',
      title: 'Phone Support',
      description: 'Speak directly with our EV experts',
      details: [
        { label: 'Sales & Quotes', value: '+234 812 345 6789' },
        { label: 'Technical Support', value: '+234 812 345 6790' },
        { label: 'Emergency Support', value: '+234 812 345 6791 (24/7)' }
      ],
      hours: 'Mon-Fri: 8AM-6PM | Sat: 9AM-4PM | 24/7 Emergency',
      action: 'Call Now',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: '✉️',
      title: 'Email',
      description: 'Send us your queries and documents',
      details: [
        { label: 'General Inquiries', value: 'info@TCC NG.com' },
        { label: 'Sales & Quotes', value: 'sales@TCC NG.com' },
        { label: 'Support', value: 'support@TCC NG.com' },
        { label: 'Careers', value: 'careers@TCC NG.com' }
      ],
      hours: 'Response within 2 hours during business hours',
      action: 'Send Email',
      color: 'from-emerald-500 to-green-500'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      description: 'Instant messaging with our team',
      details: [
        { label: 'Website Chat', value: 'Available on all pages' },
        { label: 'WhatsApp Business', value: '+234 812 345 6792' },
        { label: 'Telegram', value: '@TCC NG_support' }
      ],
      hours: 'Mon-Fri: 8AM-8PM | Sat: 9AM-5PM',
      action: 'Start Chat',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: '📍',
      title: 'Visit Our Office',
      description: 'Schedule an in-person meeting',
      details: [
        { label: 'Lagos HQ', value: '123 EV Street, Ikeja, Lagos' },
        { label: 'Abuja Office', value: '456 Power Avenue, Garki, Abuja' },
        { label: 'Port Harcourt', value: '789 Energy Road, GRA, PH' }
      ],
      hours: 'By appointment only | Mon-Fri: 9AM-5PM',
      action: 'Book Appointment',
      color: 'from-orange-500 to-yellow-500'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Multiple Ways to <span className="text-emerald-600">Connect</span>
          </h2>
          <p className="text-lg text-gray-600">
            Choose the contact method that works best for you
          </p>
        </div>

        {/* Contact Options Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactOptions.map((option, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl border border-gray-200 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              {/* Header with Gradient */}
              <div className={`bg-gradient-to-r ${option.color} p-6`}>
                <div className="flex items-center">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl mr-4">
                    {option.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{option.title}</h3>
                    <p className="text-white/90 text-sm">{option.description}</p>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="p-6">
                <div className="space-y-4 mb-6">
                  {option.details.map((detail, idx) => (
                    <div key={idx}>
                      <div className="text-sm text-gray-500 mb-1">{detail.label}</div>
                      <div className="font-medium text-gray-900">{detail.value}</div>
                    </div>
                  ))}
                </div>

                {/* Hours */}
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="text-sm text-gray-500 mb-1">Available Hours</div>
                  <div className="text-sm text-gray-700">{option.hours}</div>
                </div>

                {/* Action Button */}
                <button className={`w-full py-3 bg-gradient-to-r ${option.color} text-white rounded-lg font-bold hover:shadow-lg transition-all`}>
                  {option.action}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Contact Bar */}
        <div className="mt-12 bg-gradient-to-r from-emerald-50 to-green-50 rounded-2xl p-6 border border-emerald-200">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600 mr-4">
                <span className="text-2xl">⚡</span>
              </div>
              <div>
                <h4 className="font-bold text-gray-900">Need Immediate Assistance?</h4>
                <p className="text-gray-600">Our emergency support line is available 24/7</p>
              </div>
            </div>
            <div className="flex items-center">
              <div className="text-right mr-4">
                <div className="text-2xl font-bold text-emerald-700">+234 812 345 6791</div>
                <div className="text-gray-600 text-sm">Emergency Support (24/7)</div>
              </div>
              <button className="bg-emerald-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-emerald-700 transition-colors">
                Emergency Call
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactMethods;