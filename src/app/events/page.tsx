'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { IoMenu, IoClose, IoCalendar, IoTime, IoLocation, IoVideocam, IoChatbubbles, IoHeart, IoCall } from 'react-icons/io5';
import { useTheme } from 'next-themes';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import events from '@/constants/eventsData';

export default function EventsPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Get the first (current) event
  const currentEvent = events[0];

  return (
    <div className="relative flex flex-col min-h-screen dark:bg-[#0D1116] bg-[#F4F6FB] text-white overflow-x-hidden">
      {/* Top Header */}
      <header className="relative bg-white text-black dark:bg-[#30363D]/80 dark:text-white flex justify-between items-center p-3 lg:justify-center">
        <Link href="/signup" className="dark:text-white text-black text-xs sm:text-base ml-24 sm:ml-20 md:ml-80 lg:ml-20">
          Join our community
        </Link>
        <button
          onClick={() => setIsOpen(true)}
          className="absolute right-4 lg:hidden dark:text-white text-black text-xl sm:text-2xl"
          aria-label="Open menu"
        >
          <IoMenu />
        </button>
      </header>

      <div className='container mx-auto'>
        <main className="relative container">
          {/* Header and Navigation */}
          <div className="relative z-10">
            {/* Main nav */}
            <div className="flex flex-col lg:flex-row items-center px-2 sm:px-6 py-2 sm:py-4 md:flex-row">
              <Image
                src={mounted && theme === 'light' ? '/logo2.png' : '/logo.png'}
                width={150}
                height={75}
                className="block mb-0 lg:mb-0 w-24 sm:w-32 md:w-48 lg:w-auto lg:ml-0 object-contain"
                alt="logo"
              />

              {/* Desktop nav */}
              <nav className="hidden lg:flex flex-grow justify-center">
                <ul className="flex flex-wrap space-x-4 lg:space-x-6 xl:space-x-8 dark:text-white text-black">
                  <li><Link href="/" className="text-base hover:text-gray-300 transition-colors">HOME</Link></li>
                  <li><Link href="/about" className="hover:underline text-sm lg:text-base transition-colors">ABOUT US</Link></li>
                  <li><Link href="/team" className="hover:underline text-sm lg:text-base transition-colors">TEAM</Link></li>
                  <li><Link href="/community" className="hover:underline text-sm lg:text-base transition-colors">COMMUNITY</Link></li>
                  <li><Link href="/projects" className="hover:underline text-sm lg:text-base">PROJECTS</Link></li>
                  <li><Link href="/events" className="hover:underline text-sm lg:text-base text-[#3FB950]">EVENTS</Link></li>
                </ul>
              </nav>

              {/* Mobile Menu Overlay */}
              <div
                className={`fixed inset-0 bg-black bg-opacity-50 z-50 transition-opacity duration-300 ${
                  isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
                }`}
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
                    className="dark:text-white text-black text-2xl mb-6"
                    title="Close menu"
                    aria-label="Close menu"
                  >
                    <IoClose />
                  </button>
                  <nav>
                    <ul className="space-y-4 dark:text-white text-black">
                      <li><Link href="/" onClick={() => setIsOpen(false)} className="text-base hover:text-gray-300 transition-colors">HOME</Link></li>
                      <li><Link href="/about" onClick={() => setIsOpen(false)} className="text-base hover:text-gray-300 transition-colors">ABOUT US</Link></li>
                      <li><Link href="/team" onClick={() => setIsOpen(false)} className="text-base hover:text-gray-300 transition-colors">TEAM</Link></li>
                      <li><Link href="/community" onClick={() => setIsOpen(false)} className="text-base hover:text-gray-300 transition-colors">COMMUNITY</Link></li>
                      <li><Link href="/projects" onClick={() => setIsOpen(false)} className="text-base hover:text-gray-300 transition-colors">PROJECTS</Link></li>
                      <li><Link href="/events" onClick={() => setIsOpen(false)} className="text-base hover:text-gray-300 transition-colors text-[#3FB950]">EVENTS</Link></li>
                    </ul>
                  </nav>
                </div>
              </div>
            </div>

            {/* Page Title */}
            <div className='flex flex-col items-start mt-4 sm:mt-6 md:mt-8 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 text-black dark:text-white'>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mt-2 sm:mt-4 leading-tight max-w-4xl">
                Events
              </h1>
              <p className='text-sm sm:text-base md:text-lg mt-2 text-gray-600 dark:text-gray-400'>
                Stay connected with our community through exclusive events
              </p>
            </div>
          </div>

          {/* Main Event Card - Featured Image */}
          <section className='mt-8 sm:mt-12 md:mt-16 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16'>
            <div className="relative overflow-hidden rounded-3xl shadow-2xl max-w-3xl mx-auto">
              {/* Event Poster Image */}
              <div className="relative w-full">
                <Image
                  src="/event-intro-poster.jpg"
                  alt="Mansa-to-Mansa Intro Talk Event - Sun. 12th Oct 7:00 PM GMT"
                  width={750}
                  height={750}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          </section>

          {/* Event Details Section */}
          <section className='mt-12 sm:mt-16 md:mt-20 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16'>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12'>
              {/* About the Event */}
              <div className='space-y-6'>
                <h2 className='text-2xl sm:text-3xl font-bold text-black dark:text-white'>
                  About the Event
                </h2>
                <p className='text-base text-gray-700 dark:text-gray-300 leading-relaxed'>
                  {currentEvent.description}
                </p>

                {/* Event Info Cards */}
                <div className='space-y-4'>
                  <div className='flex items-center space-x-3 p-4 rounded-lg bg-white dark:bg-[#30363D] shadow-md'>
                    <IoCalendar className='text-2xl text-[#3FB950]' />
                    <div>
                      <p className='text-xs uppercase text-gray-500 dark:text-gray-400'>Date</p>
                      <p className='font-semibold text-black dark:text-white'>{currentEvent.date}</p>
                    </div>
                  </div>

                  <div className='flex items-center space-x-3 p-4 rounded-lg bg-white dark:bg-[#30363D] shadow-md'>
                    <IoTime className='text-2xl text-[#3FB950]' />
                    <div>
                      <p className='text-xs uppercase text-gray-500 dark:text-gray-400'>Time</p>
                      <p className='font-semibold text-black dark:text-white'>{currentEvent.time}</p>
                    </div>
                  </div>

                  <div className='flex items-center space-x-3 p-4 rounded-lg bg-white dark:bg-[#30363D] shadow-md'>
                    <IoLocation className='text-2xl text-[#3FB950]' />
                    <div>
                      <p className='text-xs uppercase text-gray-500 dark:text-gray-400'>Venue</p>
                      <p className='font-semibold text-black dark:text-white'>{currentEvent.venue}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* What to Expect */}
              <div className='space-y-6'>
                <h2 className='text-2xl sm:text-3xl font-bold text-black dark:text-white'>
                  What to Expect
                </h2>
                <ul className='space-y-4'>
                  {currentEvent.agenda.map((item, index) => (
                    <li key={index} className='flex items-start space-x-3'>
                      <div className='flex-shrink-0 w-8 h-8 rounded-full bg-[#3FB950] flex items-center justify-center text-white font-bold'>
                        {index + 1}
                      </div>
                      <p className='text-base text-gray-700 dark:text-gray-300 mt-1'>{item}</p>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <div className='pt-6'>
                  <Link
                    href={currentEvent.registrationUrl}
                    className='inline-block px-8 py-4 bg-[#3FB950] hover:bg-[#2EA043] text-white font-semibold rounded-lg transition-colors shadow-lg'
                  >
                    Register Now
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Future Events Section */}
          <section className='mt-12 sm:mt-16 md:mt-20 px-3 sm:px-6 md:px-8 lg:px-12 xl:px-16 mb-12'>
            <h2 className='text-2xl sm:text-3xl font-bold text-black dark:text-white mb-6'>
              More Events Coming Soon
            </h2>
            <div className='p-8 rounded-lg bg-gradient-to-r from-[#3FB950]/20 to-[#F778BA]/20 border border-[#3FB950]/30 dark:border-[#3FB950]/50'>
              <p className='text-lg text-center text-gray-700 dark:text-gray-300'>
                Stay tuned for more exciting events and opportunities to connect with the Mansa-to-Mansa community!
              </p>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="mt-16 px-4 py-6 sm:px-8 sm:py-8 text-xs sm:text-sm text-gray-500 dark:text-gray-300 bg-white dark:bg-gray-900">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-center md:text-left">
              &copy; 2025 Mansa-to-Mansa. All rights reserved.
            </p>
            <div className="flex gap-4 sm:gap-6">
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
    </div>
  );
}
