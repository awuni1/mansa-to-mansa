'use client'

import { motion } from 'framer-motion'
import { Users, Globe, Heart } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export function CommunitySection() {
  return (
    <section className="section-padding bg-white dark:bg-gray-900">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-6">
            Join Our Growing{' '}
            <span className="gradient-text">Community</span>
          </h2>
          
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12">
            Connect with like-minded individuals from around the world who share your passion for innovation and growth.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="card p-8">
              <Users className="w-12 h-12 text-primary-500 mx-auto mb-4" />
              <h3 className="font-semibold text-xl mb-2">Network</h3>
              <p className="text-gray-600 dark:text-gray-300">Connect with professionals and students worldwide</p>
            </div>
            <div className="card p-8">
              <Globe className="w-12 h-12 text-secondary-500 mx-auto mb-4" />
              <h3 className="font-semibold text-xl mb-2">Collaborate</h3>
              <p className="text-gray-600 dark:text-gray-300">Work on meaningful projects together</p>
            </div>
            <div className="card p-8">
              <Heart className="w-12 h-12 text-accent-500 mx-auto mb-4" />
              <h3 className="font-semibold text-xl mb-2">Grow</h3>
              <p className="text-gray-600 dark:text-gray-300">Develop skills and advance your career</p>
            </div>
          </div>

          <Button size="lg" asChild>
            <Link href="/community">
              Join Our Community
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  )
}