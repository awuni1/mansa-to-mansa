'use client'

import { motion } from 'framer-motion'
import { Calendar, Clock, MapPin, Users, ExternalLink, Video } from 'lucide-react'
import { useState } from 'react'

const upcomingEvents = [
  {
    id: 1,
    title: "Tech Career Pathways Workshop",
    description: "Interactive workshop exploring various career paths in technology, featuring panel discussions with industry professionals from top African tech companies.",
    date: "2025-02-15",
    time: "2:00 PM GMT",
    duration: "2 hours",
    location: "Virtual (Zoom)",
    type: "Workshop",
    capacity: "500 participants",
    registered: 342,
    speaker: "Multiple Industry Experts",
    imageUrl: "/cardimage1.png",
    tags: ["Career", "Technology", "Networking"],
    registrationLink: "/signup",
    featured: true
  },
  {
    id: 2,
    title: "AI & Machine Learning Fundamentals",
    description: "Beginner-friendly introduction to AI and ML concepts, with practical examples relevant to African market challenges and opportunities.",
    date: "2025-02-28",
    time: "3:00 PM GMT",
    duration: "1.5 hours",
    location: "Virtual (Zoom)",
    type: "Webinar",
    capacity: "300 participants",
    registered: 187,
    speaker: "Dr. Mikidad Mohammed",
    imageUrl: "/ai.jpeg",
    tags: ["AI", "Machine Learning", "Education"],
    registrationLink: "/signup",
    featured: false
  },
  {
    id: 3,
    title: "Global Networking Mixer",
    description: "Virtual networking event connecting students and professionals across different time zones, with breakout rooms organized by industry and interests.",
    date: "2025-03-10",
    time: "6:00 PM GMT",
    duration: "2 hours",
    location: "Virtual (Zoom)",
    type: "Networking",
    capacity: "200 participants",
    registered: 156,
    speaker: "Community Moderators",
    imageUrl: "/collaboration.png",
    tags: ["Networking", "Community", "Global"],
    registrationLink: "/signup",
    featured: false
  },
  {
    id: 4,
    title: "Entrepreneurship in Africa Summit",
    description: "Two-day summit featuring successful African entrepreneurs sharing their journeys, challenges, and insights for building scalable businesses.",
    date: "2025-03-22",
    time: "9:00 AM GMT",
    duration: "2 days",
    location: "Hybrid (Ghana + Virtual)",
    type: "Summit",
    capacity: "1000 participants",
    registered: 445,
    speaker: "Leading African Entrepreneurs",
    imageUrl: "/cardimage7.jpg",
    tags: ["Entrepreneurship", "Business", "Africa"],
    registrationLink: "/signup",
    featured: true
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
}

export function UpcomingEventsSection() {
  const [filter, setFilter] = useState('All')
  const eventTypes = ['All', 'Workshop', 'Webinar', 'Networking', 'Summit']

  const filteredEvents = filter === 'All' 
    ? upcomingEvents 
    : upcomingEvents.filter(event => event.type === filter)

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <section id="upcoming-events" className="py-20 lg:py-32 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Upcoming Events
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            Don't miss out on our exciting lineup of events designed to inspire, educate, 
            and connect our global community.
          </p>

          {/* Event Type Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {eventTypes.map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === type
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-600'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          key={filter}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="space-y-8"
        >
          {filteredEvents.map((event) => (
            <motion.div
              key={event.id}
              variants={cardVariants}
              className={`relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg border overflow-hidden hover:shadow-xl transition-all duration-300 ${
                event.featured 
                  ? 'border-emerald-200 dark:border-emerald-700 ring-2 ring-emerald-100 dark:ring-emerald-900' 
                  : 'border-gray-100 dark:border-gray-700'
              }`}
            >
              {event.featured && (
                <div className="absolute top-0 left-0 bg-gradient-to-r from-emerald-600 to-blue-600 text-white px-4 py-1 text-sm font-medium">
                  Featured Event
                </div>
              )}
              
              <div className="lg:flex">
                <div className="lg:w-1/3">
                  <div className="relative h-64 lg:h-full">
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent lg:from-black/30" />
                    <div className="absolute bottom-4 left-4">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        event.type === 'Workshop' ? 'bg-blue-100 text-blue-800' :
                        event.type === 'Webinar' ? 'bg-green-100 text-green-800' :
                        event.type === 'Networking' ? 'bg-purple-100 text-purple-800' :
                        'bg-red-100 text-red-800'
                      }`}>
                        {event.type}
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="lg:w-2/3 p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {event.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                    {event.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-6 line-clamp-2">
                    {event.description}
                  </p>
                  
                  <div className="grid md:grid-cols-2 gap-4 mb-6">
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <Calendar className="w-4 h-4 mr-2 text-emerald-600" />
                        {formatDate(event.date)}
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <Clock className="w-4 h-4 mr-2 text-emerald-600" />
                        {event.time} • {event.duration}
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <MapPin className="w-4 h-4 mr-2 text-emerald-600" />
                        {event.location}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <Users className="w-4 h-4 mr-2 text-emerald-600" />
                        {event.registered}/{event.capacity.split(' ')[0]} registered
                      </div>
                      <div className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <Video className="w-4 h-4 mr-2 text-emerald-600" />
                        {event.speaker}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                    <a
                      href={event.registrationLink}
                      className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-semibold rounded-lg hover:from-emerald-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105"
                    >
                      Register Now
                      <ExternalLink className="w-4 h-4 ml-2" />
                    </a>
                    <button className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                      Add to Calendar
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredEvents.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-gray-400 mb-4">
              <Calendar className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No {filter !== 'All' ? filter.toLowerCase() : ''} events found
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Check back later for upcoming events in this category.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  )
}