"use client"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { IoMenu, IoClose } from 'react-icons/io5';
import { useTheme } from 'next-themes'
import ScrollToTopButton from '@/components/ScrollToTopButton'

export default function Page() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme } = useTheme();

  return (
    <div className="flex flex-col min-h-screen dark:bg-[#0D1116] bg-[#F4F6FB]  overflow-x-hidden text-black dark:text-white">
      {/* Header and Navigation */}
      <div className="relative z-10">
        <header className="bg-white text-black dark:bg-[#30363D]/80 dark:text-white flex justify-between items-center p-3 lg:justify-center">
          <Link href="/signup" className="ml-16 md:ml-75">Join our community</Link>
          {/* Mobile menu icon */}
          <button
            onClick={() => setIsOpen(true)}
            className="lg:hidden dark:text-white text-black text-2xl"
          >
            <IoMenu />
          </button>
        </header>

        {/* Main nav */}
        <div className="flex flex-col lg:flex-row items-center px-4 sm:px-6 py-4 md:flex-row">
          <Image
            src={theme === 'light' ? '/logo2.png' : '/logo.png'}
            width={200}
            height={100}
            className="block mb-0 ml-[-200] lg:mb-0 w-24 sm:w-32 md:w-48 lg:w-auto lg:ml-0 md:ml-0"
            alt="logo"
          />

          {/* Desktop nav */}
          <nav className="hidden lg:flex flex-grow justify-center">
            <ul className="flex flex-wrap space-x-4 lg:space-x-6 dark:text-white text-black">
              <li><Link href="/" className="hover:underline text-sm lg:text-base">HOME</Link></li>
              <li><Link href="/about" className="hover:underline text-sm lg:text-base">ABOUT US</Link></li>
              <li><Link href="/team" className="hover:underline text-sm lg:text-base">TEAM</Link></li>
              <li><Link href="/community" className="hover:underline text-sm lg:text-base">COMMUNITY</Link></li>
            </ul>
          </nav>
          
          {/* Mobile Menu */}
          <div
            className={`fixed inset-0 bg-opacity-50 z-40 transition-opacity duration-300 dark:bg-[#161B22] bg-[#F4F6FB] ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setIsOpen(false)}
          >
            <div
              className={`fixed top-0 left-0 w-full h-full p-6 transform transition-transform duration-300 dark:bg-[#161B22] bg-[#F4F6FB] ${
                isOpen ? 'translate-x-0' : '-translate-x-full'
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsOpen(false)}
                className="text-2xl mb-6 dark:text-white text-black"
              >
                <IoClose />
              </button>
              <nav>
                <ul className="space-y-4 dark:text-white text-black">
                  <li><Link href="/" onClick={() => setIsOpen(false)}>HOME</Link></li>
                  <li><Link href="/about" onClick={() => setIsOpen(false)}>ABOUT US</Link></li>
                  <li><Link href="/team" onClick={() => setIsOpen(false)}>TEAM</Link></li>
                  <li><Link href="/community" onClick={() => setIsOpen(false)}>COMMUNITY</Link></li>
                </ul>
              </nav>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content - This will grow to fill available space */}
      <main className="flex-grow">
        {/* Hero Section with Decorative Elements - Fully Responsive */}
        <section className="relative min-h-[60vh] sm:min-h-[70vh] lg:min-h-screen flex items-center justify-center px-4 py-8 sm:py-12 lg:py-16">
          {/* Decorative Images - Responsive positioning */}
          <div className="absolute inset-0 overflow-hidden">
            {/* Central logo circle - Responsive sizing and positioning */}
            <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 lg:w-34 lg:h-34 rounded-full bg-white overflow-hidden flex items-center justify-center absolute left-1/2 top-1/3 sm:top-1/4 transform -translate-x-1/2 -translate-y-1/2 z-1 lg:left-100 lg:top-70 top-45 md:top-55 md:left-100">
              <Image
                src="/logo2.png"
                width={80}
                height={40}
                className="w-18 h-14 sm:w-10 sm:h-5 md:w-22 md:h-26 lg:w-26 lg:h-24 object-contain"
                alt="logo"
              />
            </div>

            {/* Decorative frames - Responsive positioning and sizing */}
            <div className="absolute left-23 mt-2 top-1/3 sm:top-1/4 transform -translate-x-1/2 -translate-y-1/2 translate-x-16 sm:translate-x-20 md:translate-x-24 lg:translate-x-4 lg:left-100 md:left-80 ">
              <Image
                src="/Frame 72.png"
                width={150}
                height={75}
                className="w-26 h-28 sm:w-20 sm:h-10 md:w-44 md:h-102 lg:w-4 lg:h-140 xl:w-40 xl:h-120 object-contain"
                alt="decorative frame"
              />
            </div>

            <div className="absolute left-30 top-1/3 mt-6 sm:top-1/4 transform -translate-x-1/2 -translate-y-1/2 -translate-x-16 sm:-translate-x-20 md:-translate-x-24 lg:-translate-x-32 lg:left-92 lg:mt-16 md:mt-16 md:left-82">
              <Image
                src="/Frame 75.png"
                width={150}
                height={75}
                className="w-26 h-28 sm:w-20 sm:h-10 md:w-44 md:h-102 lg:w-52 lg:h-56 xl:w-40 xl:h-60 object-contain"
                alt="decorative frame"
              />
            </div>

            <div className="absolute left-26 top-1/3 sm:top-1/4 transform -translate-x-1/2 -translate-y-1/2 translate-x-16 sm:translate-x-20 md:translate-x-24 lg:translate-x-32 translate-y-12 sm:translate-y-16 md:translate-y-20 lg:translate-y-24 lg:left-70 lg:mt-4 md:left-80 md:mt-[-90]">
              <Image
                src="/Frame 74.png"
                width={150}
                height={75}
                className="w-26 h-28 sm:w-20 sm:h-10 md:w-44 md:h-102 lg:w-52 lg:h-28 xl:w-40 xl:h-40 object-contain"
                alt="decorative frame"
              />
            </div>

            <div className="absolute left-30 top-1/3 sm:top-1/4 transform -translate-x-1/2 -translate-y-1/2 -translate-x-16 sm:-translate-x-20 md:-translate-x-24 lg:-translate-x-32 translate-y-12 sm:translate-y-16 md:translate-y-20 lg:translate-y-24 lg:left-90 lg:mt-4 md:left-82 md:mt-[-90]">
              <Image
                src="/Frame 73.png"
                width={150}
                height={75}
                className="w-26 h-28 sm:w-20 sm:h-10 md:w-44 md:h-102 lg:w-52 lg:h-34 xl:w-40 xl:h-40 object-contain"
                alt="decorative frame"
              />
            </div>
          </div>

          {/* Spinning shape - Fully responsive positioning */}
          <div className="absolute top-4/5 right-2 sm:right-4 md:right-8 lg:right-25 xl:right-32 lg:top-110 md:top-100">
            <Image
              src="/shape4.png"
              alt=""
              width={400}
              height={400}
              className="animate-spin-slow w-54 h-64 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-86 lg:h-106 xl:w-72 xl:h-72 2xl:w-80 2xl:h-80 object-contain"
            />
          </div>
        </section>

        {/* About Us Section - Fully Responsive */}
        <section className="relative lg:mt-0">
          <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-24 max-w-6xl">
            <div className="text-center">
              <h1 className="text-[#3FB950] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-6 sm:mb-8 lg:mb-12 font-bold">
                About Us
              </h1>
              <div className="text-xs sm:text-sm md:text-base lg:text-lg xl:text-xl leading-relaxed space-y-4 sm:space-y-6 text-gray-300 max-w-4xl mx-auto">
                <p className="px-2 sm:px-4 dark:text-white text-black">
                  Mansa-to-Mansa is more than just a community, it's a movement built on the principles of connection,
                  collaboration, and collective growth. Rooted in the spirit of peer-to-peer empowerment, we provide a
                  vibrant and inclusive space where students, professionals and academics from all backgrounds can come
                  together to learn, lead, and lift one another.
                </p>

                <p className="px-2 sm:px-4 dark:text-white text-black">
                  Whether you're looking for mentorship, eager to share your knowledge, or ready to collaborate on
                  meaningful projects, Mansa-to-Mansa is your home for growth. We believe in the power of community to
                  unlock potential, and that no one should have to walk their journey alone. Here, relationships are
                  forged not just for academic or professional development, but for lifelong impact.
                </p>

                <p className="px-2 sm:px-4 dark:text-white text-black">
                  Our name reflects our mission: 'Mansa'—a title that historically symbolizes leadership, wisdom, and
                  prosperity—represents each member of our network. From one Mansa to another, we grow stronger together.
                  As we continue to expand, we envision a world where members can find a Mansa in every city, campus, or
                  corner of the globe, a global network of support, inspiration, and opportunity.
                </p>

                <p className="text-[#3FB950] font-semibold text-sm sm:text-base md:text-lg lg:text-xl px-2 sm:px-4">
                  Together, we learn. Together, we lead. And together, we lift, Mansa to Mansa.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Community Section - Fully Responsive */}
        <section className="relative py-12 sm:py-16 lg:py-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center">
              <h1 className="text-[#3FB950] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-8 sm:mb-12 lg:mb-16 font-bold">
                Community
              </h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                <div className="rounded-2xl shadow-lg shadow-gray-900/50 dark:shadow-gray-950/80 p-4 md:p-6 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-[#2EA043]/30 dark:hover:shadow-[#2EA043]/40 hover:-translate-y-2 w-full">
                  <h3 className="text-[#3FB950] text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4 font-semibold">Mentorship</h3>
                  <p className="dark:text-gray-300 text-black text-sm sm:text-base lg:text-lg">
                    One-on-one and peer-led support to guide your journey.
                  </p>
                </div>
                <div className="rounded-2xl shadow-lg shadow-gray-900/50 dark:shadow-gray-950/80 p-4 md:p-6 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-[#2EA043]/30 dark:hover:shadow-[#2EA043]/40 hover:-translate-y-2 w-full">
                  <h3 className="text-[#3FB950] text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4 font-semibold">Community</h3>
                  <p className="dark:text-gray-300 text-black text-sm sm:text-base lg:text-lg">
                    Join interest-based circles that match your passion.
                  </p>
                </div>
                <div className="rounded-2xl shadow-lg shadow-gray-900/50 dark:shadow-gray-950/80 p-4 md:p-6 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-[#2EA043]/30 dark:hover:shadow-[#2EA043]/40 hover:-translate-y-2 w-full">
                  <h3 className="text-[#3FB950] text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4 font-semibold">
                    Knowledge Sharing
                  </h3>
                  <p className="dark:text-gray-300 text-black text-sm sm:text-base lg:text-lg">
                    Events, articles, and discussions curated by Mansas.
                  </p>
                </div>
                <div className="rounded-2xl shadow-lg shadow-gray-900/50 dark:shadow-gray-950/80 p-4 md:p-6 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-[#2EA043]/30 dark:hover:shadow-[#2EA043]/40 hover:-translate-y-2 w-full">
                  <h3 className="text-[#3FB950] text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4 font-semibold">
                    Collaboration
                  </h3>
                  <p className="dark:text-gray-300 text-black text-sm sm:text-base lg:text-lg">
                    Work on real-world projects with fellow learners.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section - Fully Responsive */}
        <section className="relative py-12 sm:py-16 lg:py-24">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="text-center">
              <h1 className="text-[#3FB950] text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl mb-8 sm:mb-12 lg:mb-16 font-bold">
                Our Core Values
              </h1>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
                <div className="rounded-2xl shadow-lg shadow-gray-900/50 dark:shadow-gray-950/80 p-4 md:p-6 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-[#2EA043]/30 dark:hover:shadow-[#2EA043]/40 hover:-translate-y-2 w-full">
                  <h3 className="text-[#3FB950] text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4 font-semibold">Excellence</h3>
                  <p className="dark:text-gray-300 text-black text-sm sm:text-base lg:text-lg">
                    We strive for excellence in everything we do, continuously improving and setting high standards.
                  </p>
                </div>
                <div className="rounded-2xl shadow-lg shadow-gray-900/50 dark:shadow-gray-950/80 p-4 md:p-6 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-[#2EA043]/30 dark:hover:shadow-[#2EA043]/40 hover:-translate-y-2 w-full">
                  <h3 className="text-[#3FB950] text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4 font-semibold">
                    Inclusivity
                  </h3>
                  <p className="dark:text-gray-300 text-black text-sm sm:text-base lg:text-lg">
                    We welcome and celebrate diversity, ensuring everyone feels valued and heard.
                  </p>
                </div>
                <div className="rounded-2xl shadow-lg shadow-gray-900/50 dark:shadow-gray-950/80 p-4 md:p-6 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-[#2EA043]/30 dark:hover:shadow-[#2EA043]/40 hover:-translate-y-2 w-full">
                  <h3 className="text-[#3FB950] text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4 font-semibold">Growth</h3>
                  <p className="dark:text-gray-300 text-black text-sm sm:text-base lg:text-lg">
                    We believe in continuous learning and personal development for all our members.
                  </p>
                </div>
                <div className="rounded-2xl shadow-lg shadow-gray-900/50 dark:shadow-gray-950/80 p-4 md:p-6 transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl hover:shadow-[#2EA043]/30 dark:hover:shadow-[#2EA043]/40 hover:-translate-y-2 w-full">
                  <h3 className="text-[#3FB950] text-lg sm:text-xl lg:text-2xl mb-3 sm:mb-4 font-semibold">Impact</h3>
                  <p className="dark:text-gray-300 text-black text-sm sm:text-base lg:text-lg">
                    We focus on creating meaningful, lasting impact in our communities and beyond.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer - This will stay at the bottom */}
      <footer className="mt-auto dark:bg-gray-900 bg-white p-4 sm:p-8 text-xs sm:text-sm text-gray-400">
        <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          <div className="text-center sm:text-left dark:text-gray-300 text-black">
            <p>&copy; 2025 Mansa-to-Mansa. All rights reserved.</p>
          </div>
          <div className="flex gap-4 sm:gap-6 dark:text-gray-300 text-black">
            <a href="https://www.instagram.com/mansa_to_mansa?igsh=MTh6eDFpazY2Njl1Yg%3D%3D&utm_source=qr" className="hover:text-[#3FB950] transition-colors">
              Instagram
            </a>
            <a href="https://x.com/Mansa_to_Mansa" className="hover:text-[#3FB950] transition-colors">
              X
            </a>
            <a href="https://www.linkedin.com/company/mansa-to-mansa/" className="hover:text-[#3FB950] transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </footer>

      <ScrollToTopButton />
    </div>
  )
}