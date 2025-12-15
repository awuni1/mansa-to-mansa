'use client'

import { motion } from 'framer-motion'
import { ArrowRight, Users, Globe, Award } from 'lucide-react'

const features = [
  {
    icon: Users,
    title: "Connect Globally",
    description: "Network with professionals across 50+ countries"
  },
  {
    icon: Globe,
    title: "Access Opportunities",
    description: "Discover jobs, internships, and collaborations"
  },
  {
    icon: Award,
    title: "Grow Your Skills",
    description: "Learn through mentorship and expert-led workshops"
  }
]

export function JoinCommunitySection() {
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-r from-emerald-600 to-blue-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-emerald-100 mb-12 max-w-3xl mx-auto">
            Take the first step towards connecting with thousands of African students 
            and professionals worldwide. Your journey starts here.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 backdrop-blur-sm rounded-full mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-emerald-100">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <a
              href="/signup"
              className="inline-flex items-center px-8 py-4 bg-white text-emerald-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-200 transform hover:scale-105"
            >
              Join Now - It's Free
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
            <a
              href="/about"
              className="inline-flex items-center px-8 py-4 bg-transparent text-white font-semibold rounded-full border-2 border-white hover:bg-white hover:text-emerald-600 transition-all duration-200"
            >
              Learn More
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}