'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, CheckCircle, FileText, Code, BookOpen, Zap } from 'lucide-react'

const TestCallsSection = () => {
  const [formData, setFormData] = useState({
    phoneNumber: '',
    email: '',
    agreeToTerms: false,
  })

  const [activeTab, setActiveTab] = useState('test-calls')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.agreeToTerms) {
      alert('Please agree to the Terms of Service and Privacy Policy')
      return
    }
    alert(`Initiating test call to ${formData.phoneNumber}`)
  }

  const tabs = [
    { id: 'use-case', label: 'Use Case', icon: FileText },
    { id: 'flow-designer', label: 'Flow Designer', icon: Code },
    { id: 'knowledge-base', label: 'Knowledge Base', icon: BookOpen },
    { id: 'actions', label: 'Actions', icon: Zap },
    { id: 'test-calls', label: 'Test Calls', icon: Phone },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-purple-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-2xl shadow-lg p-2 mb-8 flex flex-wrap gap-2 justify-center border border-gray-200"
        >
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center px-6 py-3 rounded-xl font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <tab.icon className="w-5 h-5 mr-2" />
              {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Test Calls Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl shadow-2xl p-12 border border-gray-100"
        >
          <div className="text-center mb-10">
            <motion.div
              animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-6 shadow-2xl"
            >
              <Phone className="w-10 h-10 text-white" />
            </motion.div>

            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Test the Agent Live
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experience the full flow — initiate a real call with the AI agent.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
            {/* Phone Number Input */}
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                Phone number
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phoneNumber}
                  onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                  placeholder="+966 50 123 4567"
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all text-lg"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Your email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@example.com"
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all text-lg"
                  required
                />
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start">
              <div className="flex items-center h-6">
                <input
                  type="checkbox"
                  id="terms"
                  checked={formData.agreeToTerms}
                  onChange={(e) => setFormData({ ...formData, agreeToTerms: e.target.checked })}
                  className="w-5 h-5 border-2 border-purple-600 rounded focus:ring-2 focus:ring-purple-600 text-purple-600 cursor-pointer"
                  required
                />
              </div>
              <label htmlFor="terms" className="ml-3 text-sm text-gray-700">
                I confirm that I have read and understood the{' '}
                <a href="#terms" className="text-purple-600 hover:text-purple-700 font-semibold underline">
                  Terms of Service
                </a>{' '}
                and{' '}
                <a href="#privacy" className="text-purple-600 hover:text-purple-700 font-semibold underline">
                  Privacy Policy
                </a>{' '}
                *
              </label>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 flex items-center justify-center"
            >
              <Phone className="w-6 h-6 mr-3" />
              Initiate Test Call
            </motion.button>

            {/* Info Text */}
            <p className="text-center text-sm text-gray-500">
              Our AI agent will call you within seconds to demonstrate the capabilities
            </p>
          </form>

          {/* Features List */}
          <div className="grid md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-gray-200">
            {[
              {
                icon: CheckCircle,
                title: 'Instant Connection',
                description: 'Receive a call within 10 seconds',
              },
              {
                icon: Phone,
                title: 'Real AI Interaction',
                description: 'Experience natural Arabic & English conversation',
              },
              {
                icon: Zap,
                title: 'Saudi-Ready',
                description: 'Optimized for Saudi business needs',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-purple-100 rounded-xl mb-3">
                  <feature.icon className="w-6 h-6 text-purple-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Platform CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex flex-col items-center bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-8 text-white shadow-2xl">
            <p className="text-lg mb-4">Ready to build production-ready agents?</p>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#platform"
              className="px-8 py-4 bg-white text-purple-600 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
            >
              Try the Full Platform
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TestCallsSection
