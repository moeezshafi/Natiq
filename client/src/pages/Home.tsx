import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Globe, BarChart3, ShieldCheck, Phone, Users, Star, Quote } from "lucide-react";
import { Link } from "wouter";
import heroBg from "@assets/generated_images/hero_background_with_abstract_3d_sound_waves.png";
import iconSpeech from "@assets/generated_images/3d_glass_icon_for_language/speech.png";
import iconAnalytics from "@assets/generated_images/3d_glass_icon_for_analytics.png";
import iconSecurity from "@assets/generated_images/3d_glass_icon_for_security.png";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 px-4 md:px-8">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-40 mix-blend-screen"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/50 to-background" />
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/10 text-primary text-xs font-medium uppercase tracking-wider">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Made in Saudi 🇸🇦
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold leading-tight">
              Revolutionizing <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">
                Arabic Sales
              </span> <br />
              Conversations
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Transform MENA customer experiences with intelligent, human-like Arabic voice interactions. Our AI speaks your customers' language, understands their culture, and books meetings automatically.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-primary text-black hover:bg-primary/90 rounded-full h-12 px-8 text-base">
                <Link href="/book-demo">
                  Book a Demo <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" size="lg" className="rounded-full h-12 px-8 text-base border-white/20 hover:bg-white/10 hover:text-white">
                <PlayCircle className="mr-2 h-4 w-4" /> Watch Demo
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-8 border-t border-white/10">
              <div>
                <h4 className="text-3xl font-bold text-white">400M+</h4>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Arabic Speakers</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white">5x</h4>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Meeting Rate</p>
              </div>
              <div>
                <h4 className="text-3xl font-bold text-white">95%</h4>
                <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">Accuracy</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden md:block relative"
          >
            {/* Abstract visual representation */}
            <div className="relative w-full aspect-square">
               <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-blue-500/20 blur-3xl rounded-full animate-pulse" />
               <img 
                 src={iconSpeech} 
                 alt="AI Voice" 
                 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3/4 drop-shadow-[0_0_50px_rgba(74,222,128,0.3)] animate-float"
               />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 px-4 md:px-8 relative">
        <div className="max-w-7xl mx-auto mb-16 text-center">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">The Natiq AI Solution</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Complete Arabic Sales Automation with Meeting Booking designed specifically for MENA markets.
          </p>
        </div>

        <BentoGrid>
          <BentoGridItem
            span={2}
            title="Native Arabic AI"
            description="Advanced Arabic NLP with deep cultural understanding and dialect recognition across all MENA regions. Supports Gulf, Levantine, Egyptian dialects with business protocol understanding."
            header={<div className="h-40 w-full bg-gradient-to-br from-primary/10 to-transparent rounded-lg flex items-center justify-center"><Globe className="w-16 h-16 text-primary opacity-50" /></div>}
            icon={<img src={iconSpeech} className="w-10 h-10 mb-2" />}
            className="bg-zinc-900/50"
          />
          <BentoGridItem
            title="Real-time Analytics"
            description="Deep insights into booking patterns, conversion rates, and Arabic customer interaction preferences."
            header={<div className="h-40 w-full bg-gradient-to-br from-blue-500/10 to-transparent rounded-lg flex items-center justify-center"><BarChart3 className="w-16 h-16 text-blue-500 opacity-50" /></div>}
            icon={<img src={iconAnalytics} className="w-10 h-10 mb-2" />}
            className="bg-zinc-900/50"
          />
          <BentoGridItem
            title="Enterprise Security"
            description="Full compliance with MENA data protection laws and advanced security for sensitive Arabic business conversations."
            header={<div className="h-40 w-full bg-gradient-to-br from-purple-500/10 to-transparent rounded-lg flex items-center justify-center"><ShieldCheck className="w-16 h-16 text-purple-500 opacity-50" /></div>}
            icon={<img src={iconSecurity} className="w-10 h-10 mb-2" />}
            className="bg-zinc-900/50"
          />
          <BentoGridItem
            span={2}
            title="Automated Calling & Booking"
            description="Scale to thousands of calls daily with AI-powered lead scoring, validation, and automatic calendar sync. Your sales team wakes up to a full calendar."
            header={<div className="h-40 w-full bg-gradient-to-br from-orange-500/10 to-transparent rounded-lg flex items-center justify-center"><Phone className="w-16 h-16 text-orange-500 opacity-50" /></div>}
            icon={<Users className="w-10 h-10 text-orange-500 mb-2" />}
            className="bg-zinc-900/50"
          />
        </BentoGrid>
      </section>

      {/* Metrics Section */}
      <section className="py-20 border-y border-white/5 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-3 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
             <div className="p-6">
               <h3 className="text-5xl font-bold text-white mb-2">15+</h3>
               <p className="text-primary font-medium">Arabic Dialects</p>
               <p className="text-sm text-muted-foreground mt-2">From Najdi to Egyptian, we speak it all.</p>
             </div>
             <div className="p-6">
               <h3 className="text-5xl font-bold text-white mb-2">24/7</h3>
               <p className="text-primary font-medium">Availability</p>
               <p className="text-sm text-muted-foreground mt-2">Never miss a lead, day or night.</p>
             </div>
             <div className="p-6">
               <h3 className="text-5xl font-bold text-white mb-2">500%</h3>
               <p className="text-primary font-medium">Booking Increase</p>
               <p className="text-sm text-muted-foreground mt-2">Proven results from our partners.</p>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-12 text-center">MENA Success Stories</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-2xl relative">
              <Quote className="absolute top-8 right-8 text-primary/20 w-12 h-12" />
              <p className="text-muted-foreground mb-6 leading-relaxed">"Natiq revolutionized our Arabic customer support. Now we handle Gulf, Egyptian, and Levantine customers naturally - and our meeting booking rate increased by 500%."</p>
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-white">AA</div>
                 <div>
                   <h5 className="font-bold text-white">Ahmed Al-Rashid</h5>
                   <p className="text-xs text-muted-foreground">CEO, Dubai TechFlow</p>
                 </div>
              </div>
            </div>
            
            <div className="glass-card p-8 rounded-2xl relative">
              <Quote className="absolute top-8 right-8 text-primary/20 w-12 h-12" />
              <p className="text-muted-foreground mb-6 leading-relaxed">"Security, Sharia compliance, and Arabic fluency were essential. Natiq exceeds all requirements and books Islamic finance consultations seamlessly."</p>
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-white">AT</div>
                 <div>
                   <h5 className="font-bold text-white">Abdullah Al-Thani</h5>
                   <p className="text-xs text-muted-foreground">Digital Innovation, Doha Finance</p>
                 </div>
              </div>
            </div>

            <div className="glass-card p-8 rounded-2xl relative">
              <Quote className="absolute top-8 right-8 text-primary/20 w-12 h-12" />
              <p className="text-muted-foreground mb-6 leading-relaxed">"Natiq speaks Moroccan Darija perfectly and books styling consultations automatically. During Eid seasons, it manages thousands of inquiries."</p>
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center font-bold text-white">AB</div>
                 <div>
                   <h5 className="font-bold text-white">Aicha Benali</h5>
                   <p className="text-xs text-muted-foreground">CX Head, Casablanca Fashion</p>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations Banner */}
      <section className="py-12 border-t border-white/5 bg-black/30 overflow-hidden">
         <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-sm text-muted-foreground mb-8 uppercase tracking-widest">Integrates with your favorite tools</p>
            <div className="flex justify-center flex-wrap gap-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
               {/* Placeholders for logos */}
               <div className="flex items-center gap-2 font-bold text-xl"><div className="w-6 h-6 bg-blue-500 rounded-sm"></div> Salesforce</div>
               <div className="flex items-center gap-2 font-bold text-xl"><div className="w-6 h-6 bg-orange-500 rounded-sm"></div> HubSpot</div>
               <div className="flex items-center gap-2 font-bold text-xl"><div className="w-6 h-6 bg-green-500 rounded-sm"></div> Zendesk</div>
               <div className="flex items-center gap-2 font-bold text-xl"><div className="w-6 h-6 bg-purple-500 rounded-sm"></div> Slack</div>
               <div className="flex items-center gap-2 font-bold text-xl"><div className="w-6 h-6 bg-yellow-500 rounded-sm"></div> Zapier</div>
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 md:px-8">
        <div className="max-w-5xl mx-auto glass-card rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to transform your sales?</h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join leading MENA companies using Natiq to automate their Arabic sales and support.
            </p>
            <Button asChild size="lg" className="bg-white text-black hover:bg-neutral-200 rounded-full h-14 px-10 text-lg font-semibold">
              <Link href="/book-demo">Get Started Now</Link>
            </Button>
          </div>
          
          {/* Background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
        </div>
      </section>

      <Footer />
    </div>
  );
}
