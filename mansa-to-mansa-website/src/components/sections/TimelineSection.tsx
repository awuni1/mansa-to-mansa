'use client'

import { motion } from 'framer-motion'
import { Calendar, Users, Globe, Rocket } from 'lucide-react'

export function TimelineSection() {
  const timeline = [
    {
      icon: Calendar,
      year: '2022',
      title: 'Foundation',
      description: 'Mansa-to-Mansa was founded with a vision to connect African talent globally.',
      color: 'bg-blue-500'
    },
    {
      icon: Users,
      year: '2023',
      title: 'Community Growth',
      description: 'Reached 100+ members across 10 countries, launching our first mentorship program.',
      color: 'bg-green-500'
    },
    {
      icon: Globe,
      year: '2024',
      title: 'Global Expansion',
      description: 'Expanded to 15+ countries with 500+ active members and 50+ completed projects.',
      color: 'bg-purple-500'
    },
    {
      icon: Rocket,
      year: '2025',
      title: 'Future Vision',
      description: 'Launching innovative programs and scaling our impact across the African diaspora.',
      color: 'bg-orange-500'
    }
  ]

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-6">
            Our <span className="gradient-text">Journey</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            From a simple idea to a global movement - here's how we've grown and where we're headed.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`flex items-center mb-12 ${
                index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
              }`}
            >
              {/* Content */}
              <div className={`flex-1 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                <div className="card p-6">
                  <div className="flex items-center mb-4">
                    <div className={`w-12 h-12 ${item.color} rounded-full flex items-center justify-center mr-4`}>
                      <item.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        {item.year}
                      </div>
                      <div className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                        {item.title}
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Timeline line */}
              <div className="flex-shrink-0 w-4 h-4 bg-primary-500 rounded-full border-4 border-white dark:border-gray-800 shadow-lg z-10"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}