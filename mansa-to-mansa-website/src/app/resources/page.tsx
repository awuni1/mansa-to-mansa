import type { Metadata } from 'next'
import { ResourcesHeroSection } from '@/components/sections/ResourcesHeroSection'
import { DigitalArchivesSection } from '@/components/sections/DigitalArchivesSection'
import { DigitalHistoryMapSection } from '@/components/sections/DigitalHistoryMapSection'
import { CollaborationToolsSection } from '@/components/sections/CollaborationToolsSection'
import { ResourceCategoriesSection } from '@/components/sections/ResourceCategoriesSection'

export const metadata: Metadata = {
  title: 'Platform & Resources',
  description: 'Access The Mansa Archives, Digital History Map of Africa, collaboration tools, and comprehensive resources for learning, research, and professional development.',
  openGraph: {
    title: 'Platform & Resources | Mansa-to-Mansa',
    description: 'Access The Mansa Archives, Digital History Map of Africa, collaboration tools, and comprehensive resources for learning, research, and professional development.',
  },
}

export default function ResourcesPage() {
  return (
    <div className="min-h-screen">
      <ResourcesHeroSection />
      <DigitalArchivesSection />
      <DigitalHistoryMapSection />
      <ResourceCategoriesSection />
      <CollaborationToolsSection />
    </div>
  )
}