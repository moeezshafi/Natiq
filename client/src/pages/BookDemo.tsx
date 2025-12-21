import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion } from "framer-motion";
import { 
  Calendar, Clock, Globe, Phone, CheckCircle2, 
  Shield, Mic, Users, Building2, Star, ArrowRight,
  Video, MessageCircle, Zap, Target
} from "lucide-react";
import { useEffect } from "react";

export default function BookDemo() {
  const { t, isRTL } = useLanguage();

  useEffect(() => {
    // Load Cal.com embed script
    const script = document.createElement('script');
    script.src = 'https://app.cal.com/embed/embed.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup script when component unmounts
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-black text-foreground overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 md:px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full opacity-50 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm font-medium backdrop-blur-md mb-8"
              whileHover={{ scale: 1.05, borderColor: "rgba(59, 130, 246, 0.5)" }}
            >
              <Video className="h-4 w-4 text-blue-400" />
              <span className="text-gray-300">{isRTL ? "عرض مباشر" : "Live Demo"}</span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold tracking-tight mb-6">
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
                {t('demo.title')}
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8 leading-relaxed">
              {t('demo.subtitle')}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Demo Booking Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Cal.com Booking Widget */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">{t('demo.bookDemo')}</h2>
                <p className="text-gray-400">
                  {isRTL 
                    ? "احجز عرضاً شخصياً مدته 30 دقيقة مع خبرائنا"
                    : "Book a personalized 30-minute demo with our experts"
                  }
                </p>
              </div>

              {/* Cal.com Embed */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-6 min-h-[600px]">
                <div 
                  data-cal-link="arabic-ai-voice-agent"
                  data-cal-config='{"layout":"month_view","theme":"dark"}'
                  style={{ width: '100%', height: '100%', overflow: 'scroll' }}
                >
                  {/* Fallback content while Cal.com loads */}
                  <div className="flex items-center justify-center h-96">
                    <div className="text-center">
                      <Calendar className="h-12 w-12 text-blue-400 mx-auto mb-4 animate-pulse" />
                      <p className="text-gray-400">
                        {isRTL ? "جاري تحميل التقويم..." : "Loading calendar..."}
                      </p>
                      <p className="text-sm text-gray-500 mt-2">
                        <a 
                          href="https://cal.com/arabic-ai-voice-agent" 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-blue-400 hover:text-blue-300 underline"
                        >
                          {isRTL ? "افتح في نافذة جديدة" : "Open in new window"}
                        </a>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Alternative Booking Options */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-white">
                  {isRTL ? "طرق أخرى للحجز" : "Alternative Booking Options"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <motion.a
                    href="https://cal.com/arabic-ai-voice-agent"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20 hover:border-blue-500/40 transition-all text-white"
                  >
                    <Calendar className="h-5 w-5 text-blue-400" />
                    <div>
                      <div className="font-medium">
                        {isRTL ? "احجز مباشرة" : "Book Directly"}
                      </div>
                      <div className="text-sm text-gray-400">cal.com</div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-blue-400 ml-auto" />
                  </motion.a>

                  <motion.a
                    href="mailto:demo@nabratiai.com?subject=Demo Request"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-3 p-4 rounded-xl bg-green-500/10 border border-green-500/20 hover:border-green-500/40 transition-all text-white"
                  >
                    <MessageCircle className="h-5 w-5 text-green-400" />
                    <div>
                      <div className="font-medium">
                        {isRTL ? "راسلنا" : "Email Us"}
                      </div>
                      <div className="text-sm text-gray-400">demo@nabratiai.com</div>
                    </div>
                    <ArrowRight className="h-4 w-4 text-green-400 ml-auto" />
                  </motion.a>
                </div>
              </div>
            </motion.div>

            {/* What to Expect */}
            <motion.div
              initial={{ opacity: 0, x: isRTL ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">{t('demo.whatToExpect')}</h2>
                <p className="text-gray-400">
                  {isRTL 
                    ? "عرض شخصي مدته 30 دقيقة مصمم خصيصاً لاحتياجات شركتك"
                    : "A personalized 30-minute demo tailored to your company's needs"
                  }
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Target,
                    title: t('demo.personalizedDemo'),
                    description: isRTL 
                      ? "عرض مخصص يركز على صناعتك واحتياجاتك المحددة"
                      : "Customized demo focused on your industry and specific needs",
                    color: "text-blue-400",
                    bgColor: "bg-blue-500/10"
                  },
                  {
                    icon: Video,
                    title: t('demo.liveDemo'),
                    description: isRTL 
                      ? "مشاهدة مباشرة لنبراتي AI وهو يتعامل مع السيناريوهات الحقيقية"
                      : "Live demonstration of NabratiAI handling real-world scenarios",
                    color: "text-green-400",
                    bgColor: "bg-green-500/10"
                  },
                  {
                    icon: MessageCircle,
                    title: t('demo.qAndA'),
                    description: isRTL 
                      ? "جلسة أسئلة وأجوبة مع خبرائنا التقنيين"
                      : "Q&A session with our technical experts",
                    color: "text-purple-400",
                    bgColor: "bg-purple-500/10"
                  },
                  {
                    icon: ArrowRight,
                    title: t('demo.nextSteps'),
                    description: isRTL 
                      ? "خطة واضحة للتنفيذ والبدء مع نبراتي AI"
                      : "Clear roadmap for implementation and getting started",
                    color: "text-amber-400",
                    bgColor: "bg-amber-500/10"
                  }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    whileHover={{ scale: 1.02, y: -5 }}
                    className={`p-6 rounded-2xl ${item.bgColor} border border-white/10 hover:border-white/20 transition-all`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center flex-shrink-0`}>
                        <item.icon className={`w-6 h-6 ${item.color}`} />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                        <p className="text-gray-400 text-sm">{item.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Trust Indicators */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-white">{isRTL ? "لماذا تثق بنا؟" : "Why Trust Us?"}</h3>
                <div className="grid grid-cols-2 gap-4">
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 text-center"
                  >
                    <Shield className="h-8 w-8 text-green-400 mx-auto mb-2" />
                    <div className="text-lg font-bold text-white">100%</div>
                    <p className="text-gray-400 text-xs">{isRTL ? "آمن" : "Secure"}</p>
                  </motion.div>
                  <motion.div 
                    whileHover={{ scale: 1.05 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 text-center"
                  >
                    <Star className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                    <div className="text-lg font-bold text-white">4.9/5</div>
                    <p className="text-gray-400 text-xs">{isRTL ? "تقييم" : "Rating"}</p>
                  </motion.div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20">
                <h4 className="text-white font-semibold mb-4">
                  {isRTL ? "تحتاج مساعدة؟" : "Need Help?"}
                </h4>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3 text-gray-300">
                    <Phone className="h-4 w-4 text-blue-400" />
                    <span>+966 53 123 5255</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Globe className="h-4 w-4 text-green-400" />
                    <span>demo@nabratiai.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-300">
                    <Clock className="h-4 w-4 text-purple-400" />
                    <span>{t('contact.sundayThursday')}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}