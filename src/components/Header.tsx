'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, Menu, X } from 'lucide-react'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const solutions = [
    'Inbound Calls',
    'Outbound Calls',
    'Appointment Booking',
    'Customer Support',
    'Lead Qualification',
    'Sales Automation'
  ]

  const resources = [
    'Documentation',
    'API Reference',
    'Case Studies',
    'Blog',
    'Help Center',
    'Community'
  ]

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center"
          >
            <div className="text-3xl font-bold">
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                SawtiAI
              </span>
              <span className="text-2xl text-gray-600 mr-2"> | </span>
              <span className="text-2xl bg-gradient-to-r from-saudi-green to-green-500 bg-clip-text text-transparent">
                صوتي
              </span>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <a href="/" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              Home
            </a>
            <a href="#solutions" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              Solutions
            </a>
            <a href="#pricing" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              Pricing
            </a>
            <a href="/contact" className="text-gray-700 hover:text-purple-600 font-medium transition-colors">
              Contact
            </a>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="/demo"
              className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium shadow-lg hover:shadow-xl transition-shadow"
            >
              Book a Demo
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-gray-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden border-t border-gray-200 py-4"
          >
            <div className="flex flex-col space-y-4">
              <a href="/" className="text-gray-700 hover:text-purple-600 font-medium">Home</a>
              <a href="#solutions" className="text-gray-700 hover:text-purple-600 font-medium">Solutions</a>
              <a href="#integrations" className="text-gray-700 hover:text-purple-600 font-medium">Integrations</a>
              <a href="#pricing" className="text-gray-700 hover:text-purple-600 font-medium">Pricing</a>
              <a href="/contact" className="text-gray-700 hover:text-purple-600 font-medium">Contact</a>
              <a href="#careers" className="text-gray-700 hover:text-purple-600 font-medium">Careers</a>
              <a href="#resources" className="text-gray-700 hover:text-purple-600 font-medium">Resources</a>
              <a href="#login" className="text-gray-700 hover:text-purple-600 font-medium">Login</a>
              <a href="#try-free" className="px-6 py-2.5 bg-gray-900 text-white rounded-lg font-medium text-center">
                Try for Free
              </a>
              <a href="https://cal.com/arabic-ai-voice-agent/" target="_blank" rel="noopener noreferrer" className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium text-center">
                Book a Demo
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}

export default Header
