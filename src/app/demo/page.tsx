'use client'

import React from 'react'
import { motion } from 'framer-motion'
import Header from '@/components/Header'

const DemoPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <Header />

      {/* Hero Section */}
      <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                Book Your Demo
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Experience the power of SawtiAI's Voice AI platform. Schedule a personalized demo to see how we can transform your customer interactions in Saudi Arabia.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Cal.com Embed */}
      <section className="pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl overflow-hidden"
          >
            <iframe
              src="https://cal.com/arabic-ai-voice-agent/"
              width="100%"
              height="700"
              frameBorder="0"
              title="Book a Demo with SawtiAI"
              className="rounded-2xl"
            ></iframe>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              What You'll Experience in Your Demo
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See how SawtiAI can revolutionize your customer service with our cutting-edge Voice AI technology designed specifically for Saudi Arabia
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Live Voice AI Demo',
                description: 'Experience real-time Arabic and English voice interactions with our AI agents',
                icon: '🎤'
              },
              {
                title: 'Platform Walkthrough',
                description: 'See how easy it is to build, deploy, and manage AI voice agents',
                icon: '🚀'
              },
              {
                title: 'ROI Discussion',
                description: 'Learn about measurable results and deployment timelines',
                icon: '📈'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center p-8 bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default DemoPage