const FeaturedPosts = () => {
  const featuredPosts = [
    {
      id: 1,
      title: 'Complete Guide to Home EV Charger Installation in Nigeria',
      excerpt: 'Everything you need to know about installing an EV charger at home, from electrical requirements to choosing the right equipment for Nigerian conditions.',
      category: 'Installation',
      readTime: '12 min read',
      author: 'Emeka Nwosu',
      date: 'Mar 15, 2024',
      image: '🏠',
      featured: true,
      views: '5.2K'
    },
    {
      id: 2,
      title: 'The Future of EV Charging: Solar Integration in Nigerian Homes',
      excerpt: 'How solar power can make EV charging more affordable and sustainable in Nigeria. Real-world case studies and installation tips.',
      category: 'Solar Charging',
      readTime: '8 min read',
      author: 'Adebayo Johnson',
      date: 'Mar 10, 2024',
      image: '☀️',
      featured: true,
      views: '3.8K'
    },
    {
      id: 3,
      title: 'Commercial EV Charging: A Business Opportunity in Nigeria',
      excerpt: 'How businesses can profit from installing EV charging stations. Revenue models, installation costs, and government incentives.',
      category: 'Commercial EV',
      readTime: '15 min read',
      author: 'Chinwe Okonkwo',
      date: 'Mar 5, 2024',
      image: '🏢',
      featured: true,
      views: '2.9K'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Featured <span className="text-emerald-600">Articles</span>
            </h2>
            <p className="text-gray-600 mt-2">Editor's picks and trending content</p>
          </div>
          <button className="px-6 py-3 bg-emerald-600 text-white rounded-lg font-semibold hover:bg-emerald-700 transition-colors">
            View All Featured
          </button>
        </div>

        {/* Featured Posts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post, index) => (
            <article 
              key={post.id} 
              className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 ${
                index === 0 ? 'lg:col-span-2 lg:row-span-2' : ''
              }`}
            >
              {/* Post Image */}
              <div className={`h-64 ${
                index === 0 ? 'lg:h-80' : 'h-48'
              } bg-gradient-to-br from-emerald-100 to-emerald-50 flex items-center justify-center p-8`}>
                <div className={`rounded-2xl bg-white/50 p-6 ${
                  index === 0 ? 'w-40 h-40' : 'w-32 h-32'
                } flex items-center justify-center`}>
                  <div className={`rounded-full bg-gradient-to-r from-emerald-400 to-green-500 flex items-center justify-center ${
                    index === 0 ? 'w-32 h-32 text-4xl' : 'w-24 h-24 text-3xl'
                  }`}>
                    {post.image}
                  </div>
                </div>
              </div>

              {/* Post Content */}
              <div className="p-8">
                {/* Category & Meta */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold">
                      {post.category}
                    </span>
                    <span className="text-gray-500 text-sm">{post.readTime}</span>
                  </div>
                  <div className="flex items-center text-gray-500 text-sm">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                    {post.views}
                  </div>
                </div>

                {/* Title */}
                <h3 className={`font-bold text-gray-900 mb-4 ${
                  index === 0 ? 'text-2xl lg:text-3xl' : 'text-xl'
                }`}>
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className={`text-gray-600 mb-6 ${
                  index === 0 ? 'text-lg' : 'text-base'
                }`}>
                  {post.excerpt}
                </p>

                {/* Author & Date */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-100">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center mr-3">
                      <span className="text-gray-700 font-bold">
                        {post.author.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{post.author}</div>
                      <div className="text-gray-500 text-sm">{post.date}</div>
                    </div>
                  </div>
                  <button className="text-emerald-600 font-semibold hover:text-emerald-700 flex items-center">
                    Read Article
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPosts;