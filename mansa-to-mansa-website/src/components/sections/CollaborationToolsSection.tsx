'use client'

import { motion } from 'framer-motion'
import { Users, MessageSquare, FileText, Video } from 'lucide-react'

const tools = [
  {
    icon: MessageSquare,
    title: "Community Forums",
    description: "Engage in discussions, ask questions, and share knowledge with community members."
  },
  {
    icon: Video,
    title: "Virtual Meetings",
    description: "Join study groups, mentorship sessions, and networking events."
  },
  {
    icon: FileText,
    title: "Document Collaboration",
    description: "Work together on research projects and share resources."
  },
  {
    icon: Users,
    title: "Project Teams",
    description: "Form teams for collaborative projects and initiatives."
  }
]

export function CollaborationToolsSection() {
  return (
    <section className="py-20 lg:py-32 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Collaboration Tools
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Powerful tools to facilitate collaboration, communication, and knowledge sharing 
            across our global community.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tools.map((tool, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-2xl mb-6">
                <tool.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                {tool.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {tool.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}