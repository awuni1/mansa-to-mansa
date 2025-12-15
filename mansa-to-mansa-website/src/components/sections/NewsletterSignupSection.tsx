'use client'

export function NewsletterSignupSection() {
  return (
    <section className="py-20 bg-emerald-600">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">
          Stay Updated
        </h2>
        <p className="text-emerald-100 mb-8">
          Subscribe to our newsletter for the latest updates and stories.
        </p>
        <div className="flex justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-6 py-3 rounded-l-full border-0 focus:outline-none focus:ring-2 focus:ring-white"
          />
          <button className="px-8 py-3 bg-white text-emerald-600 rounded-r-full font-semibold hover:bg-gray-100">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  )
}