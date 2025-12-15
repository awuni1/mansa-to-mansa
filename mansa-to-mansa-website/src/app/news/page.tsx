import type { Metadata } from 'next'
import { NewsHeroSection } from '@/components/sections/NewsHeroSection'
import { FeaturedStoriesSection } from '@/components/sections/FeaturedStoriesSection'
import { NewsGridSection } from '@/components/sections/NewsGridSection'
import { ImpactStoriesSection } from '@/components/sections/ImpactStoriesSection'
import { NewsletterSignupSection } from '@/components/sections/NewsletterSignupSection'

export const metadata: Metadata = {
  title: 'News & Stories',
  description: 'Stay updated with the latest news, success stories, and impact reports from our global community of African students and professionals.',
  openGraph: {
    title: 'News & Stories | Mansa-to-Mansa',
    description: 'Stay updated with the latest news, success stories, and impact reports from our global community of African students and professionals.',
  },
}

export default function NewsPage() {
  return (
    <div className="min-h-screen">
      <NewsHeroSection />
      <FeaturedStoriesSection />
      <NewsGridSection />
      <ImpactStoriesSection />
      <NewsletterSignupSection />
    </div>
  )
}