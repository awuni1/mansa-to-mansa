import type { Metadata } from 'next'
import { EventsHeroSection } from '@/components/sections/EventsHeroSection'
import { UpcomingEventsSection } from '@/components/sections/UpcomingEventsSection'
import { PastEventsSection } from '@/components/sections/PastEventsSection'
import { EventCalendarSection } from '@/components/sections/EventCalendarSection'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Join our global community events, webinars, workshops, and networking sessions designed to connect African students and professionals worldwide.',
  openGraph: {
    title: 'Events | Mansa-to-Mansa',
    description: 'Join our global community events, webinars, workshops, and networking sessions designed to connect African students and professionals worldwide.',
  },
}

export default function EventsPage() {
  return (
    <div className="min-h-screen">
      <EventsHeroSection />
      <UpcomingEventsSection />
      <EventCalendarSection />
      <PastEventsSection />
    </div>
  )
}