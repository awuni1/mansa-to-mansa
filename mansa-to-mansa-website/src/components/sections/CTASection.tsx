'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight, Users, Mail } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function CTASection() {
  return (
    <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-600">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-bold text-white mb-6">
            Ready to Join the Movement?
          </h2>
          
          <p className="text-lg text-white/90 mb-12 leading-relaxed">
            Become part of a global community that's building the future through 
            connection, collaboration, and collective growth. Your journey starts here.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/community">
                <Users className="w-5 h-5" />
                <span>Join Community</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            
            <Button size="lg" variant="glass" asChild>
              <Link href="/contact">
                <Mail className="w-5 h-5" />
                <span>Get In Touch</span>
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}