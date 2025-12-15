'use client'

import { motion } from 'framer-motion'
import { Users, Globe, Award, BookOpen } from 'lucide-react'

const benefits = [
  {
    icon: Users,
    title: "Global Network",
    description: "Connect with students and professionals across 50+ countries"
  },
  {
    icon: Globe,
    title: "Career Opportunities",
    description: "Access exclusive job postings and internship opportunities"
  },
  {
    icon: Award,
    title: "Skill Development",
    description: "Learn from industry experts through workshops and mentorship"
  },
  {
    icon: BookOpen,
    title: "Knowledge Sharing",
    description: "Contribute to and access our vast repository of resources"
  }
]

export function CommunityBenefitsSection() {
  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
            Why Join Our Community?
          </h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-100 dark:bg-emerald-900 rounded-full mb-6">
                <benefit.icon className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}