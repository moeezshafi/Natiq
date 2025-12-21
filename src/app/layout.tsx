import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'SawtiAI - صوتي | Enterprise Voice AI Agents for Saudi Arabia | 24/7 Automated Calls',
  description: 'Transform Saudi customer experiences with SawtiAI - the leading Voice AI platform for automated phone calls. Built for Saudi businesses with Arabic & English support, 24/7 availability, and enterprise-grade security.',
  keywords: 'Voice AI Saudi Arabia, AI phone calls, automated calling, Saudi AI, Arabic AI, customer service automation, voice agents, Riyadh AI, Saudi tech, صوتي, ذكاء اصطناعي صوتي',
  authors: [{ name: 'SawtiAI' }],
  openGraph: {
    title: 'SawtiAI - صوتي | Enterprise Voice AI for Saudi Arabia',
    description: 'Deploy intelligent Voice AI agents that handle customer calls 24/7 in Arabic & English',
    type: 'website',
    locale: 'ar_SA',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script src="https://www.google.com/recaptcha/api.js" async defer></script>
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
