'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, X, Calendar, User, FileText, Users, MapPin } from 'lucide-react'
import { useAppContext } from '@/components/providers/ThemeProvider'

interface SearchResult {
  id: string
  title: string
  description: string
  type: 'page' | 'event' | 'resource' | 'person' | 'project'
  url: string
  metadata?: {
    date?: string
    author?: string
    location?: string
  }
}

const searchResults: SearchResult[] = [
  {
    id: '1',
    title: 'About Mansa-to-Mansa',
    description: 'Learn about our mission to connect African students and professionals globally.',
    type: 'page',
    url: '/about'
  },
  {
    id: '2',
    title: 'Tech Career Pathways Workshop',
    description: 'Interactive workshop exploring various career paths in technology.',
    type: 'event',
    url: '/events',
    metadata: {
      date: '2025-02-15',
      location: 'Virtual'
    }
  },
  {
    id: '3',
    title: 'African Innovation in Technology Study',
    description: 'Research paper examining technological innovations across African countries.',
    type: 'resource',
    url: '/resources',
    metadata: {
      author: 'Dr. Kwame Asante',
      date: '2024-11-15'
    }
  },
  {
    id: '4',
    title: 'Fayick Suleiman',
    description: 'Founder and visionary leader of Mansa-to-Mansa.',
    type: 'person',
    url: '/team',
    metadata: {
      location: 'Ghana'
    }
  },
  {
    id: '5',
    title: 'Mentorship Hub',
    description: 'Connect with experienced mentors and passionate mentees.',
    type: 'page',
    url: '/mentorship'
  },
  {
    id: '6',
    title: 'Mansa AI Research Initiative',
    description: 'Research program developing AI solutions for African-specific challenges.',
    type: 'project',
    url: '/programs',
    metadata: {
      date: 'Q3 2025',
      location: 'Multi-country'
    }
  }
]

const getTypeIcon = (type: string) => {
  switch (type) {
    case 'event': return Calendar
    case 'resource': return FileText
    case 'person': return User
    case 'project': return Users
    default: return FileText
  }
}

const getTypeColor = (type: string) => {
  switch (type) {
    case 'event': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
    case 'resource': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
    case 'person': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
    case 'project': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
    default: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
  }
}

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useAppContext()
  const [query, setQuery] = useState('')
  const [filteredResults, setFilteredResults] = useState<SearchResult[]>([])

  useEffect(() => {
    if (query.trim()) {
      const results = searchResults.filter(item =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.description.toLowerCase().includes(query.toLowerCase())
      )
      setFilteredResults(results)
    } else {
      setFilteredResults([])
    }
  }, [query])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSearchOpen(false)
      }
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setSearchOpen(true)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [setSearchOpen])

  const handleClose = () => {
    setSearchOpen(false)
    setQuery('')
    setFilteredResults([])
  }

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4"
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 w-full max-w-2xl"
          >
            {/* Search Header */}
            <div className="flex items-center p-4 border-b border-gray-200 dark:border-gray-700">
              <Search className="w-5 h-5 text-gray-400 mr-3" />
              <input
                type="text"
                placeholder="Search for pages, events, resources, people..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="flex-1 bg-transparent text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none text-lg"
                autoFocus
              />
              <button
                onClick={handleClose}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Search Results */}
            <div className="max-h-96 overflow-y-auto">
              {query.trim() && filteredResults.length === 0 ? (
                <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                  <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No results found for "{query}"</p>
                </div>
              ) : filteredResults.length > 0 ? (
                <div className="py-2">
                  {filteredResults.map((result, index) => {
                    const Icon = getTypeIcon(result.type)
                    return (
                      <motion.a
                        key={result.id}
                        href={result.url}
                        onClick={handleClose}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-start p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors group"
                      >
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-emerald-100 dark:group-hover:bg-emerald-900 transition-colors">
                            <Icon className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-400" />
                          </div>
                        </div>
                        
                        <div className="ml-4 flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="text-sm font-medium text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 truncate">
                              {result.title}
                            </h3>
                            <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(result.type)}`}>
                              {result.type}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                            {result.description}
                          </p>
                          
                          {result.metadata && (
                            <div className="flex items-center gap-4 mt-2 text-xs text-gray-500 dark:text-gray-500">
                              {result.metadata.author && (
                                <div className="flex items-center">
                                  <User className="w-3 h-3 mr-1" />
                                  {result.metadata.author}
                                </div>
                              )}
                              {result.metadata.date && (
                                <div className="flex items-center">
                                  <Calendar className="w-3 h-3 mr-1" />
                                  {result.metadata.date}
                                </div>
                              )}
                              {result.metadata.location && (
                                <div className="flex items-center">
                                  <MapPin className="w-3 h-3 mr-1" />
                                  {result.metadata.location}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </motion.a>
                    )
                  })}
                </div>
              ) : (
                <div className="p-8 text-center text-gray-500 dark:text-gray-400">
                  <Search className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>Start typing to search...</p>
                  <p className="text-xs mt-2">
                    Try searching for pages, events, resources, or people
                  </p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 rounded-b-2xl">
              <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                <div className="flex items-center gap-4">
                  <span>Press <kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-xs">↵</kbd> to select</span>
                  <span>Press <kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-xs">esc</kbd> to close</span>
                </div>
                <div className="hidden sm:block">
                  <kbd className="px-1.5 py-0.5 bg-gray-200 dark:bg-gray-700 rounded text-xs">⌘K</kbd> to open
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}