'use client'

import { motion } from 'framer-motion'
import { BookOpen, Download, Search, Users, Calendar, Eye, Star } from 'lucide-react'
import { useState } from 'react'

const archiveCategories = [
  'All Resources',
  'Research Papers',
  'Academic Articles',
  'Case Studies',
  'Policy Documents',
  'Technical Reports',
  'Educational Materials'
]

const featuredResources = [
  {
    id: 1,
    title: "African Innovation in Technology: A Comprehensive Study",
    description: "Research paper examining technological innovations across African countries and their global impact on the digital economy.",
    category: "Research Papers",
    author: "Dr. Kwame Asante",
    publishDate: "2024-11-15",
    downloads: 1250,
    views: 3400,
    rating: 4.8,
    tags: ["Technology", "Innovation", "Africa", "Digital Economy"],
    type: "PDF",
    pages: 45,
    imageUrl: "/cardimage7.jpg"
  },
  {
    id: 2,
    title: "Sustainable Agriculture Practices in West Africa",
    description: "Comprehensive analysis of sustainable farming methods and their effectiveness in improving agricultural productivity.",
    category: "Academic Articles",
    author: "Prof. Amina Hassan",
    publishDate: "2024-10-28",
    downloads: 890,
    views: 2100,
    rating: 4.6,
    tags: ["Agriculture", "Sustainability", "West Africa", "Environment"],
    type: "PDF",
    pages: 32,
    imageUrl: "/cardimage8.jpeg"
  },
  {
    id: 3,
    title: "Digital Education Transformation in African Universities",
    description: "Case study analysis of how digital technologies are reshaping higher education across the African continent.",
    category: "Case Studies",
    author: "Dr. Samuel Okoye",
    publishDate: "2024-12-01",
    downloads: 675,
    views: 1850,
    rating: 4.7,
    tags: ["Education", "Digital Transformation", "Universities", "Technology"],
    type: "PDF",
    pages: 28,
    imageUrl: "/cardimage9.jpg"
  },
  {
    id: 4,
    title: "Financial Inclusion Policy Framework for African Markets",
    description: "Policy document outlining strategies for improving financial inclusion and access to banking services.",
    category: "Policy Documents",
    author: "African Development Bank",
    publishDate: "2024-09-20",
    downloads: 1450,
    views: 4200,
    rating: 4.9,
    tags: ["Finance", "Policy", "Inclusion", "Banking"],
    type: "PDF",
    pages: 62,
    imageUrl: "/cardimage10.jpg"
  }
]

export function DigitalArchivesSection() {
  const [selectedCategory, setSelectedCategory] = useState('All Resources')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredResources = featuredResources.filter(resource => {
    const matchesCategory = selectedCategory === 'All Resources' || resource.category === selectedCategory
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <section id="archives" className="py-20 lg:py-32 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full mb-6">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            The Mansa Archives
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-8">
            A comprehensive digital repository of academic resources, research papers, and educational 
            materials contributed by our global community of scholars and professionals.
          </p>

          {/* Search Bar */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search resources..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-gray-900 dark:text-white"
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {archiveCategories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? 'bg-emerald-600 text-white'
                    : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-emerald-50 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Resources Grid */}
        <motion.div
          key={`${selectedCategory}-${searchTerm}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 gap-8"
        >
          {filteredResources.map((resource) => (
            <motion.div
              key={resource.id}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-48">
                <img
                  src={resource.imageUrl}
                  alt={resource.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-white/10 backdrop-blur-sm text-white">
                    {resource.type}
                  </span>
                </div>
                <div className="absolute top-4 right-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-emerald-500 text-white">
                    {resource.pages} pages
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200">
                    {resource.category}
                  </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 line-clamp-2">
                  {resource.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                  {resource.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {resource.tags.slice(0, 3).map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                  {resource.tags.length > 3 && (
                    <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300">
                      +{resource.tags.length - 3} more
                    </span>
                  )}
                </div>
                
                <div className="flex items-center justify-between mb-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center">
                    <Users className="w-4 h-4 mr-1" />
                    {resource.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(resource.publishDate).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-6 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <Download className="w-4 h-4 mr-1" />
                      {resource.downloads.toLocaleString()}
                    </div>
                    <div className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {resource.views.toLocaleString()}
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-4 h-4 mr-1 text-yellow-400 fill-current" />
                    {resource.rating}
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <button className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-emerald-600 text-white font-medium rounded-lg hover:bg-emerald-700 transition-colors">
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </button>
                  <button className="flex-1 inline-flex items-center justify-center px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {filteredResources.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              No resources found
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              Try adjusting your search or filter criteria.
            </p>
          </motion.div>
        )}

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-emerald-50 to-blue-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 border border-emerald-100 dark:border-gray-600">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Contribute to The Archives
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Help us build the largest repository of African academic resources. 
              Share your research, papers, and educational materials with our community.
            </p>
            <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-emerald-600 to-blue-600 text-white font-semibold rounded-full hover:from-emerald-700 hover:to-blue-700 transition-all duration-200 transform hover:scale-105">
              Submit Resource
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}