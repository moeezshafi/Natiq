import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { motion } from "framer-motion";
import { 
  Stethoscope, Building2, ShoppingBag, Hotel, GraduationCap, 
  Plane, Home as HomeIcon, Utensils, Shield, TrendingUp, 
  Clock, Users, CheckCircle2, ArrowRight
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { GlassCard } from "@/components/ui/floating-elements";
import { StatCard } from "@/components/ui/animated-counter";

const industries = [
  {
    title: "Healthcare",
    titleAr: "الرعاية الصحية",
    icon: Stethoscope,
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    description: "Transform patient care with AI-powered voice agents that streamline operations and improve accessibility.",
    descriptionAr: "حوّل رعاية المرضى مع وكلاء صوتيين مدعومين بالذكاء الاصطناعي",
    features: ["24/7 symptom assessment", "Appointment scheduling", "Medication reminders", "Post-care instructions", "Insurance verification", "Arabic medical terminology"],
    stats: { value: 60, label: "Cost Reduction", suffix: "%" },
    caseStudy: {
      company: "Cairo LifeCare Clinics",
      result: "80% reduction in no-shows",
      quote: "Natiq AI books medical consultations in perfect Egyptian Arabic while maintaining patient privacy."
    }
  },
  {
    title: "Financial Services",
    titleAr: "الخدمات المالية",
    icon: Building2,
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    description: "Secure, efficient, and personalized financial support with voice biometric authentication.",
    descriptionAr: "دعم مالي آمن وفعال ومخصص مع المصادقة الصوتية البيومترية",
    features: ["Account balance inquiries", "Fraud detection alerts", "Fund transfers", "Investment support", "Sharia compliance", "Voice biometrics"],
    stats: { value: 45, label: "Faster Resolution", suffix: "%" },
    caseStudy: {
      company: "Doha Islamic Finance",
      result: "95% faster Arabic query resolution",
      quote: "Security, Sharia compliance, and Arabic fluency were essential. Natiq AI exceeds all requirements."
    }
  },
  {
    title: "Retail",
    titleAr: "التجزئة",
    icon: ShoppingBag,
    color: "text-pink-400",
    bgColor: "bg-pink-500/10",
    description: "Enhance shopping experiences across physical and digital retail channels with personalized assistance.",
    descriptionAr: "عزز تجارب التسوق عبر قنوات البيع بالتجزئة المادية والرقمية",
    features: ["Order status tracking", "Product recommendations", "Return processing", "Stock availability", "Loyalty programs", "Personalized promotions"],
    stats: { value: 35, label: "Sales Increase", suffix: "%" },
    caseStudy: {
      company: "Casablanca Fashion Hub",
      result: "70% cost reduction in Arabic support",
      quote: "Natiq AI speaks Moroccan Darija perfectly and books styling consultations automatically."
    }
  },
  {
    title: "Hospitality",
    titleAr: "الضيافة",
    icon: Hotel,
    color: "text-orange-400",
    bgColor: "bg-orange-500/10",
    description: "Enhance guest experiences and streamline hotel operations with 24/7 concierge services.",
    descriptionAr: "عزز تجارب الضيوف وبسّط عمليات الفندق مع خدمات الكونسيرج على مدار الساعة",
    features: ["Room service orders", "Booking assistance", "Local recommendations", "Housekeeping requests", "Cultural hospitality", "Multi-dialect support"],
    stats: { value: 40, label: "Guest Satisfaction", suffix: "%" },
    caseStudy: {
      company: "Riyadh Authentic Cuisine",
      result: "400% reservation capacity increase",
      quote: "The AI handles all our Arabic reservations perfectly - from Najdi to Hijazi dialects."
    }
  },
  {
    title: "Education",
    titleAr: "التعليم",
    icon: GraduationCap,
    color: "text-yellow-400",
    bgColor: "bg-yellow-500/10",
    description: "Support students and streamline administrative tasks with intelligent voice assistance.",
    descriptionAr: "ادعم الطلاب وبسّط المهام الإدارية مع المساعدة الصوتية الذكية",
    features: ["Course registration", "Grade inquiries", "Campus navigation", "Financial aid guidance", "Multilingual support", "Emergency notifications"],
    stats: { value: 65, label: "Query Resolution", suffix: "%" },
    caseStudy: {
      company: "Metropolitan University",
      result: "$1.8M annual cost savings",
      quote: "24/7 student support coverage across all departments with multilingual support for international students."
    }
  },
  {
    title: "Travel & Tourism",
    titleAr: "السفر والسياحة",
    icon: Plane,
    color: "text-sky-400",
    bgColor: "bg-sky-500/10",
    description: "Streamline bookings and provide 24/7 travel assistance throughout the journey.",
    descriptionAr: "بسّط الحجوزات وقدم مساعدة سفر على مدار الساعة طوال الرحلة",
    features: ["Flight reservations", "Itinerary management", "Emergency assistance", "Language translation", "Local recommendations", "Weather updates"],
    stats: { value: 55, label: "Booking Efficiency", suffix: "%" },
    caseStudy: {
      company: "Global Travel Agency",
      result: "65% faster booking process",
      quote: "Handling bookings and customer service across global operations, serving millions of travelers annually."
    }
  },
  {
    title: "Real Estate",
    titleAr: "العقارات",
    icon: HomeIcon,
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    description: "Revolutionize property management and sales with intelligent inquiry handling.",
    descriptionAr: "أحدث ثورة في إدارة العقارات والمبيعات مع التعامل الذكي مع الاستفسارات",
    features: ["Viewing scheduling", "Maintenance requests", "Property information", "Tenant communication", "Market analysis", "Document management"],
    stats: { value: 50, label: "Faster Response", suffix: "%" },
    caseStudy: {
      company: "Beirut Premium Properties",
      result: "250% increase in qualified viewings",
      quote: "Our AI agent handles property inquiries in Lebanese Arabic beautifully and schedules viewings automatically."
    }
  },
  {
    title: "Restaurants",
    titleAr: "المطاعم",
    icon: Utensils,
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    description: "Streamline ordering, enhance customer service, and optimize kitchen operations.",
    descriptionAr: "بسّط الطلبات وعزز خدمة العملاء وحسّن عمليات المطبخ",
    features: ["24/7 phone orders", "Table reservations", "Menu information", "Delivery dispatch", "Dietary restrictions", "Upselling suggestions"],
    stats: { value: 45, label: "Order Processing", suffix: "%" },
    caseStudy: {
      company: "Urban Dining Group",
      result: "65% reduction in wait times",
      quote: "Successfully handled 500,000+ orders monthly across all locations with intelligent upselling."
    }
  }
];

export default function UseCases() {
  return (
    <div className="min-h-screen bg-black text-foreground overflow-x-hidden">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-blue-600/10 blur-[150px] rounded-full opacity-50 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium backdrop-blur-md mb-8">
              <span className="text-gray-300">حلول مخصصة لكل صناعة</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-white">
              Industry Solutions
              <br />
              <span className="text-gray-500">حلول الصناعات</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto">
              Explore how Natiq's AI voice agents are revolutionizing different industries 
              with tailored Arabic solutions across the MENA region.
            </p>
          </motion.div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
            <StatCard value={8} suffix="+" label="Industries Served" icon={<Building2 className="h-6 w-6" />} delay={0} />
            <StatCard value={500} suffix="K+" label="Calls Handled Daily" icon={<Users className="h-6 w-6" />} delay={0.1} />
            <StatCard value={92} suffix="%" label="Resolution Rate" icon={<CheckCircle2 className="h-6 w-6" />} delay={0.2} />
            <StatCard value={24} suffix="/7" label="Availability" icon={<Clock className="h-6 w-6" />} delay={0.3} />
          </div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {industries.map((industry, index) => (
              <motion.div
                key={industry.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard className="h-full group hover:border-white/10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`p-4 rounded-2xl ${industry.bgColor}`}>
                      <industry.icon className={`w-8 h-8 ${industry.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-1">{industry.title}</h3>
                      <p className="text-gray-500 text-sm">{industry.titleAr}</p>
                    </div>
                    <div className="text-right">
                      <div className={`text-3xl font-bold ${industry.color}`}>
                        {industry.stats.value}{industry.stats.suffix}
                      </div>
                      <div className="text-gray-500 text-xs">{industry.stats.label}</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-400 mb-6">{industry.description}</p>
                  
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {industry.features.map((feature) => (
                      <div key={feature} className="flex items-center text-sm text-gray-400">
                        <CheckCircle2 className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  
                  {/* Case Study Preview */}
                  <div className="border-t border-white/5 pt-6">
                    <div className="flex items-center gap-2 mb-2">
                      <TrendingUp className="w-4 h-4 text-green-400" />
                      <span className="text-green-400 text-sm font-medium">{industry.caseStudy.result}</span>
                    </div>
                    <p className="text-gray-500 text-sm italic">"{industry.caseStudy.quote}"</p>
                    <p className="text-gray-600 text-xs mt-2">— {industry.caseStudy.company}</p>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-4 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10" />
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[150px]" />
        </div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Ready to Transform Your Industry?
              <br />
              <span className="text-gray-500">هل أنت مستعد لتحويل صناعتك؟</span>
            </h2>
            <p className="text-xl text-gray-400 mb-10">
              Discover how Natiq AI can revolutionize your business operations and customer experience.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/book-demo">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-500 text-white rounded-full h-14 px-8 text-lg font-medium shadow-lg shadow-blue-500/25">
                  Request Demo
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="rounded-full h-14 px-8 text-lg border-white/10 hover:bg-white/5">
                Contact Sales
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
