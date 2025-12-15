import type { Metadata } from 'next'
import { SignupHeroSection } from '@/components/sections/SignupHeroSection'
import { SignupFormSection } from '@/components/sections/SignupFormSection'
import { CommunityBenefitsSection } from '@/components/sections/CommunityBenefitsSection'

export const metadata: Metadata = {
  title: 'Join Our Community',
  description: 'Join thousands of African students and professionals in our global community. Connect, learn, and grow with Mansa-to-Mansa.',
  openGraph: {
    title: 'Join Our Community | Mansa-to-Mansa',
    description: 'Join thousands of African students and professionals in our global community. Connect, learn, and grow with Mansa-to-Mansa.',
  },
}

export default function SignupPage() {
  return (
    <div className="min-h-screen">
      <SignupHeroSection />
      <SignupFormSection />
      <CommunityBenefitsSection />
    </div>
  )
}