'use client'

export function CommunityStatsSection() {
  const stats = [
    { value: '10,000+', label: 'Community Members' },
    { value: '50+', label: 'Countries' },
    { value: '500+', label: 'Universities' },
    { value: '1,000+', label: 'Mentorship Connections' }
  ]

  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <div key={index}>
              <div className="text-3xl font-bold text-emerald-600 mb-2">{stat.value}</div>
              <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}