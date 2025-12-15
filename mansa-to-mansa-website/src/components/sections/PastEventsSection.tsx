'use client'

import { motion } from 'framer-motion'
import { Calendar, Users, PlayCircle, Download, ExternalLink } from 'lucide-react'

const pastEvents = [
  {
    id: 1,
    title: "Global Leadership Summit 2024",
    description: "A comprehensive summit featuring African leaders sharing insights on innovation, governance, and sustainable development across the continent.",
    date: "2024-11-15",
    attendees: 850,
    duration: "3 days",
    type: "Summit",
    imageUrl: "/cardimage7.jpg",
    videoUrl: "/recordings",
    slidesUrl: "/slides",
    tags: ["Leadership", "Innovation", "Governance"],
    highlights: [
      "15+ keynote speakers from across Africa",
      "Interactive workshops on leadership skills",
      "Networking sessions with 800+ participants"
    ]
  },
  {
    id: 2,
    title: "Tech Innovation Showcase",
    description: "Featuring groundbreaking tech projects and startups from African students and entrepreneurs, with live demos and investor pitches.",
    date: "2024-10-28",
    attendees: 420,
    duration: "1 day",
    type: "Showcase",
    imageUrl: "/cardimage8.jpeg",
    videoUrl: "/recordings",
    slidesUrl: "/slides",
    tags: ["Technology", "Innovation", "Startups"],
    highlights: [
      "20+ startup pitches and demos",
      "Investor networking sessions",
      "Awards for best innovations"
    ]
  },
  {
    id: 3,
    title: "Digital Skills Bootcamp",
    description: "Intensive 5-day bootcamp covering essential digital skills including web development, data analysis, and digital marketing.",
    date: "2024-09-12",
    attendees: 300,
    duration: "5 days",
    type: "Bootcamp",
    imageUrl: "/cardimage9.jpg",
    videoUrl: "/recordings",
    slidesUrl: "/slides",
    tags: ["Digital Skills", "Bootcamp", "Training"],
    highlights: [
      "Hands-on coding workshops",
      "Certificate of completion",
      "Mentorship opportunities"
    ]
  },
  {
    id: 4,
    title: "Pan-African Student Conference",
    description: "Annual conference bringing together students from universities across Africa to discuss education, collaboration, and future opportunities.",
    date: "2024-08-20",
    attendees: 650,
    duration: "2 days",
    type: "Conference",
    imageUrl: "/cardimage10.jpg",
    videoUrl: "/recordings",
    slidesUrl: "/slides",
    tags: ["Education", "Students", "Collaboration"],
    highlights: [
      "Student research presentations",
      "University partnership announcements",
      "Scholarship opportunities"
    ]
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

export function PastEventsSection() {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Past Events
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore our archive of successful events, access recordings, and see the impact 
            we've made in our community over the years.
          </p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="grid md:grid-cols-2 gap-8"
        >
          {pastEvents.map((event) => (
            <motion.div
              key={event.id}
              variants={cardVariants}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={event.imageUrl}
                  alt={event.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200">
                    {event.type}
                  </span>
                </div>
                <div className="absolute bottom-4 right-4">
                  <div className="flex gap-2">
                    <button className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors">
                      <PlayCircle className="w-5 h-5 text-white" />
                    </button>
                    <button className="p-2 bg-white/10 backdrop-blur-sm rounded-full hover:bg-white/20 transition-colors">
                      <Download className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {event.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {event.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                  {event.description}
                </p>
                
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    {formatDate(event.date)}
                  </div>
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-2" />
                    {event.attendees} attendees
                  </div>
                </div>
                
                {/* Event Highlights */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Event Highlights:
                  </h4>
                  <ul className="space-y-1">
                    {event.highlights.map((highlight, index) => (
                      <li key={index} className="text-sm text-gray-600 dark:text-gray-300 flex items-start">
                        <span className="w-1 h-1 bg-emerald-500 rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex gap-3">
                  <a
                    href={event.videoUrl}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors text-sm"
                  >
                    <PlayCircle className="w-4 h-4 mr-2" />
                    Watch Recording
                  </a>
                  <a
                    href={event.slidesUrl}
                    className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors text-sm"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Get Slides
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 border border-emerald-100 dark:border-gray-600">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Access Our Complete Archive
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Browse through our complete collection of event recordings, presentations, 
              and resources from past events.
            </p>
            <a
              href="/resources"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-semibold rounded-full hover:from-emerald-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105"
            >
              Browse Archive
              <ExternalLink className="w-5 h-5 ml-2" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}