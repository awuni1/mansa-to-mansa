'use client'

import { motion } from 'framer-motion'
import { Users, Target, Award, ArrowRight } from 'lucide-react'

const programs = [
  {
    icon: Users,
    title: "1-on-1 Mentorship",
    description: "Personal guidance from industry experts",
    features: ["Monthly video calls", "Career planning", "Skill development", "Industry insights"]
  },
  {
    icon: Target,
    title: "Group Mentoring",
    description: "Learn in small cohorts with peers",
    features: ["Weekly group sessions", "Peer learning", "Collective problem-solving", "Network building"]
  },
  {
    icon: Award,
    title: "Reverse Mentoring",
    description: "Share your expertise with others",
    features: ["Become a mentor", "Teaching opportunities", "Leadership development", "Impact measurement"]
  }
]

export function MentorshipProgramSection() {
  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Mentorship Programs
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Choose from our diverse mentorship programs designed to accelerate your personal 
            and professional growth.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-8 hover:shadow-xl transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full mb-6">
                <program.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                {program.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {program.description}
              </p>
              
              <ul className="space-y-3 mb-8">
                {program.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button className="w-full inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-semibold rounded-lg hover:from-emerald-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105">
                Learn More
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 border border-emerald-100 dark:border-gray-600 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Ready to Start Your Mentorship Journey?
          </h3>
          <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
            Whether you're looking for a mentor or want to become one, our program 
            connects you with the right people to accelerate your growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/signup"
              className="inline-flex items-center px-8 py-4 bg-emerald-600 text-white font-semibold rounded-full hover:bg-emerald-700 transition-all duration-200 transform hover:scale-105"
            >
              Find a Mentor
            </a>
            <a
              href="/signup"
              className="inline-flex items-center px-8 py-4 bg-white dark:bg-gray-800 text-emerald-600 dark:text-emerald-400 font-semibold rounded-full border-2 border-emerald-600 hover:bg-emerald-50 dark:hover:bg-gray-700 transition-all duration-200"
            >
              Become a Mentor
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}