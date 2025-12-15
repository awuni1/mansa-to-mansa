'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { 
  Users, 
  BookOpen, 
  Calendar, 
  Cpu, 
  ArrowRight, 
  Star 
} from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function ProgramsSection() {
  const programs = [
    {
      icon: Users,
      title: 'Mentorship Hub',
      description: 'Connect with experienced professionals and emerging talent for mutual growth and development.',
      features: ['1-on-1 Mentoring', 'Group Sessions', 'Skill Development'],
      link: '/mentorship',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: BookOpen,
      title: 'Learning Resources',
      description: 'Access curated educational content, research materials, and professional development tools.',
      features: ['Digital Library', 'Research Papers', 'Skill Courses'],
      link: '/platform',
      color: 'from-green-500 to-green-600'
    },
    {
      icon: Calendar,
      title: 'Events & Workshops',
      description: 'Join networking events, technical workshops, and community gatherings worldwide.',
      features: ['Virtual Events', 'Local Meetups', 'Workshops'],
      link: '/events',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: Cpu,
      title: 'Tech Projects',
      description: 'Collaborate on innovative technology projects that address real-world challenges.',
      features: ['AI Research', 'Web Development', 'Data Analytics'],
      link: '/projects',
      color: 'from-orange-500 to-orange-600'
    },
  ]

  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-primary-50 dark:bg-primary-950/50 text-primary-600 dark:text-primary-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            <Star className="w-4 h-4" />
            <span>Our Programs</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-6">
            Empowering Through{' '}
            <span className="gradient-text">Diverse Programs</span>
          </h2>

          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover opportunities to learn, grow, and contribute through our comprehensive 
            programs designed for the global African community.
          </p>
        </motion.div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card card-hover p-8 group"
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${program.color} rounded-2xl mb-6 shadow-lg group-hover:shadow-xl transition-all duration-300`}>
                <program.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="font-heading font-bold text-xl text-gray-900 dark:text-white mb-4 group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
                {program.title}
              </h3>

              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                {program.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-8">
                {program.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                    <div className="w-2 h-2 bg-primary-500 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button variant="outline" className="group-hover:bg-primary-50 dark:group-hover:bg-primary-950/20" asChild>
                <Link href={program.link}>
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Button size="lg" asChild>
            <Link href="/programs">
              <span>Explore All Programs</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}