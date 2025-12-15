'use client'

import { motion } from 'framer-motion'
import { Calendar, Users, MapPin, ExternalLink, ArrowRight, Lightbulb } from 'lucide-react'
import { useState } from 'react'

const futureProjects = [
  {
    id: 1,
    title: "Mansa AI Research Initiative",
    description: "Research program developing AI solutions for African-specific challenges in agriculture, healthcare, and education.",
    status: "Concept",
    participants: "TBD",
    location: "Multi-country",
    launchDate: "Q3 2025",
    imageUrl: "/ai.jpeg",
    tags: ["AI", "Research", "Innovation"],
    category: "Technology"
  },
  {
    id: 2,
    title: "Digital Library Network",
    description: "Creating accessible digital libraries with African literature, research, and educational resources.",
    status: "Concept",
    participants: "Universities & Libraries",
    location: "Continental",
    launchDate: "Q2 2026",
    imageUrl: "/library2.jpeg",
    tags: ["Education", "Digital", "Literature"],
    category: "Education"
  },
  {
    id: 3,
    title: "Ghana Census Dashboard",
    description: "Interactive data visualization platform for Ghana's demographic and economic data, similar to DataUSA format.",
    status: "Planning",
    participants: "Data Scientists & Developers",
    location: "Ghana",
    launchDate: "Q3 2025",
    imageUrl: "/census3.jpeg",
    tags: ["Data Visualization", "Census", "Analytics"],
    category: "Data & Analytics"
  },
  {
    id: 4,
    title: "Election & Voter Registration Dashboard",
    description: "Comprehensive dashboard for tracking elections, voter registration, and democratic participation across Africa.",
    status: "Concept",
    participants: "Civic Tech Team",
    location: "Pan-African",
    launchDate: "Q4 2025",
    imageUrl: "/election2.jpeg",
    tags: ["Democracy", "Elections", "Civic Tech"],
    category: "Civic Tech"
  },
  {
    id: 5,
    title: "Ghana Job Search Platform",
    description: "Database-driven job search platform specifically designed for students and young professionals in Ghana.",
    status: "Planning",
    participants: "Students & Employers",
    location: "Ghana",
    launchDate: "Q2 2025",
    imageUrl: "/job2.jpeg",
    tags: ["Employment", "Students", "Career"],
    category: "Employment"
  },
  {
    id: 6,
    title: "Digital History Map of Africa",
    description: "Timeline-based interactive map showcasing African kingdoms, migrations, colonialism, and independence movements.",
    status: "Planning",
    participants: "Historians & Developers",
    location: "Continental",
    launchDate: "Q2 2026",
    imageUrl: "/africa.jpeg",
    tags: ["History", "Education", "Cultural Heritage"],
    category: "Education"
  },
  {
    id: 7,
    title: "The Mansa Archives",
    description: "Community-driven digital knowledge repository for academic resources, research papers, and professional materials.",
    status: "Concept",
    participants: "Academic Community",
    location: "Global",
    launchDate: "Q1 2026",
    imageUrl: "/archive.jpeg",
    tags: ["Knowledge Sharing", "Academic", "Community"],
    category: "Education"
  },
  {
    id: 8,
    title: "Drug Authentication & Safety App",
    description: "QR code and image recognition app for verifying drug authenticity and providing medication information.",
    status: "Concept",
    participants: "Healthcare & Tech Teams",
    location: "Ghana",
    launchDate: "Q4 2025",
    imageUrl: "/drugs.jpg",
    tags: ["Healthcare", "Drug Safety", "QR Scanner"],
    category: "Healthcare"
  }
]

const categories = ["All", "Technology", "Education", "Data & Analytics", "Civic Tech", "Employment", "Healthcare"]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
}

export function FutureProjectsSection() {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProjects = selectedCategory === "All" 
    ? futureProjects 
    : futureProjects.filter(project => project.category === selectedCategory)

  return (
    <section id="future-projects" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full mb-6">
            <Lightbulb className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Future Projects & Vision
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            Ambitious projects in the pipeline, designed to create lasting impact across 
            Africa through technology, education, and innovation.
          </p>
          
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div
          key={selectedCategory}
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              whileHover={{ y: -8 }}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                    project.status === 'Planning' 
                      ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                      : 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200'
                  }`}>
                    {project.status}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-black/50 text-white">
                    {project.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.slice(0, 2).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {project.tags.length > 2 && (
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                      +{project.tags.length - 2} more
                    </span>
                  )}
                </div>
                
                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <MapPin className="w-3 h-3 mr-2" />
                    {project.location}
                  </div>
                  <div className="flex items-center text-gray-600 dark:text-gray-300">
                    <Calendar className="w-3 h-3 mr-2" />
                    {project.launchDate}
                  </div>
                </div>
                
                <button className="inline-flex items-center w-full justify-center px-4 py-2 bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-medium rounded-lg hover:from-emerald-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105 text-sm">
                  Get Involved
                  <ArrowRight className="w-4 h-4 ml-2" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={cardVariants}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 border border-emerald-100 dark:border-gray-600">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Have an Idea?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              We're always looking for innovative project ideas that can make a positive impact 
              on African communities. Share your vision with us!
            </p>
            <a
              href="/contact"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-semibold rounded-full hover:from-emerald-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105"
            >
              Propose a Project
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}