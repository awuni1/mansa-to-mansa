'use client'

import { motion } from 'framer-motion'
import { BookOpen, FileText, Video, Users, Award, Globe } from 'lucide-react'

const categories = [
  {
    icon: BookOpen,
    title: "Academic Papers",
    count: "2,500+",
    description: "Research papers and academic publications"
  },
  {
    icon: FileText,
    title: "Case Studies",
    count: "800+",
    description: "Real-world examples and analysis"
  },
  {
    icon: Video,
    title: "Video Content",
    count: "1,200+",
    description: "Educational videos and recorded sessions"
  },
  {
    icon: Users,
    title: "Community Content",
    count: "5,000+",
    description: "User-generated resources and discussions"
  },
  {
    icon: Award,
    title: "Certification Materials",
    count: "300+",
    description: "Professional development resources"
  },
  {
    icon: Globe,
    title: "Global Perspectives",
    count: "50+",
    description: "Content from different African countries"
  }
]

export function ResourceCategoriesSection() {
  return (
    <section className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Resource Categories
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Browse our extensive collection of resources organized by category and topic 
            to find exactly what you need.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-lg flex items-center justify-center">
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                  {category.count}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {category.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {category.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}