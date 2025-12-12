import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { BentoGrid, BentoGridItem } from "@/components/ui/bento-grid";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, BarChart3, ShieldCheck, Phone, Zap, Layers, Command, LineChart, PieChart, Activity } from "lucide-react";
import { Link } from "wouter";
import dashboardHero from "@assets/generated_images/high-end_dark_mode_saas_analytics_dashboard_ui_mockup.png";
import mobileMockup from "@assets/generated_images/mobile_app_version_of_the_analytics_dashboard.png";
import integrationsBg from "@assets/generated_images/abstract_connection_lines_for_integrations.png";
import metricsCard from "@assets/generated_images/close_up_of_financial_metrics_card_ui.png";

export default function Home() {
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
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium backdrop-blur-md mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-gray-300">The New Standard in Arabic AI</span>
            </div>

            <h1 className="text-6xl md:text-8xl font-display font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
              Unlock the power <br /> of data.
            </h1>
            
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Drive smarter decisions and faster growth with Natiq's intelligent Arabic voice agents. The complete platform for MENA businesses.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/book-demo">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white rounded-full h-14 px-8 text-lg font-medium shadow-[0_0_20px_rgba(37,99,235,0.3)] transition-all hover:scale-105">
                  Get Started Now
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="rounded-full h-14 px-8 text-lg bg-white/5 border-white/10 hover:bg-white/10 text-white backdrop-blur-sm">
                Book a Demo
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Dashboard Preview - "The Money Shot" */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="max-w-6xl mx-auto relative z-20"
        >
          <div className="relative rounded-xl border border-white/10 bg-black/50 backdrop-blur-xl shadow-2xl overflow-hidden group">
             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
             <img 
               src={dashboardHero} 
               alt="Natiq Dashboard" 
               className="w-full h-auto rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] transform transition-transform duration-700 group-hover:scale-[1.01]"
             />
             
             {/* Floating UI Elements for depth */}
             <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -right-12 top-20 w-64 hidden md:block z-20"
             >
                <img src={mobileMockup} alt="Mobile App" className="w-full rounded-[2rem] border-[4px] border-black shadow-2xl" />
             </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Metrics Section - Copying Capture11 style */}
      <section className="py-32 border-y border-white/5 bg-black relative">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-6 h-1 bg-green-500 rounded-full" />
            <span className="text-white font-medium">Metrics</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-display font-bold text-white mb-24 max-w-3xl">
            Delivering results for <br />
            Leading finance teams.
          </h2>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="border-l border-white/20 pl-8 relative group">
              <div className="absolute top-0 left-0 w-[1px] h-0 bg-gradient-to-b from-blue-500 to-transparent group-hover:h-full transition-all duration-700" />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-gray-300 mb-6">
                <Zap className="w-3 h-3" /> For fast paced startups
              </div>
              <h3 className="text-7xl font-display font-bold text-white mb-4 tracking-tighter">
                425<span className="text-gray-600">%</span>
              </h3>
              <p className="text-gray-400 leading-relaxed">
                boost in team productivity with automated expense tracking and approvals
              </p>
            </div>

            <div className="border-l border-white/20 pl-8 relative group">
              <div className="absolute top-0 left-0 w-[1px] h-0 bg-gradient-to-b from-blue-500 to-transparent group-hover:h-full transition-all duration-700 delay-100" />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-gray-300 mb-6">
                <Layers className="w-3 h-3" /> For multilocation business
              </div>
              <h3 className="text-7xl font-display font-bold text-white mb-4 tracking-tighter">
                68<span className="text-gray-600">%</span>
              </h3>
              <p className="text-gray-400 leading-relaxed">
                cost savings achieved by eliminating duplicate subscriptions and unused services
              </p>
            </div>

            <div className="border-l border-white/20 pl-8 relative group">
              <div className="absolute top-0 left-0 w-[1px] h-0 bg-gradient-to-b from-blue-500 to-transparent group-hover:h-full transition-all duration-700 delay-200" />
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs text-gray-300 mb-6">
                <Globe className="w-3 h-3" /> For global operations
              </div>
              <h3 className="text-7xl font-display font-bold text-white mb-4 tracking-tighter">
                0.5 <span className="text-gray-600 text-4xl">sec</span>
              </h3>
              <p className="text-gray-400 leading-relaxed">
                instant receipt processing and categorization with multi-currency support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Integrations - Capture10 style */}
      <section className="py-32 px-4 md:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-16">
            Integrate effortlessly <br />
            with your fav platforms.
          </h2>
          
          <div className="relative h-[400px] w-full flex items-center justify-center">
            {/* Using the generated abstract lines image as background for the connections */}
            <img 
              src={integrationsBg} 
              alt="Integrations" 
              className="absolute inset-0 w-full h-full object-contain opacity-60"
            />
            
            {/* Center Node */}
            <div className="relative z-20 w-24 h-24 bg-black border border-white/20 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(59,130,246,0.3)]">
               <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-600">N</span>
            </div>

            {/* Orbiting Icons (Simulated with positioning) */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-12 h-12 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center text-white text-xs">CRM</div>
            <div className="absolute top-1/4 left-1/3 w-12 h-12 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center text-white text-xs">Slack</div>
            <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-12 h-12 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center text-white text-xs">Zapier</div>
            <div className="absolute top-1/4 right-1/3 w-12 h-12 bg-zinc-900 border border-white/10 rounded-xl flex items-center justify-center text-white text-xs">Hub</div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid - Capture9 Style */}
      <section className="py-24 px-4 md:px-8 bg-black">
        <div className="max-w-7xl mx-auto">
          <BentoGrid className="md:auto-rows-[25rem]">
            {/* Card 1: Spending Summary */}
            <BentoGridItem
              className="bg-zinc-900/40 border-zinc-800 p-8 flex flex-col justify-between group"
              header={
                <div className="h-full w-full flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2">Stay organized, effortlessly.</h3>
                  <p className="text-gray-400 text-sm mb-6">Track expenses, approvals, budgets, and receipts in one place</p>
                  
                  {/* UI Mockup - Gauge */}
                  <div className="mt-auto bg-black border border-white/10 rounded-xl p-6 relative overflow-hidden">
                     <div className="flex justify-between items-center mb-6">
                        <span className="text-xs text-gray-400 uppercase tracking-wider">Spending Summary</span>
                        <span className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300">Last 30 Days</span>
                     </div>
                     <div className="relative h-32 flex items-end justify-center">
                        {/* Gauge Arc CSS */}
                        <div className="w-48 h-24 border-[12px] border-zinc-800 rounded-t-full border-b-0 absolute top-0" />
                        <div className="w-48 h-24 border-[12px] border-blue-500 rounded-t-full border-b-0 absolute top-0 border-r-transparent border-l-transparent transform -rotate-45" />
                        <div className="text-center mt-8">
                           <div className="text-xs text-gray-400 mb-1">SPEND</div>
                           <div className="text-2xl font-bold text-white">$1,800.00</div>
                        </div>
                     </div>
                  </div>
                </div>
              }
            />

            {/* Card 2: AI Insights */}
            <BentoGridItem
              className="bg-zinc-900/40 border-zinc-800 p-8 group"
              header={
                <div className="h-full w-full flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2">AI-Driven Insights</h3>
                  <p className="text-gray-400 text-sm mb-6">Let AI suggest budget allocations based on historic data</p>
                  
                  {/* UI Mockup - Credit Score */}
                  <div className="mt-auto bg-black border border-white/10 rounded-xl p-6">
                     <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-2">
                           <Activity className="w-4 h-4 text-gray-400" />
                           <span className="text-sm text-gray-300">Credit Score</span>
                        </div>
                        <span className="text-xs text-gray-500">Details</span>
                     </div>
                     <p className="text-sm text-gray-400 mb-2">Your credit score is <span className="text-white font-bold">710</span></p>
                     <div className="flex gap-1 h-8">
                        {[...Array(20)].map((_, i) => (
                           <div key={i} className={`flex-1 rounded-sm ${i < 14 ? 'bg-green-500' : 'bg-zinc-800'}`} />
                        ))}
                     </div>
                  </div>
                </div>
              }
            />

            {/* Card 3: Recent Transactions */}
            <BentoGridItem
              className="bg-zinc-900/40 border-zinc-800 p-8 group"
              header={
                <div className="h-full w-full flex flex-col">
                  <h3 className="text-xl font-bold text-white mb-2">Unlocking Financial Insights</h3>
                  <p className="text-gray-400 text-sm mb-6">Real-time tracking of every transaction</p>
                  
                  {/* UI Mockup - List */}
                  <div className="mt-auto bg-black border border-white/10 rounded-xl p-4 overflow-hidden">
                     <div className="flex gap-2 mb-4">
                        <div className="px-3 py-1 bg-white/10 rounded-full text-xs text-white">Incoming</div>
                        <div className="px-3 py-1 text-xs text-gray-500">Outgoing</div>
                     </div>
                     <div className="space-y-4">
                        <div className="flex justify-between items-center">
                           <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-500"><BarChart3 className="w-4 h-4" /></div>
                              <div>
                                 <div className="text-sm text-white font-medium">Salary Deposit</div>
                                 <div className="text-xs text-gray-500">Monthly salary</div>
                              </div>
                           </div>
                           <div className="text-sm text-white font-bold">$3,500.00</div>
                        </div>
                        <div className="flex justify-between items-center">
                           <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-500"><LineChart className="w-4 h-4" /></div>
                              <div>
                                 <div className="text-sm text-white font-medium">Stock Dividend</div>
                                 <div className="text-xs text-gray-500">Investment</div>
                              </div>
                           </div>
                           <div className="text-sm text-white font-bold">$846.14</div>
                        </div>
                     </div>
                  </div>
                </div>
              }
            />
          </BentoGrid>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 md:px-8 relative">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-8">
            Ready to upgrade?
          </h2>
          <p className="text-xl text-gray-400 mb-12">
            Join the fastest growing companies in MENA using Natiq.
          </p>
          <Link href="/book-demo">
            <Button size="lg" className="bg-white text-black hover:bg-gray-200 rounded-full h-16 px-12 text-xl font-bold">
              Get Started Now
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

// Helper icon component for metrics
function Globe({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}
