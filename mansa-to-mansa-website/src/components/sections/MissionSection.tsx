'use client'

import { motion } from 'framer-motion'
import { Target, Eye, Heart, Zap } from 'lucide-react'

export function MissionSection() {
  const items = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To unite African students, students of African origin, and professionals worldwide, creating a global network of collaboration, mentorship, and opportunity.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: Eye,
      title: 'Our Vision', 
      description: 'A world where geographical boundaries do not limit the potential of African talent, and where collective success drives individual achievement.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Heart,
      title: 'Our Values',
      description: 'Connection, Collaboration, Collective Growth - these three pillars guide everything we do and every relationship we build.',
      color: 'from-red-500 to-red-600'
    },
    {
      icon: Zap,
      title: 'Our Impact',
      description: 'Empowering individuals through technology, mentorship, and community-driven projects that create lasting change in communities worldwide.',
      color: 'from-yellow-500 to-yellow-600'
    }
  ]

  return (
    <section className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card card-hover p-8"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${item.color} rounded-2xl mb-6 shadow-lg`}>
                <item.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="font-heading font-bold text-2xl text-gray-900 dark:text-white mb-4">
                {item.title}
              </h3>
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}