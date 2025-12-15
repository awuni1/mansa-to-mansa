'use client'

import { motion } from 'framer-motion'
import { Calendar, ArrowLeft, ArrowRight, Plus } from 'lucide-react'
import { useState } from 'react'

const events = [
  { date: '2025-02-15', title: 'Tech Career Workshop', type: 'workshop' },
  { date: '2025-02-28', title: 'AI Fundamentals', type: 'webinar' },
  { date: '2025-03-10', title: 'Global Networking', type: 'networking' },
  { date: '2025-03-22', title: 'Entrepreneurship Summit', type: 'summit' },
  { date: '2025-04-05', title: 'Digital Skills Bootcamp', type: 'workshop' },
  { date: '2025-04-18', title: 'Mentorship Meet', type: 'networking' }
]

const typeColors = {
  workshop: 'bg-blue-500',
  webinar: 'bg-green-500',
  networking: 'bg-purple-500',
  summit: 'bg-red-500'
}

export function EventCalendarSection() {
  const [currentDate, setCurrentDate] = useState(new Date())
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]
  
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()
  
  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))
  }
  
  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))
  }
  
  const hasEvent = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return events.find(event => event.date === dateStr)
  }
  
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDayOfMonth }, (_, i) => i)

  return (
    <section id="event-calendar" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Event Calendar
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Stay updated with our event schedule. Never miss an opportunity to connect and grow with our community.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden"
          >
            {/* Calendar Header */}
            <div className="flex items-center justify-between p-6 bg-gradient-to-r from-emerald-600 to-blue-600 text-white">
              <button
                onClick={prevMonth}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <h3 className="text-xl font-semibold">
                {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
              </h3>
              
              <button
                onClick={nextMonth}
                className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Calendar Grid */}
            <div className="p-6">
              {/* Day Headers */}
              <div className="grid grid-cols-7 gap-1 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                  <div key={day} className="p-3 text-center text-sm font-medium text-gray-500 dark:text-gray-400">
                    {day}
                  </div>
                ))}
              </div>

              {/* Calendar Days */}
              <div className="grid grid-cols-7 gap-1">
                {/* Empty days */}
                {emptyDays.map((_, index) => (
                  <div key={`empty-${index}`} className="h-16"></div>
                ))}
                
                {/* Days with events */}
                {days.map((day) => {
                  const event = hasEvent(day)
                  return (
                    <motion.div
                      key={day}
                      whileHover={{ scale: 1.05 }}
                      className={`h-16 p-2 rounded-lg border-2 transition-all cursor-pointer ${
                        event
                          ? 'border-emerald-200 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-900/20'
                          : 'border-transparent hover:border-gray-200 dark:hover:border-gray-600'
                      }`}
                    >
                      <div className="text-sm font-medium text-gray-900 dark:text-white mb-1">
                        {day}
                      </div>
                      {event && (
                        <div className={`w-2 h-2 rounded-full ${typeColors[event.type as keyof typeof typeColors]}`}></div>
                      )}
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Legend */}
            <div className="px-6 pb-6">
              <div className="flex flex-wrap gap-4 items-center justify-center">
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Legend:</span>
                {Object.entries(typeColors).map(([type, color]) => (
                  <div key={type} className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${color}`}></div>
                    <span className="text-sm text-gray-600 dark:text-gray-300 capitalize">{type}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Upcoming Events This Month */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 p-6"
          >
            <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              This Month's Events
            </h4>
            <div className="space-y-3">
              {events
                .filter(event => {
                  const eventDate = new Date(event.date)
                  return eventDate.getMonth() === currentDate.getMonth() && 
                         eventDate.getFullYear() === currentDate.getFullYear()
                })
                .map((event, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                    <div className={`w-3 h-3 rounded-full ${typeColors[event.type as keyof typeof typeColors]}`}></div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900 dark:text-white">{event.title}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {new Date(event.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </div>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 capitalize">
                      {event.type}
                    </span>
                  </div>
                ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}