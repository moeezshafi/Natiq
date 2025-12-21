'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Bell, TrendingUp, Zap, Shield, Phone, Database } from 'lucide-react'

const BELLFramework = () => {
  const frameworkStages = [
    {
      letter: 'B',
      title: 'Build',
      description: 'Design and configure your AI voice agents with our intuitive platform',
      color: 'from-blue-500 to-cyan-500',
      icon: Zap,
    },
    {
      letter: 'E',
      title: 'Evaluate',
      description: 'Test and refine agent performance with comprehensive analytics',
      color: 'from-purple-500 to-pink-500',
      icon: TrendingUp,
    },
    {
      letter: 'L',
      title: 'Launch',
      description: 'Deploy your AI agents across Saudi Arabia with confidence',
      color: 'from-green-500 to-emerald-500',
      icon: Phone,
    },
    {
      letter: 'L',
      title: 'Learn',
      description: 'Continuously improve with AI-powered insights and optimization',
      color: 'from-orange-500 to-red-500',
      icon: Database,
    },
  ]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full mb-6"
          >
            <Bell className="w-5 h-5 text-purple-600 mr-2" />
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">
              SUTI BELL FRAMEWORK
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6"
          >
            <span className="text-gray-900">Deploy Voice AI</span>
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Without the Risks
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            The Suti BELL Framework connects every stage of the agent lifecycle—Build, Evaluate, Launch, Learn—into one
            repeatable process. Built into the Suti platform, it helps Saudi enterprises deploy faster, reduce risk, and continuously
            improve performance at scale.
          </motion.p>
        </div>

        {/* BELL Stages Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {frameworkStages.map((stage, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="relative group"
            >
              <div className="card-3d bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-100 hover:border-purple-200 transition-all duration-300 h-full">
                {/* Stage Letter */}
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br ${stage.color} mb-6 text-white text-3xl font-bold shadow-lg`}>
                  {stage.letter}
                </div>

                {/* Stage Icon */}
                <div className="mb-4">
                  <stage.icon className={`w-12 h-12 bg-gradient-to-br ${stage.color} bg-clip-text text-transparent`} />
                </div>

                {/* Stage Title */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{stage.title}</h3>

                {/* Stage Description */}
                <p className="text-gray-600 leading-relaxed">{stage.description}</p>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${stage.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}></div>
              </div>

              {/* Connecting Arrow (except for last item) */}
              {index < frameworkStages.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="text-purple-400"
                  >
                    <svg width="30" height="30" viewBox="0 0 30 30" fill="none">
                      <path d="M5 15 L25 15 M25 15 L18 8 M25 15 L18 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Visual Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden"
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 border-2 border-white rounded-full"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 border-2 border-white rounded-full"></div>
          </div>

          <div className="relative z-10">
            <div className="grid md:grid-cols-3 gap-8 items-center">
              {/* Entry Triggers */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 border border-white/30"
              >
                <div className="flex items-center mb-3">
                  <Zap className="w-6 h-6 text-white mr-2" />
                  <h4 className="text-white font-bold text-lg">Entry Triggers</h4>
                </div>
                <p className="text-white/90 text-sm mb-3">Handling customer escalations</p>
                <div className="bg-white/10 rounded-lg p-3 text-white text-sm">
                  Automatic call initiation based on customer behavior and preferences
                </div>
              </motion.div>

              {/* Escalate to Human */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 border border-white/30"
              >
                <div className="flex items-center mb-3">
                  <Phone className="w-6 h-6 text-white mr-2" />
                  <h4 className="text-white font-bold text-lg">Escalate to a Human</h4>
                </div>
                <p className="text-white/90 text-sm mb-3">Seamless handoff when needed</p>
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex justify-center"
                >
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
                    <Phone className="w-6 h-6 text-purple-600" />
                  </div>
                </motion.div>
              </motion.div>

              {/* Data Protection */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="bg-white/20 backdrop-blur-lg rounded-2xl p-6 border border-white/30"
              >
                <div className="flex items-center mb-3">
                  <Shield className="w-6 h-6 text-white mr-2" />
                  <h4 className="text-white font-bold text-lg">Data Protection</h4>
                </div>
                <p className="text-white/90 text-sm mb-3">Saudi-compliant security</p>
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-white text-sm font-semibold">Fully Encrypted</span>
                </div>
              </motion.div>
            </div>

            {/* Discover BELL CTA */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="mt-8 text-center"
            >
              <h3 className="text-3xl font-bold text-white mb-4">
                Discover <span className="text-yellow-300">BELL</span> 🔔
              </h3>
              <p className="text-white/90 mb-6 text-lg">
                Your Proven Path to Success in Saudi Voice AI
              </p>
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-purple-600 rounded-xl font-bold text-lg shadow-2xl hover:shadow-white/20 transition-all"
              >
                Learn More About BELL Framework
              </motion.button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default BELLFramework
