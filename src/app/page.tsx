'use client'

import React from 'react'
import Header from '@/components/Header'
import HeroSection from '@/components/HeroSection'
import FeaturesShowcase from '@/components/FeaturesShowcase'
import TestCallsSection from '@/components/TestCallsSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import PricingSection from '@/components/PricingSection'
import FAQSection from '@/components/FAQSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <FeaturesShowcase />
      <TestCallsSection />
      <TestimonialsSection />
      <PricingSection />
      <FAQSection />
      <Footer />
    </main>
  )
}
