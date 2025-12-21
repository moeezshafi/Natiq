'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Phone, CheckCircle, Shield, Clock } from 'lucide-react'
import ReCAPTCHA from 'react-google-recaptcha'
import ThreeDScene from './ThreeDScene'

const HeroSection = () => {
  const [phoneNumber, setPhoneNumber] = useState('')
  const [recaptchaValue, setRecaptchaValue] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleCallMe = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!recaptchaValue) {
      alert('Please complete the reCAPTCHA')
      return
    }
    setIsSubmitting(true)
    // Simulate API call
    setTimeout(() => {
      alert(`Calling ${phoneNumber} now...`)
      setIsSubmitting(false)
      setPhoneNumber('')
    }, 2000)
  }

  const stats = [
    { value: '50M+', label: 'Arabic Speakers Served' },
    { value: '8x', label: 'Meeting Conversion Rate' },
    { value: '98%', label: 'Arabic & English Accuracy' }
  ]

  return (
    <section className="relative min-h-screen pt-16 sm:pt-20 md:pt-32 pb-10 sm:pb-16 md:pb-20 overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* 3D Animation Background */}
      <div className="absolute inset-0 z-0">
        <ThreeDScene className="opacity-20" />
      </div>

      {/* Animated Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-500 to-blue-500 opacity-10 animate-gradient"></div>

      {/* Floating Shapes */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-10 sm:top-20 right-5 sm:right-10 w-48 sm:w-72 h-48 sm:h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
      ></motion.div>

      <motion.div
        animate={{
          y: [0, 20, 0],
          rotate: [360, 180, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-10 sm:bottom-20 left-5 sm:left-10 w-64 sm:w-96 h-64 sm:h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
      ></motion.div>

      <div className="relative max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-left"
          >

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight"
            >
              <span className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
                Enterprise-Ready
              </span>
              <br />
              <span className="text-gray-900">Voice AI Agents for</span>
              <br />
              <span className="bg-gradient-to-r from-saudi-green to-green-500 bg-clip-text text-transparent">
                Saudi Arabia
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg sm:text-xl md:text-2xl text-gray-600 mb-6 sm:mb-8 leading-relaxed"
            >
              The only end-to-end Voice AI platform with in-house telephony,
              proven deployment framework, and ROI delivered in weeks —
              redefining how Saudi enterprises connect with customers.
            </motion.p>

            {/* Feature Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-2 sm:gap-4 mb-8 sm:mb-10"
            >
              {[
                { icon: Clock, text: '24/7 Availability' },
                { icon: Shield, text: 'Saudi Compliant' },
                { icon: CheckCircle, text: 'Arabic & English' }
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center px-4 py-2 bg-white rounded-full shadow-md border border-purple-100"
                >
                  <item.icon className="w-5 h-5 text-purple-600 mr-2" />
                  <span className="text-sm font-medium text-gray-700">{item.text}</span>
                </div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                href="/demo"
                className="px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold text-base sm:text-lg shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 text-center"
              >
                BOOK A DEMO
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Right Content - Call Me Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="card-3d bg-white rounded-2xl sm:rounded-3xl shadow-2xl p-6 sm:p-8 border border-gray-100">
              <div className="text-center mb-6">
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="inline-block p-4 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full mb-4"
                >
                  <Phone className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  Experience SawtiAI - We'll call you instantly
                </h3>
                <p className="text-gray-600">
                  Test our Saudi-ready Arabic & English AI voice agent now
                </p>
              </div>

              <form onSubmit={handleCallMe} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+966 50 123 4567"
                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-600 focus:border-transparent transition-all"
                    required
                  />
                </div>

                <div className="flex justify-center">
                  <ReCAPTCHA
                    sitekey="6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI"
                    onChange={(value) => setRecaptchaValue(value)}
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Instant Response</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Shield className="w-4 h-4 text-green-500 mr-2" />
                    <span>Secure & Encrypted</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                    <span>Arabic & English Support</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting || !recaptchaValue}
                  className="w-full py-3 sm:py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-base sm:text-lg shadow-xl hover:shadow-2xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  <Phone className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  {isSubmitting ? 'Calling...' : 'Call Me Now'}
                </motion.button>
              </form>

              <p className="text-xs text-gray-500 text-center mt-4">
                This is a simplified demo. Full editing is available in the platform.
              </p>
            </div>

            {/* Floating "Try Full Platform" Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-6 text-center"
            >
              <p className="text-gray-600 mb-3">Ready to build real agents?</p>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#platform"
                className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Try the Full Platform
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-6 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-gray-100"
            >
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600 font-medium text-sm sm:text-base">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection

