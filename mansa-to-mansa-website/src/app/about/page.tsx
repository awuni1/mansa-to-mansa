import type { Metadata } from 'next'
import { motion } from 'framer-motion'
import { teamMembers } from '@/constants/data'
import { TeamSection } from '@/components/sections/TeamSection'
import { MissionSection } from '@/components/sections/MissionSection'
import { TimelineSection } from '@/components/sections/TimelineSection'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Mansa-to-Mansa, our mission, team, and the story behind our global movement connecting African students and professionals.',
}

export default function AboutPage() {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
        <div className="container-custom text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold text-gray-900 dark:text-white mb-6">
            About{' '}
            <span className="gradient-text">Mansa-to-Mansa</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed">
            We are a global movement connecting African students, professionals, and innovators 
            worldwide, creating opportunities that transcend borders and transform communities.
          </p>
        </div>
      </section>

      <MissionSection />
      <TimelineSection />
      <TeamSection />
    </div>
  )
}