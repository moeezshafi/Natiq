import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { motion, useScroll } from "framer-motion";
import { ArrowRight, PlayCircle, BarChart3, ShieldCheck, Phone, Zap, Layers, LineChart, Activity, Mic, Calendar, Users, Globe2, CheckCircle2, Star, X, Sparkles, Heart, ShoppingCart, Rocket, Lightbulb, TrendingUp, Palette, Building2, Home as HomeIcon, Hotel, Stethoscope, Target } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import mobileMockup from "@assets/generated_images/mobile_app_version_of_the_analytics_dashboard.png";
import homepageImage from "@assets/generated_images/homepage.png";

export default function Home() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const { scrollY } = useScroll();
  const { t, isRTL } = useLanguage();
  
  return (
    <div className="min-h-screen bg-black text-foreground overflow-x-hidden selection:bg-primary/30">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full opacity-50 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10 mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium backdrop-blur-md mb-8"
              whileHover={{ scale: 1.05, borderColor: "rgba(59, 130, 246, 0.5)" }}
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-gray-300">{t('hero.badge')}</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
                {t('hero.title')}
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8 leading-relaxed">
              {t('hero.subtitle')}
            </p>

            {/* Try Now Phone Input */}
            <div className="max-w-lg mx-auto mb-10">
              <p className="text-gray-400 text-sm mb-4">{t('hero.phoneInput')}</p>
              <div className="flex gap-2">
                <input
                  type="tel"
                  placeholder={t('hero.phonePlaceholder')}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-4 text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500 transition-all"
                  dir="ltr"
                />
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-green-600 hover:bg-green-500 rounded-full px-8 h-14 shadow-lg shadow-green-500/25">
                    <Phone className="h-5 w-5 mr-2" />
                    {t('hero.callMe')}
                  </Button>
                </motion.div>
              </div>
              <div className="flex items-center justify-center gap-6 mt-4 text-xs text-gray-500">
                <span className="flex items-center gap-1"><Zap className="h-3 w-3 text-yellow-500" /> {t('hero.instantResponse')}</span>
                <span className="flex items-center gap-1"><ShieldCheck className="h-3 w-3 text-blue-500" /> {t('hero.secure')}</span>
                <span className="flex items-center gap-1"><Globe2 className="h-3 w-3 text-green-500" /> {t('hero.allDialects')}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/book-demo">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white rounded-full h-14 px-8 text-lg font-medium shadow-[0_0_30px_rgba(37,99,235,0.4)] transition-all">
                    {t('hero.getStarted')}
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </motion.div>
              </Link>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="lg" className="rounded-full h-14 px-8 text-lg bg-white/5 border-white/10 hover:bg-white/10 text-white backdrop-blur-sm">
                  <PlayCircle className="mr-2 h-5 w-5" />
                  {t('hero.watchDemo')}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Dashboard Preview - "The Money Shot" */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          style={{ y: scrollY * -0.1 }}
          className="max-w-6xl mx-auto relative z-20"
        >
          <div className="relative rounded-xl border border-white/10 bg-black/50 backdrop-blur-xl shadow-2xl overflow-hidden group">
             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
             <img
               src={homepageImage}
               alt={`${t('hero.title')} Dashboard`}
               className="w-full h-auto rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] transform transition-transform duration-700 group-hover:scale-[1.01]"
             />
             
             {/* Floating UI Elements for depth */}
             <motion.div
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               style={{ y: scrollY * -0.05 }}
               className="absolute -right-12 top-20 w-64 hidden md:block z-20"
             >
                <img src={mobileMockup} alt="Mobile App" className="w-full rounded-[2rem] border-[4px] border-black shadow-2xl" />
             </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-24 px-4 md:px-8 border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "35", suffix: "M+", label: t('stats.speakers') },
              { value: "5", suffix: "x", label: t('stats.conversion') },
              { value: "98", suffix: "%", label: t('stats.accuracy') },
              { value: "10", suffix: "+", label: t('stats.dialects') },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="p-6"
              >
                <div className="text-5xl md:text-6xl font-display font-bold text-white mb-2">
                  {stat.value}<span className="text-blue-500">{stat.suffix}</span>
                </div>
                <p className="text-gray-400">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Arabic Sales Challenge */}
      <section className="py-32 px-4 md:px-8 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">{t('challenge.title')}</h2>
            <p className="text-xl text-blue-400">{t('challenge.subtitle')}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">{t('challenge.marketReality')}</h3>
              {[
                { stat: "85%", text: t('challenge.stat1') },
                { stat: "70%", text: t('challenge.stat2') },
                { stat: "90%", text: t('challenge.stat3') },
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ x: 10 }} className="flex items-center gap-4 p-5 rounded-xl bg-white/5 border border-white/5 transition-all cursor-default">
                  <span className="text-4xl font-bold text-blue-400">{item.stat}</span>
                  <span className="text-gray-400">{item.text}</span>
                </motion.div>
              ))}
            </div>
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white mb-6">{t('challenge.painPoints')}</h3>
              {[
                t('challenge.pain1'),
                t('challenge.pain2'),
                t('challenge.pain3'),
                t('challenge.pain4'),
              ].map((item, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }} whileHover={{ x: -10 }} className="flex items-center gap-4 p-5 rounded-xl bg-red-500/5 border border-red-500/10 transition-all cursor-default">
                  <X className="w-5 h-5 text-red-400" />
                  <span className="text-gray-400">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The NATIQ AI Solution */}
      <section className="py-32 px-4 md:px-8 bg-gradient-to-b from-black via-blue-950/5 to-black">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
              {t('solution.title')}
            </h2>
            <p className="text-xl text-gray-400">{t('solution.subtitle')}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
            {[
              { icon: Mic, title: t('solution.nativeAI'), desc: t('solution.nativeAIDesc') },
              { icon: Phone, title: t('solution.automatedCalling'), desc: t('solution.automatedCallingDesc') },
              { icon: Users, title: t('solution.leadQualification'), desc: t('solution.leadQualificationDesc') },
              { icon: Calendar, title: t('solution.meetingBooking'), desc: t('solution.meetingBookingDesc') },
              { icon: BarChart3, title: t('solution.analytics'), desc: t('solution.analyticsDesc') },
              { icon: Layers, title: t('solution.integration'), desc: t('solution.integrationDesc') },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -10, scale: 1.05 }} className="text-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-all cursor-default">
                <motion.div className="w-12 h-12 mx-auto rounded-xl bg-blue-500/10 flex items-center justify-center mb-4" whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
                  <item.icon className="h-6 w-6 text-blue-400" />
                </motion.div>
                <h3 className="text-white font-medium mb-1 text-sm">{item.title}</h3>
                <p className="text-gray-500 text-xs">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2 md:gap-4 flex-wrap text-sm">
            {[t('workflow.lead'), t('workflow.call'), t('workflow.qualification'), t('workflow.booking'), t('workflow.handoff')].map((step, i) => (
              <motion.div key={i} className="flex items-center gap-2 md:gap-4" initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <motion.span className={`px-4 py-2 rounded-full ${i === 4 ? 'bg-green-500/10 text-green-400' : 'bg-blue-500/10 text-blue-400'}`} whileHover={{ scale: 1.1 }}>{step}</motion.span>
                {i < 4 && <ArrowRight className="h-4 w-4 text-gray-600" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How NATIQ AI Works */}
      <section className="py-32 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">{t('howItWorks.title')}</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">{t('howItWorks.subtitle')}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { step: "1", title: t('howItWorks.step1Title'), desc: t('howItWorks.step1Desc'), features: [t('howItWorks.instantConnection'), t('howItWorks.saudiDialects'), t('howItWorks.available247')] },
              { step: "2", title: t('howItWorks.step2Title'), desc: t('howItWorks.step2Desc'), features: [t('howItWorks.naturalConversation'), t('howItWorks.culturalRecognition'), t('howItWorks.saudiContext')] },
              { step: "3", title: t('howItWorks.step3Title'), desc: t('howItWorks.step3Desc'), features: [t('howItWorks.quickResolution'), t('howItWorks.smartEscalation'), t('howItWorks.autoBooking')] },
            ].map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} whileHover={{ y: -10 }} className="relative p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-all">
                <motion.div className="absolute -top-5 -left-5 w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-500/30" whileHover={{ scale: 1.2 }}>{item.step}</motion.div>
                <h3 className="text-xl font-bold text-white mb-3 mt-4">{item.title}</h3>
                <p className="text-gray-400 mb-4 text-sm">{item.desc}</p>
                <ul className="space-y-2">
                  {item.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-gray-500"><CheckCircle2 className="h-4 w-4 text-green-500" />{f}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 md:gap-8">
            {[
              { value: "95%", label: t('stats.queriesResolved') },
              { value: "< 1s", label: t('stats.responseTime') },
              { value: "5x", label: t('stats.meetingIncrease') },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.05 }} className="p-6 rounded-2xl bg-white/5 text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">{stat.value}</div>
                <p className="text-gray-400 text-xs md:text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section className="py-32 px-4 md:px-8 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px] pointer-events-none" />

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">{t('integration.seamlessIntegration')}</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">
              {t('integration.title')}
            </h2>
            <p className="text-gray-400 text-lg mb-16 max-w-2xl mx-auto">{t('integration.subtitle')}</p>
          </motion.div>

          {/* Integration Hub Layout - Curved Lines Design */}
          <div className="relative w-full py-16">
            {/* Platform Icons Row */}
            <div className="flex items-center justify-center gap-12 md:gap-20 mb-2">
              {[
                { name: "Slack", Icon: Users, color: "text-purple-400" },
                { name: "HubSpot", Icon: Target, color: "text-orange-400" },
                { name: "Salesforce", Icon: Globe2, color: "text-cyan-400" },
                { name: "CRM", Icon: BarChart3, color: "text-blue-400" },
                { name: "Zapier", Icon: Zap, color: "text-amber-400" },
                { name: "Calendar", Icon: Calendar, color: "text-green-400" },
              ].map((platform, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex flex-col items-center gap-2 relative z-10"
                >
                  <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:border-blue-500/50 transition-all">
                    <platform.Icon className={`w-7 h-7 ${platform.color}`} />
                  </div>
                  <span className="text-white text-xs font-medium">{platform.name}</span>
                </motion.div>
              ))}
            </div>

            {/* SVG with Curved Lines */}
            <div className="relative h-72">
              <svg
                viewBox="0 0 870 300"
                className="w-full h-full"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  {/* Electricity gradient */}
                  <linearGradient id="electricFlow" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(59, 130, 246, 0)" />
                    <stop offset="50%" stopColor="rgba(59, 130, 246, 1)" />
                    <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
                  </linearGradient>
                  <filter id="lineGlow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>

                {/* Curved lines from platforms to center */}
                {[
                  { startX: 80, name: "Slack" },
                  { startX: 250, name: "HubSpot" },
                  { startX: 400, name: "Salesforce" },
                  { startX: 520, name: "CRM" },
                  { startX: 640, name: "Zapier" },
                  { startX: 790, name: "Calendar" },
                ].map((line, i) => {
                  const centerX = 435;
                  const centerY = 280;
                  const startY = 5;
                  const controlY = 130;

                  return (
                    <g key={i}>
                      {/* Base curved line */}
                      <path
                        d={`M ${line.startX} ${startY} Q ${line.startX} ${controlY}, ${centerX} ${centerY}`}
                        fill="none"
                        stroke="rgba(59, 130, 246, 0.15)"
                        strokeWidth="1.5"
                      />

                      {/* Animated electricity pulse flowing DOWN from platform to center */}
                      <motion.path
                        d={`M ${line.startX} ${startY} Q ${line.startX} ${controlY}, ${centerX} ${centerY}`}
                        fill="none"
                        stroke="url(#electricFlow)"
                        strokeWidth="2.5"
                        filter="url(#lineGlow)"
                        strokeDasharray="50 400"
                        animate={{
                          strokeDashoffset: [-400, 50],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "linear",
                          repeatDelay: 0.3,
                        }}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Center Logo */}
              <motion.div
                className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2"
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
              >
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-zinc-900 to-black border-2 border-blue-500/40 flex items-center justify-center shadow-[0_0_40px_rgba(59,130,246,0.4)]">
                  <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600 font-['Amiri']">نبراتي</span>
                </div>
              </motion.div>
            </div>

            {/* Features List */}
            <div className="flex items-center justify-center gap-8 md:gap-12 mt-20 flex-wrap px-4">
              {[
                { icon: Zap, text: t('integration.seamlessAutomation'), color: "text-amber-400" },
                { icon: Activity, text: t('integration.realTimeSync'), color: "text-purple-400" },
                { icon: ShieldCheck, text: t('integration.secureScalable'), color: "text-blue-400" },
                { icon: Layers, text: t('integration.plugAndPlay'), color: "text-green-400" },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <feature.icon className={`w-5 h-5 ${feature.color}`} />
                  <span className="text-gray-400 text-sm font-medium">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Cards - LanX Style */}
      <section className="py-24 px-4 md:px-8 bg-black relative overflow-hidden">
        {/* Background glow effects */}
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[150px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">{t('premiumFeatures.title')}</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">{t('premiumFeatures.arabicFirstAI')}</h2>
            <p className="text-xl text-gray-400">{t('premiumFeatures.menaBusiness')}</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Card 1: Distinguish yourself */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              whileHover={{ scale: 1.02 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/5 hover:border-blue-500/20 transition-all backdrop-blur-xl shadow-2xl"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <Users className="w-4 h-4 text-white" />
                </div>
                <span className="text-blue-400 text-xs font-medium uppercase tracking-wider">{t('premiumFeatures.brandElevation')}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{t('premiumFeatures.distinguishYourself')}</h3>
              <p className="text-gray-400 text-sm mb-8">{t('premiumFeatures.elevateYourBrand')}</p>
              
              {/* Floating badges - Enhanced */}
              <div className="relative h-48 bg-gradient-to-br from-zinc-800/50 to-zinc-900/50 rounded-2xl border border-white/5 overflow-hidden">
                {/* Subtle grid pattern */}
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />
                
                <motion.div 
                  className="absolute left-6 top-4 flex items-center gap-3 px-4 py-2.5 rounded-full bg-zinc-800/90 border border-white/10 shadow-xl backdrop-blur-sm"
                  animate={{ y: [0, -8, 0], x: [0, 3, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                    <span className="text-white text-xs font-bold font-['Amiri']">نبراتي</span>
                  </div>
                  <span className="text-white text-sm font-semibold">NabratiAI</span>
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                </motion.div>
                
                <motion.div 
                  className="absolute right-6 top-8 flex items-center gap-3 px-4 py-2.5 rounded-full bg-zinc-800/90 border border-white/10 shadow-xl backdrop-blur-sm"
                  animate={{ y: [0, -10, 0], x: [0, -5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 shadow-lg shadow-purple-500/30"></div>
                  <span className="text-white text-sm font-semibold">Dubai Tech</span>
                  <CheckCircle2 className="w-4 h-4 text-blue-400" />
                </motion.div>
                
                <motion.div 
                  className="absolute left-12 top-20 flex items-center gap-3 px-4 py-2.5 rounded-full bg-zinc-800/90 border border-white/10 shadow-xl backdrop-blur-sm"
                  animate={{ y: [0, -6, 0], x: [0, 4, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 shadow-lg shadow-orange-500/30"></div>
                  <span className="text-white text-sm font-semibold">Riyadh Corp</span>
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                </motion.div>
                
                <motion.div 
                  className="absolute right-8 bottom-6 flex items-center gap-3 px-4 py-2.5 rounded-full bg-zinc-800/90 border border-white/10 shadow-xl backdrop-blur-sm"
                  animate={{ y: [0, -7, 0], x: [0, -3, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg shadow-green-500/30"></div>
                  <span className="text-white text-sm font-semibold">Jeddah Finance</span>
                  <CheckCircle2 className="w-4 h-4 text-green-400" />
                </motion.div>
              </div>
            </motion.div>

            {/* Card 2: Enterprise Insights */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/5 hover:border-purple-500/20 transition-all backdrop-blur-xl shadow-2xl"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <BarChart3 className="w-4 h-4 text-white" />
                </div>
                <span className="text-purple-400 text-xs font-medium uppercase tracking-wider">{t('premiumFeatures.title')}</span>
              </div>
              <h3 className="text-2xl font-bold text-white mb-3">{t('premiumFeatures.enterpriseInsights')}</h3>
              <p className="text-gray-400 text-sm mb-6">{t('premiumFeatures.workflowOptimization')}</p>
              
              {/* Dashboard mockup - Enhanced */}
              <div className="bg-gradient-to-br from-zinc-800/80 to-zinc-900/80 rounded-2xl p-5 border border-white/5 shadow-inner">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/30">
                      <Activity className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <span className="text-white text-sm font-semibold block">{t('premiumFeatures.yourBrand')}</span>
                      <span className="text-gray-500 text-xs">{t('premiumFeatures.realTimeAnalytics')}</span>
                    </div>
                  </div>
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                </div>
                
                <div className="flex items-center gap-2 mb-4 ml-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-md"></div>
                  <span className="text-gray-400 text-xs">Ahmed K. • Active now</span>
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                </div>
                
                {/* Wave line - Enhanced */}
                <svg className="w-full h-16 mb-4" viewBox="0 0 200 50">
                  <defs>
                    <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="50%" stopColor="#8b5cf6" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                  <motion.path
                    d="M0,25 Q12.5,10 25,25 T50,25 T75,25 T100,25 T125,25 T150,25 T175,25 T200,25"
                    fill="none"
                    stroke="url(#waveGradient)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeOut" }}
                  />
                  <motion.path
                    d="M0,35 Q12.5,45 25,35 T50,35 T75,35 T100,35 T125,35 T150,35 T175,35 T200,35"
                    fill="none"
                    stroke="rgba(139, 92, 246, 0.3)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2.5, ease: "easeOut", delay: 0.3 }}
                  />
                </svg>
                
                {/* Tags grid - Enhanced */}
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { name: t('industry.healthcare'), Icon: Stethoscope, color: "text-red-400" },
                    { name: t('industry.ecommerce'), Icon: ShoppingCart, color: "text-blue-400" },
                    { name: t('industry.saasStartups'), Icon: Rocket, color: "text-purple-400" },
                    { name: t('industry.techInnovators'), Icon: Lightbulb, color: "text-yellow-400" },
                    { name: t('industry.marketing'), Icon: TrendingUp, color: "text-green-400" },
                    { name: t('industry.creativeStudios'), Icon: Palette, color: "text-pink-400" }
                  ].map((tag, i) => (
                    <motion.div 
                      key={i}
                      className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-zinc-900/80 border border-white/5 hover:border-blue-500/30 hover:bg-zinc-800/80 transition-all cursor-pointer group"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ x: 5 }}
                    >
                      <div className="flex items-center gap-2">
                        <tag.Icon className={`w-3.5 h-3.5 ${tag.color}`} />
                        <span className="text-gray-400 text-xs group-hover:text-white transition-colors">{tag.name}</span>
                      </div>
                      <ArrowRight className="w-3 h-3 text-gray-600 group-hover:text-blue-400 transition-colors" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Additional Feature Cards Row */}
          <div className="grid md:grid-cols-3 gap-6 mt-6">
            {/* Card 3: Native Arabic */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/5 hover:border-green-500/20 transition-all backdrop-blur-xl shadow-xl group"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/30 group-hover:scale-110 transition-transform">
                  <Globe2 className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{t('premiumFeatures.nativeArabicAI')}</h3>
              <p className="text-gray-400 text-sm mb-6">{t('premiumFeatures.deepCultural')}</p>
              <div className="space-y-3">
                {[
                  { text: "Gulf, Levantine, Egyptian", color: "green" },
                  { text: "Cultural context awareness", color: "blue" },
                  { text: "Business protocol", color: "purple" }
                ].map((f, i) => (
                  <motion.div 
                    key={i} 
                    className="flex items-center gap-3 text-sm text-gray-400 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <CheckCircle2 className={`h-4 w-4 ${f.color === 'green' ? 'text-green-500' : f.color === 'blue' ? 'text-blue-500' : 'text-purple-500'}`} />
                    {f.text}
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Card 4: Multi-Dialect */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/5 hover:border-cyan-500/20 transition-all backdrop-blur-xl shadow-xl group"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30 group-hover:scale-110 transition-transform">
                  <Mic className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{t('premiumFeatures.multiDialectSupport')}</h3>
              <p className="text-gray-400 text-sm mb-6">{t('premiumFeatures.seamlessCommunication')}</p>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: "15+", sub: "Dialects", color: "from-blue-500/20 to-blue-600/10" },
                  { label: "Real", sub: "Time", color: "from-cyan-500/20 to-cyan-600/10" },
                  { label: "100%", sub: "Cultural", color: "from-purple-500/20 to-purple-600/10" }
                ].map((f, i) => (
                  <motion.div 
                    key={i} 
                    className={`text-center p-3 rounded-xl bg-gradient-to-br ${f.color} border border-white/5 hover:border-white/10 transition-all`}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <div className="text-white font-bold text-lg">{f.label}</div>
                    <div className="text-gray-500 text-xs">{f.sub}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Card 5: Analytics */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.02, y: -5 }}
              className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/5 hover:border-orange-500/20 transition-all backdrop-blur-xl shadow-xl group"
            >
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-lg shadow-orange-500/30 group-hover:scale-110 transition-transform">
                  <LineChart className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{t('premiumFeatures.meetingAnalytics')}</h3>
              <p className="text-gray-400 text-sm mb-4">{t('premiumFeatures.deepInsights')}</p>
              <div className="bg-black/50 rounded-xl p-4 border border-white/5">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-500 text-xs">{t('premiumFeatures.weeklyPerformance')}</span>
                  <span className="text-green-400 text-xs font-medium">+24%</span>
                </div>
                <div className="flex gap-1 h-16 items-end">
                  {[40, 65, 45, 80, 55, 90, 70, 95].map((h, i) => (
                    <motion.div 
                      key={i} 
                      className="flex-1 bg-gradient-to-t from-orange-600 via-amber-500 to-yellow-400 rounded-t shadow-lg shadow-orange-500/20" 
                      initial={{ height: 0 }} 
                      whileInView={{ height: `${h}%` }} 
                      viewport={{ once: true }} 
                      transition={{ delay: i * 0.08, duration: 0.6, ease: "easeOut" }} 
                    />
                  ))}
                </div>
                <div className="flex justify-between mt-2">
                  <span className="text-gray-600 text-[10px]">Mon</span>
                  <span className="text-gray-600 text-[10px]">Sun</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Industry Solutions */}
      <section className="py-24 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-950/10 via-transparent to-transparent pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6">{t('industrySolutions.title')}</span>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">{t('industrySolutions.transformingEveryIndustry')}</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">{t('industrySolutions.subtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { name: t('industry.healthcare'), Icon: Stethoscope, stat: "60%", desc: t('industryStats.costReduction'), color: "from-red-500/20 to-red-600/10", iconColor: "text-red-400" },
              { name: t('industry.financial'), Icon: Building2, stat: "45%", desc: t('industryStats.fasterService'), color: "from-green-500/20 to-green-600/10", iconColor: "text-green-400" },
              { name: t('industry.retail'), Icon: ShoppingCart, stat: "35%", desc: t('industryStats.salesIncrease'), color: "from-blue-500/20 to-blue-600/10", iconColor: "text-blue-400" },
              { name: t('industry.hospitality'), Icon: Hotel, stat: "40%", desc: t('industryStats.efficiencyGain'), color: "from-amber-500/20 to-amber-600/10", iconColor: "text-amber-400" },
              { name: t('industry.realEstate'), Icon: HomeIcon, stat: "50%", desc: t('industryStats.leadConversion'), color: "from-purple-500/20 to-purple-600/10", iconColor: "text-purple-400" },
            ].map((industry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`p-5 rounded-2xl bg-gradient-to-br ${industry.color} border border-white/5 hover:border-white/10 transition-all cursor-pointer group`}
              >
                <div className="mb-3 group-hover:scale-110 transition-transform">
                  <industry.Icon className={`w-8 h-8 ${industry.iconColor}`} />
                </div>
                <h3 className="text-white font-semibold mb-1">{industry.name}</h3>
                <div className="text-2xl font-bold text-white mb-0.5">{industry.stat}</div>
                <p className="text-gray-500 text-xs">{industry.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-8">
            {/* Case Study Card 1 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/5 hover:border-blue-500/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/30">
                  <Stethoscope className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">{t('caseStudy.metropolitanHealthcare')}</h4>
                  <p className="text-gray-500 text-sm">{t('caseStudy.hospitalsNetwork')}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-xl bg-white/5 text-center">
                  <div className="text-2xl font-bold text-blue-400">78%</div>
                  <p className="text-gray-500 text-xs">{t('caseStudy.waitTimeReduction')}</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 text-center">
                  <div className="text-2xl font-bold text-green-400">$2.4M</div>
                  <p className="text-gray-500 text-xs">{t('caseStudy.annualSavings')}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">{t('caseStudy.automatedScheduling')}</p>
            </motion.div>

            {/* Case Study Card 2 */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/5 hover:border-green-500/20 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg shadow-green-500/30">
                  <Building2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="text-white font-semibold">{t('caseStudy.globalFinanceBank')}</h4>
                  <p className="text-gray-500 text-sm">{t('caseStudy.customers')}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="p-3 rounded-xl bg-white/5 text-center">
                  <div className="text-2xl font-bold text-green-400">67%</div>
                  <p className="text-gray-500 text-xs">{t('caseStudy.supportCostCut')}</p>
                </div>
                <div className="p-3 rounded-xl bg-white/5 text-center">
                  <div className="text-2xl font-bold text-purple-400">35%</div>
                  <p className="text-gray-500 text-xs">{t('caseStudy.fraudReduction')}</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">{t('caseStudy.voiceBiometric')}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MENA Success Stories */}
      <section className="py-32 px-4 md:px-8 bg-gradient-to-b from-black via-blue-950/5 to-black">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-4">{t('testimonials.title')}</h2>
            <p className="text-xl text-gray-400">{t('testimonials.subtitle')}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: t('testimonial1.name'), role: t('testimonial1.role'), company: t('testimonial1.company'), quote: t('testimonial1.quote'), metric: t('testimonial1.metric'), metricLabel: t('testimonial1.metricLabel') },
              { name: t('testimonial2.name'), role: t('testimonial2.role'), company: t('testimonial2.company'), quote: t('testimonial2.quote'), metric: t('testimonial2.metric'), metricLabel: t('testimonial2.metricLabel') },
              { name: t('testimonial3.name'), role: t('testimonial3.role'), company: t('testimonial3.company'), quote: t('testimonial3.quote'), metric: t('testimonial3.metric'), metricLabel: t('testimonial3.metricLabel') },
            ].map((testimonial, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.2 }} whileHover={{ y: -10, scale: 1.02 }} className="p-8 rounded-2xl bg-white/5 border border-white/5 hover:border-blue-500/30 transition-all">
                <div className="flex items-center gap-1 mb-4">{[...Array(5)].map((_, j) => (<Star key={j} className="h-4 w-4 fill-yellow-500 text-yellow-500" />))}</div>
                <p className="text-gray-300 mb-6 text-sm leading-relaxed">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center"><span className="text-blue-400 font-bold">{testimonial.name.charAt(0)}</span></div>
                  <div>
                    <p className="text-white font-medium">{testimonial.name}</p>
                    <p className="text-gray-500 text-sm">{testimonial.role}</p>
                    <p className="text-blue-400 text-sm">{testimonial.company}</p>
                  </div>
                </div>
                <div className="pt-4 border-t border-white/5">
                  <p className="text-3xl font-bold text-green-400">{testimonial.metric}</p>
                  <p className="text-gray-500 text-xs">{testimonial.metricLabel}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium mb-6">FAQ</span>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">{t('faq.title')}</h2>
            <p className="text-gray-400">{t('faq.subtitle')}</p>
          </motion.div>

          <div className="space-y-4">
            {[
              { q: t('faq.q1'), a: t('faq.a1') },
              { q: t('faq.q2'), a: t('faq.a2') },
              { q: t('faq.q3'), a: t('faq.a3') },
              { q: t('faq.q4'), a: t('faq.a4') },
              { q: t('faq.q5'), a: t('faq.a5') },
            ].map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-zinc-900/60 border border-white/5 hover:border-white/10 transition-all"
              >
                <h3 className="text-white font-semibold mb-3 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 text-sm font-bold">{i + 1}</span>
                  {faq.q}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed pl-11">{faq.a}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transform Section */}
      <section className="py-32 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div className="text-center mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">{t('transform.title')}</h2>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">{t('transform.subtitle')}</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "92%", label: t('stats.firstContactResolution') },
              { value: "24/7", label: t('stats.arabicSupport') },
              { value: "5x", label: t('stats.meetingIncrease') },
              { value: "35M+", label: t('stats.speakersServed') },
            ].map((stat, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ scale: 1.05, y: -5 }} className="p-6 rounded-2xl bg-white/5 text-center hover:bg-white/10 transition-all">
                <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 md:px-8 relative overflow-hidden">
        <motion.div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-blue-600/20" animate={{ opacity: [0.5, 0.8, 0.5] }} transition={{ duration: 5, repeat: Infinity }} />
        <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[150px]" animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 8, repeat: Infinity }} />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8">
              {t('cta.title')}
            </h2>
            <p className="text-xl text-gray-400 mb-12">{t('cta.subtitle')}</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/book-demo">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-white text-black hover:bg-gray-200 rounded-full h-16 px-12 text-xl font-bold shadow-[0_0_50px_rgba(255,255,255,0.3)]">
                    {t('cta.scheduleDemo')}
                  </Button>
                </motion.div>
              </Link>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button variant="outline" size="lg" className="rounded-full h-16 px-12 text-xl border-white/20 hover:bg-white/10 text-white">
                  {t('cta.contactSales')}
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
