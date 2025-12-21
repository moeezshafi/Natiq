'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Quote, Star, TrendingUp, Clock, Users, CheckCircle } from 'lucide-react'

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Mohammed Al-Otaibi',
      title: 'CEO & Founder',
      company: 'Riyadh TechVentures',
      location: 'Riyadh, Saudi Arabia',
      avatar: 'M',
      rating: 5,
      quote: "SawtiAI revolutionized our Arabic customer support. Now we handle Najdi, Hijazi, and Eastern Saudi dialects naturally - and our meeting booking rate increased by 800%. The cultural understanding and local business integration is remarkable.",
      stats: [
        { value: '800%', label: 'Meeting booking increase' },
        { value: '12', label: 'Arabic dialects supported' },
      ],
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'Khalid Al-Rashid',
      title: 'Operations Director',
      company: 'Jeddah Luxury Hotels',
      location: 'Jeddah, Saudi Arabia',
      avatar: 'K',
      rating: 5,
      quote: "The AI handles all our Arabic reservations perfectly - from Hijazi to Najdi dialects. During Ramadan peak hours, it books hundreds of rooms automatically while maintaining our Saudi hospitality standards and Islamic values.",
      stats: [
        { value: '600%', label: 'Reservation capacity increase' },
        { value: '99.9%', label: 'Arabic booking accuracy' },
      ],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      name: 'Dr. Fatima Al-Zahrani',
      title: 'Medical Director',
      company: 'Riyadh HealthCare Clinics',
      location: 'Riyadh, Saudi Arabia',
      avatar: 'F',
      rating: 5,
      quote: "SawtiAI books medical consultations in perfect Saudi Arabic while maintaining patient privacy according to Saudi health regulations. Our Arabic-speaking patients feel more comfortable, and no-shows dropped by 85%.",
      stats: [
        { value: '85%', label: 'Reduction in no-shows' },
        { value: '60+', label: 'Hours saved weekly' },
      ],
      color: 'from-green-500 to-emerald-500',
    },
    {
      name: 'Abdullah Al-Saud',
      title: 'Managing Partner',
      company: 'Riyadh Premium Properties',
      location: 'Riyadh, Saudi Arabia',
      avatar: 'A',
      rating: 5,
      quote: "Our AI agent handles property inquiries in Saudi Arabic beautifully, schedules viewings automatically, and even explains complex real estate terms culturally. It's like having the perfect Saudi sales assistant available 24/7.",
      stats: [
        { value: '350%', label: 'Increase in qualified viewings' },
        { value: '75%', label: 'More properties shown' },
      ],
      color: 'from-orange-500 to-red-500',
    },
    {
      name: 'Noura Al-Qahtani',
      title: 'Customer Experience Head',
      company: 'Riyadh Fashion District',
      location: 'Riyadh, Saudi Arabia',
      avatar: 'N',
      rating: 5,
      quote: "SawtiAI speaks Saudi Arabic perfectly and books styling consultations automatically. During Eid seasons, it manages thousands of Arabic inquiries while maintaining our personal touch and respecting Saudi cultural preferences.",
      stats: [
        { value: '75%', label: 'Cost reduction in Arabic support' },
        { value: '65%', label: 'Increase in customer satisfaction' },
      ],
      color: 'from-pink-500 to-rose-500',
    },
    {
      name: 'Faisal Al-Ghamdi',
      title: 'Digital Innovation Director',
      company: 'Riyadh Islamic Finance',
      location: 'Riyadh, Saudi Arabia',
      avatar: 'F',
      rating: 5,
      quote: "Security, Sharia compliance, and Arabic fluency were essential. SawtiAI exceeds all requirements and books Islamic finance consultations seamlessly while maintaining strict Saudi banking protocols and religious guidelines.",
      stats: [
        { value: '95%', label: 'Faster Arabic query resolution' },
        { value: '70%', label: 'Reduction in operational costs' },
      ],
      color: 'from-indigo-500 to-purple-500',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-purple-50 to-white">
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
              🇸🇦 Saudi Success Stories
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
          >
            Hear from Saudi businesses transforming
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              their customer service with SawtiAI
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Voice Agents built for Saudi Arabia's unique market needs
          </motion.p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="card-3d bg-white rounded-2xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 group flex flex-col"
            >
              {/* Quote Icon */}
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br ${testimonial.color} mb-6`}>
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Rating */}
              <div className="flex items-center mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 leading-relaxed flex-grow italic">
                "{testimonial.quote}"
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
                {testimonial.stats.map((stat, idx) => (
                  <div key={idx} className="text-center">
                    <div className={`text-2xl font-bold bg-gradient-to-br ${testimonial.color} bg-clip-text text-transparent`}>
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Author Info */}
              <div className="flex items-center pt-6 border-t border-gray-200">
                <div className={`flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br ${testimonial.color} text-white text-xl font-bold mr-4 flex-shrink-0`}>
                  {testimonial.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.title}</p>
                  <p className="text-sm font-semibold text-purple-600">{testimonial.company}</p>
                  <p className="text-xs text-gray-500">{testimonial.location}</p>
                </div>
              </div>

              {/* Hover Glow */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none`}></div>
            </motion.div>
          ))}
        </div>

        {/* Overall Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-3xl p-12 shadow-2xl"
        >
          <div className="text-center mb-10">
            <h3 className="text-4xl font-bold text-white mb-4">
              Trusted by Leading Saudi Enterprises
            </h3>
            <p className="text-xl text-white/90">
              Join hundreds of Saudi businesses transforming customer experience with AI
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Users, value: '500+', label: 'Saudi Businesses' },
              { icon: TrendingUp, value: '8x', label: 'Average ROI' },
              { icon: Clock, value: '24/7', label: 'Availability' },
              { icon: CheckCircle, value: '98%', label: 'Satisfaction Rate' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-4 border border-white/30">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-white/90 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="inline-block px-8 py-4 bg-white text-purple-600 rounded-xl font-bold text-lg shadow-2xl hover:shadow-white/20 transition-all"
            >
              Join These Success Stories
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default TestimonialsSection
