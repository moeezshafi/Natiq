'use client'

import React from 'react'
import { motion } from 'framer-motion'
import {
  MessageSquare,
  Globe,
  BarChart3,
  Workflow,
  Link,
  Shield,
  Clock,
  Smartphone,
  Headphones,
  Zap,
  Database,
  CheckCircle
} from 'lucide-react'

const FeaturesShowcase = () => {
  const mainFeatures = [
    {
      icon: MessageSquare,
      title: 'Arabic-Native AI',
      description: 'Advanced Arabic NLP with deep cultural understanding and dialect recognition across all Saudi regions.',
      highlights: ['Najdi, Hijazi, Eastern dialects', 'Cultural context awareness', 'Business protocol understanding'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Globe,
      title: 'Saudi Multi-Dialect Support',
      description: 'Seamless communication across all Arabic dialects with automatic detection and cultural adaptation.',
      highlights: ['10+ Arabic Dialects', 'Real-time Dialect Switch', 'Cultural Business Etiquette'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: BarChart3,
      title: 'Meeting Success Analytics',
      description: 'Deep insights into booking patterns, conversion rates, and Arabic customer interaction preferences.',
      highlights: ['Booking Conversion Metrics', 'Saudi Market Trends', 'Cultural Preference Analysis'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Workflow,
      title: 'Intelligent Arabic Routing',
      description: 'Smart call routing based on dialect, business context, and cultural considerations for optimal outcomes.',
      highlights: ['Dialect-Based Routing', 'Business Context Priority', 'Cultural Load Balancing'],
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: Link,
      title: 'Saudi Business Integration',
      description: 'Seamless integration with popular Saudi CRM systems, local calendars, and business workflows.',
      highlights: ['Regional CRM APIs', 'Arabic Calendar Integration', 'Local Business Workflows'],
      color: 'from-indigo-500 to-purple-500',
    },
    {
      icon: Shield,
      title: 'Saudi Compliance & Security',
      description: 'Full compliance with Saudi data protection laws and advanced security for sensitive business conversations.',
      highlights: ['GDPR & Saudi Laws', 'Data Residency Options', 'Arabic Content Security'],
      color: 'from-pink-500 to-rose-500',
    },
  ]

  const transformStats = [
    {
      icon: Clock,
      stat: '24/7',
      label: 'Arabic Support Availability',
      color: 'text-blue-600',
    },
    {
      icon: CheckCircle,
      stat: '92%',
      label: 'First Contact Resolution in Arabic',
      color: 'text-green-600',
    },
    {
      icon: Zap,
      stat: '8x',
      label: 'Meeting Booking Increase',
      color: 'text-purple-600',
    },
    {
      icon: Headphones,
      stat: '50M+',
      label: 'Arabic Speakers Served',
      color: 'text-pink-600',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 bg-saudi-green/10 rounded-full mb-6"
          >
            <span className="text-saudi-green font-semibold text-sm uppercase tracking-wide">
              🇸🇦 Arabic-First AI Technology for Saudi Markets
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-gray-900"
          >
            Discover how{' '}
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              SawtiAI
            </span>
            <br />
            transforms Saudi customer service operations
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Cutting-edge voice technology designed specifically for Saudi businesses and Arabic-speaking customers
          </motion.p>
        </div>

        {/* Main Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {mainFeatures.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="card-3d bg-white rounded-2xl p-6 sm:p-8 shadow-lg border border-gray-100 hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Icon */}
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} mb-6 shadow-lg`}
              >
                <feature.icon className="w-8 h-8 text-white" />
              </motion.div>

              {/* Title */}
              <h3 className="text-2xl font-bold text-gray-900 mb-3">{feature.title}</h3>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">{feature.description}</p>

              {/* Highlights */}
              <div className="space-y-2">
                {feature.highlights.map((highlight, idx) => (
                  <div key={idx} className="flex items-start">
                    <CheckCircle className={`w-5 h-5 bg-gradient-to-br ${feature.color} bg-clip-text text-transparent mr-2 flex-shrink-0 mt-0.5`} />
                    <span className="text-sm text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>

              {/* Hover Glow */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}></div>
            </motion.div>
          ))}
        </div>

        {/* Transform Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-2xl sm:rounded-3xl p-8 sm:p-12 shadow-2xl"
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Transform Your Arabic Customer Experience
            </h3>
            <p className="text-xl text-white/90 max-w-3xl mx-auto">
              SawtiAI handles thousands of Arabic customer interactions simultaneously, providing culturally-aware, high-quality service while reducing operational costs and increasing meeting bookings by 8x.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {transformStats.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, y: -5 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4 border border-white/30">
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                  {item.stat}
                </div>
                <div className="text-white/90 font-medium">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* How SawtiAI Works */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20"
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold text-gray-900 mb-4">How SawtiAI Works</h3>
            <p className="text-xl text-gray-600">
              Our Arabic AI Voice Agents provide seamless Saudi customer support through an intelligent, culturally-aware automated process
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '1',
                title: 'Arabic Call or Chat Request',
                description: 'Customer initiates contact in their preferred Arabic dialect',
                features: ['Instant Arabic connection', '10+ Arabic dialect support', '24/7 Saudi availability'],
                color: 'from-blue-500 to-cyan-500',
              },
              {
                step: '2',
                title: 'Arabic AI Agent Responds',
                description: 'Advanced Arabic AI processes cultural context and customer intent',
                features: ['Natural Arabic conversation', 'Cultural intent recognition', 'Saudi business context'],
                color: 'from-purple-500 to-pink-500',
              },
              {
                step: '3',
                title: 'Query Resolution & Meeting Booking',
                description: 'Resolves queries and automatically books meetings with Arabic-speaking sales teams',
                features: ['Quick Arabic resolution', 'Smart Arabic escalation', 'Automatic meeting booking'],
                color: 'from-green-500 to-emerald-500',
              },
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ y: -10 }}
                className="relative"
              >
                <div className="card-3d bg-white rounded-2xl p-8 shadow-xl border-2 border-gray-100 hover:border-purple-200 transition-all">
                  {/* Step Number */}
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br ${step.color} text-white text-2xl font-bold mb-6 shadow-lg`}>
                    {step.step}
                  </div>

                  {/* Title */}
                  <h4 className="text-2xl font-bold text-gray-900 mb-3">{step.title}</h4>

                  {/* Description */}
                  <p className="text-gray-600 mb-6">{step.description}</p>

                  {/* Features */}
                  <div className="space-y-2">
                    {step.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center">
                        <div className={`w-2 h-2 rounded-full bg-gradient-to-br ${step.color} mr-3`}></div>
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Arrow Connector */}
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                      className="text-purple-400"
                    >
                      <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                        <path d="M5 15 L25 15 M25 15 L18 8 M25 15 L18 22" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </motion.div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-8 mt-12">
            {[
              { value: '92%', label: 'Arabic Queries Resolved Automatically' },
              { value: '<1s', label: 'Arabic Response Time' },
              { value: '8x', label: 'Meeting Booking Increase' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium text-sm sm:text-base">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturesShowcase
