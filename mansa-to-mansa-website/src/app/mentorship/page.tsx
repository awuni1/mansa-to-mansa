import type { Metadata } from 'next'
import { MentorshipHeroSection } from '@/components/sections/MentorshipHeroSection'
import { MentorshipProgramSection } from '@/components/sections/MentorshipProgramSection'
import { MentorDashboardSection } from '@/components/sections/MentorDashboardSection'
import { SuccessStoriesSection } from '@/components/sections/SuccessStoriesSection'
import { ResourceToolkitSection } from '@/components/sections/ResourceToolkitSection'

export const metadata: Metadata = {
  title: 'Mentorship Hub',
  description: 'Connect with experienced mentors and mentees in our global community. Find career guidance, skill development opportunities, and meaningful professional relationships.',
  openGraph: {
    title: 'Mentorship Hub | Mansa-to-Mansa',
    description: 'Connect with experienced mentors and mentees in our global community. Find career guidance, skill development opportunities, and meaningful professional relationships.',
  },
}

export default function MentorshipPage() {
  return (
    <div className="min-h-screen">
      <MentorshipHeroSection />
      <MentorshipProgramSection />
      <MentorDashboardSection />
      <SuccessStoriesSection />
      <ResourceToolkitSection />
    </div>
  )
}