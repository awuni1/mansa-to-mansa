import type { Metadata } from 'next'
import { CommunityHeroSection } from '@/components/sections/CommunityHeroSection'
import { CommunityStatsSection } from '@/components/sections/CommunityStatsSection'
import { MemberSpotlightSection } from '@/components/sections/MemberSpotlightSection'
import { CommunityFeaturesSection } from '@/components/sections/CommunityFeaturesSection'
import { JoinCommunitySection } from '@/components/sections/JoinCommunitySection'

export const metadata: Metadata = {
  title: 'Community',
  description: 'Join our vibrant global community of African students, professionals, and innovators. Connect, collaborate, and grow together in our inclusive network.',
  openGraph: {
    title: 'Community | Mansa-to-Mansa',
    description: 'Join our vibrant global community of African students, professionals, and innovators. Connect, collaborate, and grow together in our inclusive network.',
  },
}

export default function CommunityPage() {
  return (
    <div className="min-h-screen">
      <CommunityHeroSection />
      <CommunityStatsSection />
      <MemberSpotlightSection />
      <CommunityFeaturesSection />
      <JoinCommunitySection />
    </div>
  )
}