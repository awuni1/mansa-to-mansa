'use client'

import { motion } from 'framer-motion'
import { Target, Users, Lightbulb, Globe, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export function AboutSection() {
  const values = [
    {
      icon: Target,
      title: 'Connection',
      description: 'Building bridges across continents to unite the global African diaspora.',
      color: 'text-primary-500'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working together on meaningful projects that create lasting impact.',
      color: 'text-secondary-500'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Fostering creative solutions to challenges facing our communities.',
      color: 'text-accent-500'
    },
    {
      icon: Globe,
      title: 'Growth',
      description: 'Empowering individuals and communities to reach their full potential.',
      color: 'text-purple-500'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <section className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center space-x-2 bg-primary-50 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Target className="w-4 h-4" />
              <span>About Mansa-to-Mansa</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Empowering the{' '}
              <span className="gradient-text">
                African Diaspora
              </span>{' '}
              Through Unity
            </h2>

            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
              Mansa-to-Mansa is more than a network – it's a movement. We unite African students, 
              professionals, and innovators worldwide, creating opportunities that transcend borders 
              and transform communities.
            </p>

            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-2 h-2 bg-primary-500 rounded-full mt-3"></div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Global Community</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Over 500 members across 15+ countries working together toward common goals.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-2 h-2 bg-secondary-500 rounded-full mt-3"></div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Impactful Projects</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    From AI research to community development, our projects address real-world challenges.
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-2 h-2 bg-accent-500 rounded-full mt-3"></div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Mentorship Excellence</h3>
                  <p className="text-gray-600 dark:text-gray-300">
                    Connecting experienced professionals with emerging talent for mutual growth.
                  </p>
                </div>
              </div>
            </div>

            <Button size="lg" asChild>
              <Link href="/about">
                <span>Learn More About Us</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </motion.div>

          {/* Values Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {values.map((value, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="card card-hover p-6 group cursor-default"
                whileHover={{ 
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-4 ${value.color} bg-gradient-to-br from-white to-gray-50 dark:from-gray-800 dark:to-gray-700 shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                  <value.icon className="w-6 h-6" />
                </div>
                
                <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-2 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                  {value.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 lg:p-12"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                500+
              </div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">
                Active Members
              </div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-secondary-600 dark:text-secondary-400 mb-2">
                15+
              </div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">
                Countries Represented
              </div>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-accent-600 dark:text-accent-400 mb-2">
                50+
              </div>
              <div className="text-gray-600 dark:text-gray-300 font-medium">
                Projects Launched
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}