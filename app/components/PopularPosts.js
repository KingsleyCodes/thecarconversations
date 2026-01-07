const PopularPosts = () => {
  const popularPosts = [
    {
      id: 1,
      title: 'EV Charger Installation Costs in Nigeria (2024 Update)',
      views: '15.2K',
      category: 'Installation',
      trending: true
    },
    {
      id: 2,
      title: 'How to Get Government Rebates for EV Charger Installation',
      views: '12.8K',
      category: 'News',
      trending: true
    },
    {
      id: 3,
      title: 'Top 5 EV Chargers for Nigerian Conditions',
      views: '10.5K',
      category: 'Guides'
    },
    {
      id: 4,
      title: 'Solar vs Grid: Which is Better for EV Charging in Nigeria?',
      views: '9.7K',
      category: 'Solar'
    },
    {
      id: 5,
      title: 'Emergency EV Charging: What to Do During Power Outages',
      views: '8.9K',
      category: 'Tips'
    },
    {
      id: 6,
      title: 'Commercial EV Charging Business Plan Template',
      views: '8.3K',
      category: 'Commercial EV'
    },
    {
      id: 7,
      title: 'EV Charger Maintenance Checklist (Free Download)',
      views: '7.6K',
      category: 'Maintenance'
    },
    {
      id: 8,
      title: 'Interview: EV Infrastructure Development in Nigeria',
      views: '6.9K',
      category: 'News'
    }
  ];

  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Most <span className="text-emerald-600">Popular</span> Reads
          </h2>
          <p className="text-gray-600">Articles our readers love the most</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-8">
              {/* Table Header */}
              <div className="grid grid-cols-12 gap-4 pb-4 mb-6 border-b border-gray-200">
                <div className="col-span-1 text-center">
                  <span className="text-gray-500 font-semibold">#</span>
                </div>
                <div className="col-span-8">
                  <span className="text-gray-500 font-semibold">Article Title</span>
                </div>
                <div className="col-span-2 text-center">
                  <span className="text-gray-500 font-semibold">Category</span>
                </div>
                <div className="col-span-1 text-center">
                  <span className="text-gray-500 font-semibold">Views</span>
                </div>
              </div>

              {/* Popular Posts List */}
              <div className="space-y-4">
                {popularPosts.map((post, index) => (
                  <div 
                    key={post.id} 
                    className="grid grid-cols-12 gap-4 items-center p-4 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    {/* Rank */}
                    <div className="col-span-1 text-center">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center mx-auto ${
                        index < 3
                          ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white'
                          : 'bg-gray-100 text-gray-700'
                      }`}>
                        <span className="font-bold">{index + 1}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <div className="col-span-8">
                      <div className="flex items-center">
                        <h3 className="font-medium text-gray-900 group-hover:text-emerald-700 transition-colors">
                          {post.title}
                        </h3>
                        {post.trending && (
                          <span className="ml-3 px-2 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full">
                            Trending
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Category */}
                    <div className="col-span-2">
                      <div className="text-center">
                        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-semibold">
                          {post.category}
                        </span>
                      </div>
                    </div>

                    {/* Views */}
                    <div className="col-span-1 text-center">
                      <div className="flex items-center justify-center text-gray-700">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                        </svg>
                        {post.views}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mr-4">
                  <span className="text-2xl">🔥</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">15K+</div>
                  <div className="text-gray-600">Monthly Article Views</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mr-4">
                  <span className="text-2xl">👥</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">30+</div>
                  <div className="text-gray-600">Expert Contributors</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mr-4">
                  <span className="text-2xl">💬</span>
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">2.5K+</div>
                  <div className="text-gray-600">Monthly Comments</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularPosts;