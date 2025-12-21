'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, HelpCircle } from 'lucide-react'

const FAQSection = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0)

  const faqCategories = [
    { id: 'general', label: 'General', color: 'purple' },
    { id: 'arabic-ai', label: 'Arabic AI', color: 'pink' },
    { id: 'saudi-compliance', label: 'Saudi Compliance', color: 'green' },
  ]

  const faqs = {
    general: [
      {
        question: 'What is SawtiAI?',
        answer: 'SawtiAI is an enterprise-ready Voice AI platform specifically designed for Saudi Arabia. We provide intelligent AI voice agents that handle customer calls 24/7 in both Arabic and English, with deep understanding of Saudi dialects and cultural context. Our platform includes in-house telephony, the BELL deployment framework, and delivers measurable ROI within weeks.'
      },
      {
        question: 'How quickly can I deploy SawtiAI?',
        answer: 'Most Saudi businesses can deploy their first AI voice agent within 2-3 weeks. Our BELL Framework (Build, Evaluate, Launch, Learn) streamlines the entire process. We provide dedicated support for Saudi enterprises, including Arabic-speaking technical teams, local integration assistance, and cultural customization to ensure smooth deployment.'
      },
      {
        question: 'What languages and dialects does SawtiAI support?',
        answer: 'SawtiAI supports both Modern Standard Arabic and English, with specialized recognition for 10+ Saudi Arabic dialects including Najdi, Hijazi, Eastern Saudi, and more. Our AI is trained on Saudi-specific linguistic patterns and cultural nuances, ensuring natural conversations that resonate with your customers across all regions of Saudi Arabia.'
      },
      {
        question: 'How much does SawtiAI cost?',
        answer: 'SawtiAI offers flexible pricing tailored to Saudi businesses of all sizes. Our Enterprise plan includes unlimited calls, advanced Arabic dialect support, dedicated Saudi-based support, and custom integrations. Contact our Riyadh-based sales team for a customized quote based on your specific needs, call volume, and required features.'
      },
    ],
    'arabic-ai': [
      {
        question: 'How accurate is the Arabic speech recognition?',
        answer: 'SawtiAI achieves 98% accuracy in Arabic speech recognition across all major Saudi dialects. Our AI is specifically trained on Saudi Arabic linguistic patterns, regional accents, and cultural context. We continuously improve through machine learning, adapting to your specific business terminology and customer speech patterns.'
      },
      {
        question: 'Can SawtiAI understand different Saudi dialects?',
        answer: 'Yes! SawtiAI is designed for the Saudi market and understands 10+ Saudi Arabic dialects including Najdi (Riyadh), Hijazi (Jeddah, Mecca), Eastern (Dammam), Southern, and more. The AI automatically detects the dialect being spoken and adapts its responses accordingly, ensuring natural conversations with customers from all regions of Saudi Arabia.'
      },
      {
        question: 'Does the AI respect Saudi cultural norms?',
        answer: 'Absolutely. SawtiAI is built with deep understanding of Saudi culture, Islamic values, and business etiquette. Our AI follows proper Arabic greetings, respects prayer times, understands Ramadan and Eid considerations, uses culturally appropriate language, and adheres to Saudi business protocols. We also ensure gender-appropriate interactions based on your business requirements.'
      },
      {
        question: 'Can I customize the AI voice and personality?',
        answer: 'Yes, you have full control over your AI agent\'s voice, personality, and conversation style. Choose from multiple Saudi Arabic voices (male and female), adjust formality levels, customize greetings and responses, and align the AI\'s personality with your brand values while respecting Saudi cultural norms.'
      },
    ],
    'saudi-compliance': [
      {
        question: 'Is SawtiAI compliant with Saudi data protection laws?',
        answer: 'Yes, SawtiAI is fully compliant with Saudi data protection regulations, GDPR, and international security standards. We offer data residency options within Saudi Arabia, ensure all customer data is encrypted, maintain strict access controls, and provide complete audit trails. We work closely with Saudi regulatory bodies to ensure ongoing compliance.'
      },
      {
        question: 'Where is customer data stored?',
        answer: 'For Saudi customers, we offer data residency within Saudi Arabia, with servers located in Riyadh. All customer conversations, records, and personal information are encrypted both in transit and at rest. You maintain full ownership of your data and can request data export or deletion at any time in compliance with Saudi regulations.'
      },
      {
        question: 'Is SawtiAI Sharia-compliant for Islamic finance?',
        answer: 'Yes, SawtiAI can be configured for Sharia-compliant operations, making it suitable for Islamic banking and finance institutions. We understand Islamic finance terminology in Arabic, respect religious guidelines in conversations, avoid interest-related language when required, and can be customized to align with your Sharia compliance requirements.'
      },
      {
        question: 'What security measures are in place?',
        answer: 'SawtiAI implements enterprise-grade security including end-to-end encryption, secure Saudi data centers, regular security audits and penetration testing, SOC 2 Type II compliance, role-based access control, and real-time threat monitoring. We also provide dedicated security support for Saudi enterprise customers with specific requirements.'
      },
    ],
  }

  const [activeCategory, setActiveCategory] = useState('general')

  return (
    <section className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full mb-6"
          >
            <HelpCircle className="w-5 h-5 text-purple-600 mr-2" />
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">
              FAQ
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
          >
            Frequently Asked Questions
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600"
          >
            Find answers to common questions about SawtiAI Voice Agent platform
          </motion.p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {faqCategories.map((category) => (
            <motion.button
              key={category.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setActiveCategory(category.id)
                setActiveIndex(null)
              }}
              className={`px-6 py-3 rounded-xl font-semibold transition-all ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </div>

        {/* FAQ Accordion */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-4"
        >
          {faqs[activeCategory as keyof typeof faqs].map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-purple-300 transition-all"
            >
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900 pr-8">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: activeIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-6 h-6 text-purple-600" />
                </motion.div>
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-5 bg-gradient-to-r from-purple-50 to-pink-50 border-t border-gray-200">
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* Contact CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl p-10 text-white"
        >
          <h3 className="text-3xl font-bold mb-4">Still have questions?</h3>
          <p className="text-xl mb-6 text-white/90">
            Our Saudi-based support team is here to help you 24/7
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="px-8 py-4 bg-white text-purple-600 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
            >
              Contact Saudi Support Team
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#demo"
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-bold text-lg hover:bg-white hover:text-purple-600 transition-all"
            >
              Schedule a Demo
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FAQSection
