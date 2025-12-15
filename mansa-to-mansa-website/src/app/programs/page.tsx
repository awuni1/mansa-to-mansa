import type { Metadata } from 'next'
import { FutureProjectsSection } from '@/components/sections/FutureProjectsSection'
import { CurrentProjectsSection } from '@/components/sections/CurrentProjectsSection'
import { ImpactSection } from '@/components/sections/ImpactSection'

export const metadata: Metadata = {
  title: 'Programs & Projects',
  description: 'Discover our current and upcoming programs and projects focused on connecting African students and professionals globally through technology, mentorship, and collaboration.',
  openGraph: {
    title: 'Programs & Projects | Mansa-to-Mansa',
    description: 'Discover our current and upcoming programs and projects focused on connecting African students and professionals globally through technology, mentorship, and collaboration.',
  },
}

export default function ProgramsPage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-gradient-to-br from-emerald-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-purple-500/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Programs &{' '}
              <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                Projects
              </span>
            </h1>
            <p className="text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-4xl mx-auto leading-relaxed">
              Innovative initiatives connecting African students and professionals globally through 
              technology, mentorship, and collaborative problem-solving.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#current-projects"
                className="inline-flex items-center px-8 py-4 bg-emerald-600 text-white font-semibold rounded-full hover:bg-emerald-700 transition-all duration-200 transform hover:scale-105"
              >
                View Current Projects
              </a>
              <a
                href="#future-projects"
                className="inline-flex items-center px-8 py-4 bg-white dark:bg-gray-800 text-emerald-600 dark:text-emerald-400 font-semibold rounded-full border-2 border-emerald-600 hover:bg-emerald-50 dark:hover:bg-gray-700 transition-all duration-200"
              >
                Explore Future Vision
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Current Projects Section */}
      <CurrentProjectsSection />

      {/* Future Projects Section */}
      <FutureProjectsSection />

      {/* Impact Section */}
      <ImpactSection />
    </div>
  )
}