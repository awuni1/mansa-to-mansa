'use client'

import { motion } from 'framer-motion'
import { Map, Clock, Globe, BookOpen } from 'lucide-react'

export function DigitalHistoryMapSection() {
  return (
    <section id="digital-map" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full mb-6">
            <Map className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Digital History Map of Africa
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore Africa's rich history through an interactive timeline-based map showcasing 
            ancient kingdoms, migrations, colonialism, and independence movements.
          </p>
        </motion.div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-8 mb-16">
          <div className="aspect-video bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center mb-8">
            <div className="text-center">
              <Map className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Interactive Map Coming Soon
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                We're developing an immersive historical experience
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <Clock className="w-8 h-8 text-emerald-600 mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Timeline View</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Navigate through different historical periods
              </p>
            </div>
            <div className="text-center">
              <Globe className="w-8 h-8 text-blue-600 mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Interactive Regions</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Explore different regions and civilizations
              </p>
            </div>
            <div className="text-center">
              <BookOpen className="w-8 h-8 text-purple-600 mx-auto mb-4" />
              <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Rich Content</h4>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Detailed articles and multimedia resources
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}