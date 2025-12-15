'use client'

import { motion } from 'framer-motion'
import { Mail, MapPin, Clock, Phone } from 'lucide-react'

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    details: ["hello@mansatomansa.org", "support@mansatomansa.org"],
    description: "We typically respond within 24 hours"
  },
  {
    icon: MapPin,
    title: "Headquarters",
    details: ["Accra, Ghana", "West Africa"],
    description: "Our main office and coordination center"
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Mon-Fri: 9AM - 6PM GMT", "Sat: 10AM - 2PM GMT"],
    description: "We're here to help during these hours"
  },
  {
    icon: Phone,
    title: "Phone Support",
    details: ["+233 XX XXX XXXX", "Available during business hours"],
    description: "Call us for urgent matters"
  }
]

export function ContactInfoSection() {
  return (
    <section id="contact-info" className="py-20 lg:py-32 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Contact Information
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Multiple ways to reach us. Choose the method that works best for you.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {contactInfo.map((info, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 text-center"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full mb-4">
                <info.icon className="w-6 h-6 text-white" />
              </div>
              
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                {info.title}
              </h3>
              
              <div className="space-y-1 mb-3">
                {info.details.map((detail, detailIndex) => (
                  <p key={detailIndex} className="text-gray-700 dark:text-gray-300 font-medium">
                    {detail}
                  </p>
                ))}
              </div>
              
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {info.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 bg-white dark:bg-gray-900 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden"
        >
          <div className="aspect-video bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Our Location
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                Interactive map coming soon
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}