'use client'

import { motion } from 'framer-motion'
import { Calendar, User } from 'lucide-react'

const stories = [
  {
    id: 1,
    title: "From Student to Tech Entrepreneur: Sarah's Journey",
    excerpt: "How a computer science student from Nigeria built a successful fintech startup",
    author: "Sarah Johnson",
    date: "2024-12-01",
    category: "Success Stories",
    imageUrl: "/cardimage7.jpg",
    readTime: "5 min read"
  },
  {
    id: 2,
    title: "Building Bridges: The Impact of Global Mentorship",
    excerpt: "Stories from our mentorship program and how it's changing lives across continents",
    author: "Editorial Team",
    date: "2024-11-28",
    category: "Impact",
    imageUrl: "/collaboration.png",
    readTime: "8 min read"
  }
]

export function FeaturedStoriesSection() {
  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Featured Stories
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Inspiring stories from our community members
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {stories.map((story) => (
            <motion.article
              key={story.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden"
            >
              <div className="aspect-video bg-gray-100 dark:bg-gray-700">
                <img
                  src={story.imageUrl}
                  alt={story.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-4">
                  <span className="bg-emerald-100 dark:bg-emerald-900 text-emerald-800 dark:text-emerald-200 px-2 py-1 rounded-full">
                    {story.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {new Date(story.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {story.author}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {story.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  {story.excerpt}
                </p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {story.readTime}
                  </span>
                  <button className="text-emerald-600 dark:text-emerald-400 hover:underline font-medium">
                    Read More
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}