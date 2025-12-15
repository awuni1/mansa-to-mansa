import type { Metadata } from 'next'
import { ContactHeroSection } from '@/components/sections/ContactHeroSection'
import { ContactFormSection } from '@/components/sections/ContactFormSection'
import { ContactInfoSection } from '@/components/sections/ContactInfoSection'
import { FAQSection } from '@/components/sections/FAQSection'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Get in touch with the Mansa-to-Mansa team. We are here to answer your questions, support your journey, and help you connect with our global community.',
  openGraph: {
    title: 'Contact Us | Mansa-to-Mansa',
    description: 'Get in touch with the Mansa-to-Mansa team. We are here to answer your questions, support your journey, and help you connect with our global community.',
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen">
      <ContactHeroSection />
      <ContactFormSection />
      <ContactInfoSection />
      <FAQSection />
    </div>
  )
}