'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Check, Star, Zap, Crown, Building } from 'lucide-react'

const PricingSection = () => {
  const plans = [
    {
      name: 'Starter',
      icon: Zap,
      price: '2,999',
      currency: 'SAR',
      period: 'month',
      description: 'Perfect for small Saudi businesses getting started with AI',
      features: [
        '1,000 calls/month',
        'Arabic & English support',
        'Basic Saudi dialect recognition',
        'Standard integrations',
        'Email support',
        'Dashboard analytics',
        'Call recordings',
        '99.5% uptime SLA',
      ],
      highlighted: false,
      color: 'from-blue-500 to-cyan-500',
      buttonText: 'Start Free Trial',
    },
    {
      name: 'Professional',
      icon: Star,
      price: '7,999',
      currency: 'SAR',
      period: 'month',
      description: 'For growing Saudi businesses scaling customer service',
      features: [
        '5,000 calls/month',
        'Advanced Arabic dialect recognition',
        'All Saudi dialects (10+)',
        'Priority integrations',
        'Phone & email support',
        'Advanced analytics & insights',
        'Custom voice options',
        'Meeting booking automation',
        'CRM integrations',
        '99.9% uptime SLA',
      ],
      highlighted: true,
      color: 'from-purple-500 to-pink-500',
      buttonText: 'Start Free Trial',
      badge: 'Most Popular',
    },
    {
      name: 'Enterprise',
      icon: Crown,
      price: 'Custom',
      currency: '',
      period: '',
      description: 'For large Saudi organizations with custom needs',
      features: [
        'Unlimited calls',
        'Full Saudi dialect coverage',
        'Dedicated Arabic AI models',
        'Custom integrations',
        '24/7 Saudi-based support',
        'Advanced security & compliance',
        'Custom voice creation',
        'White-label options',
        'Dedicated account manager',
        'On-premise deployment option',
        'Custom SLA',
        'API access',
      ],
      highlighted: false,
      color: 'from-orange-500 to-red-500',
      buttonText: 'Contact Sales',
    },
  ]

  const enterpriseFeatures = [
    {
      icon: Building,
      title: 'Saudi Enterprise Solutions',
      description: 'Custom deployments for large Saudi organizations with dedicated support and compliance.',
    },
    {
      icon: Check,
      title: 'Full Compliance',
      description: 'Meet all Saudi regulatory requirements with data residency and security certifications.',
    },
    {
      icon: Zap,
      title: 'Dedicated Resources',
      description: 'Dedicated Arabic AI models, Saudi-based support team, and custom integrations.',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white via-purple-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center px-4 py-2 bg-purple-100 rounded-full mb-6"
          >
            <span className="text-purple-600 font-semibold text-sm uppercase tracking-wide">
              Pricing Plans
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-gray-900"
          >
            Simple, Transparent Pricing for
            <br />
            <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Saudi Businesses
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-xl text-gray-600 max-w-3xl mx-auto"
          >
            Choose the perfect plan for your business. All plans include Saudi dialect support and local payment options.
          </motion.p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className={`relative card-3d rounded-3xl p-8 ${
                plan.highlighted
                  ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white shadow-2xl border-4 border-purple-400'
                  : 'bg-white border-2 border-gray-200 shadow-xl'
              }`}
            >
              {/* Badge */}
              {plan.badge && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="px-4 py-1 bg-yellow-400 text-gray-900 rounded-full text-sm font-bold shadow-lg">
                    {plan.badge}
                  </div>
                </div>
              )}

              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 ${
                plan.highlighted
                  ? 'bg-white/20 backdrop-blur-sm'
                  : `bg-gradient-to-br ${plan.color}`
              }`}>
                <plan.icon className={`w-8 h-8 ${plan.highlighted ? 'text-white' : 'text-white'}`} />
              </div>

              {/* Plan Name */}
              <h3 className={`text-3xl font-bold mb-2 ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                {plan.name}
              </h3>

              {/* Description */}
              <p className={`mb-6 ${plan.highlighted ? 'text-white/90' : 'text-gray-600'}`}>
                {plan.description}
              </p>

              {/* Price */}
              <div className="mb-6">
                {plan.price === 'Custom' ? (
                  <div className={`text-5xl font-bold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                    Custom
                  </div>
                ) : (
                  <div className="flex items-baseline">
                    <span className={`text-5xl font-bold ${plan.highlighted ? 'text-white' : 'text-gray-900'}`}>
                      {plan.price}
                    </span>
                    <span className={`ml-2 ${plan.highlighted ? 'text-white/80' : 'text-gray-600'}`}>
                      {plan.currency}/{plan.period}
                    </span>
                  </div>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start">
                    <Check className={`w-5 h-5 mr-3 flex-shrink-0 mt-0.5 ${
                      plan.highlighted ? 'text-white' : 'text-green-500'
                    }`} />
                    <span className={plan.highlighted ? 'text-white/90' : 'text-gray-700'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all ${
                  plan.highlighted
                    ? 'bg-white text-purple-600 hover:shadow-2xl'
                    : `bg-gradient-to-r ${plan.color} text-white hover:shadow-xl`
                }`}
              >
                {plan.buttonText}
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* Enterprise Features */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-12 text-white shadow-2xl"
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-bold mb-4">Enterprise Solutions</h3>
            <p className="text-xl text-gray-300">
              Tailored for large Saudi organizations with specific requirements
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-10">
            {enterpriseFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600 rounded-2xl mb-4">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                <p className="text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href="#contact"
              className="inline-block px-10 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-bold text-lg shadow-2xl hover:shadow-purple-500/50 transition-all"
            >
              Contact Saudi Enterprise Team
            </motion.a>
          </div>
        </motion.div>

        {/* Money Back Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center px-6 py-3 bg-green-100 rounded-full">
            <Check className="w-6 h-6 text-green-600 mr-2" />
            <span className="text-green-800 font-semibold">
              30-Day Money-Back Guarantee • No Long-Term Contracts • Cancel Anytime
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default PricingSection
