import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Translation keys
const translations = {
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.useCases': 'حالات الاستخدام',
    'nav.contact': 'تواصل معنا',
    'nav.bookDemo': 'احجز عرض',
    
    // Hero Section
    'hero.badge': 'صنع في السعودية',
    'hero.title': 'نبراتي AI: ثورة في المحادثات التجارية العربية',
    'hero.subtitle': 'حوّل تجربة عملائك السعوديين مع تفاعلات صوتية ذكية وطبيعية باللغة العربية. ذكاءنا الاصطناعي يتحدث لغة عملائك، يفهم ثقافتهم، ويحجز المواعيد تلقائياً - متاح 24/7 بجميع اللهجات السعودية.',
    'hero.phoneInput': 'جرب الذكاء الاصطناعي العربي - سنتصل بك فوراً',
    'hero.phonePlaceholder': 'أدخل رقمك (مثال: 0501234567)',
    'hero.callMe': 'اتصل بي',
    'hero.getStarted': 'ابدأ الآن',
    'hero.watchDemo': 'شاهد العرض',
    'hero.instantResponse': 'استجابة فورية',
    'hero.secure': 'آمن ومشفر',
    'hero.allDialects': 'جميع اللهجات السعودية',
    
    // Stats
    'stats.speakers': 'متحدث عربي في السعودية',
    'stats.conversion': 'معدل تحويل المواعيد',
    'stats.accuracy': 'دقة اللهجة السعودية',
    'stats.dialects': 'لهجات سعودية',
    
    // Challenge Section
    'challenge.title': 'تحدي المبيعات العربية',
    'challenge.subtitle': 'فرصة السوق السعودي 2.8 تريليون ريال',
    'challenge.marketReality': 'واقع السوق السعودي',
    'challenge.painPoints': 'نقاط الألم',
    'challenge.stat1': 'العملاء السعوديون يفضلون التواصل بالعربية',
    'challenge.stat2': 'المكالمات التجارية تفشل بسبب حواجز اللغة',
    'challenge.stat3': 'العملاء المؤهلون لا يحصلون على مواعيد',
    'challenge.pain1': 'تأهيل العملاء يدوياً يضيع 60% من وقت المبيعات',
    'challenge.pain2': 'حواجز اللغة تقلل التحويل بنسبة 45%',
    'challenge.pain3': 'توسيع عمليات المبيعات العربية مكلف',
    'challenge.pain4': 'تجربة عملاء غير متسقة عبر المناطق',
    
    // Solution Section
    'solution.title': 'حل نبراتي AI',
    'solution.subtitle': 'أتمتة المبيعات العربية الكاملة مع حجز المواعيد',
    'solution.nativeAI': 'ذكاء اصطناعي عربي أصيل',
    'solution.nativeAIDesc': 'تمييز اللهجات الطبيعي',
    'solution.automatedCalling': 'اتصال تلقائي',
    'solution.automatedCallingDesc': 'آلاف المكالمات يومياً',
    'solution.leadQualification': 'تأهيل العملاء',
    'solution.leadQualificationDesc': 'تقييم بالذكاء الاصطناعي',
    'solution.meetingBooking': 'حجز المواعيد',
    'solution.meetingBookingDesc': 'مزامنة تلقائية للتقويم',
    'solution.analytics': 'تحليلات فورية',
    'solution.analyticsDesc': 'رؤى الأداء',
    'solution.integration': 'تكامل المؤسسات',
    'solution.integrationDesc': 'متوافق مع CRM و SIP',
    
    // How it Works
    'howItWorks.title': 'كيف يعمل نبراتي AI',
    'howItWorks.subtitle': 'وكلاء الصوت العربي بالذكاء الاصطناعي يوفرون دعماً سلساً للعملاء السعوديين',
    'howItWorks.step1Title': 'طلب اتصال عربي',
    'howItWorks.step1Desc': 'العميل يبدأ التواصل باللهجة السعودية المفضلة لديه',
    'howItWorks.step2Title': 'استجابة الوكيل الذكي',
    'howItWorks.step2Desc': 'الذكاء الاصطناعي العربي المتقدم يعالج السياق الثقافي والقصد',
    'howItWorks.step3Title': 'حل الاستفسار والحجز',
    'howItWorks.step3Desc': 'يحل الاستفسارات ويحجز المواعيد تلقائياً',
    'howItWorks.instantConnection': 'اتصال فوري',
    'howItWorks.saudiDialects': '10+ لهجات سعودية',
    'howItWorks.available247': 'متاح 24/7',
    'howItWorks.naturalConversation': 'محادثة طبيعية',
    'howItWorks.culturalRecognition': 'تمييز ثقافي',
    'howItWorks.saudiContext': 'سياق سعودي',
    'howItWorks.quickResolution': 'حل سريع',
    'howItWorks.smartEscalation': 'تصعيد ذكي',
    'howItWorks.autoBooking': 'حجز تلقائي',
    
    // Stats Section
    'stats.queriesResolved': 'الاستفسارات تُحل تلقائياً',
    'stats.responseTime': 'وقت الاستجابة',
    'stats.meetingIncrease': 'زيادة حجز المواعيد',
    'stats.firstContactResolution': 'حل المشكلة من أول اتصال',
    'stats.arabicSupport': 'دعم عربي متاح',
    'stats.speakersServed': 'متحدث عربي سعودي',
    
    // Transform Section
    'transform.title': 'حوّل تجربة عملائك العربية',
    'transform.subtitle': 'نبراتي AI يتعامل مع آلاف التفاعلات العربية للعملاء في وقت واحد',
    
    // Workflow Steps
    'workflow.lead': 'عميل محتمل',
    'workflow.call': 'اتصال',
    'workflow.qualification': 'تأهيل',
    'workflow.booking': 'حجز',
    'workflow.handoff': 'تسليم',
    
    // Testimonials
    'testimonial1.name': 'أحمد الراشد',
    'testimonial1.role': 'الرئيس التنفيذي',
    'testimonial1.company': 'حلول التقنية الرياض',
    'testimonial1.quote': 'نبراتي AI أحدث ثورة في دعم العملاء العربي لدينا. معدل حجز المواعيد زاد بنسبة 500%',
    'testimonial1.metric': '500%',
    'testimonial1.metricLabel': 'زيادة حجز المواعيد',
    
    'testimonial2.name': 'خالد المنصوري',
    'testimonial2.role': 'مدير العمليات',
    'testimonial2.company': 'المطاعم الأصيلة جدة',
    'testimonial2.quote': 'الذكاء الاصطناعي يتعامل مع جميع حجوزاتنا العربية بشكل مثالي - من اللهجة النجدية إلى الحجازية',
    'testimonial2.metric': '400%',
    'testimonial2.metricLabel': 'زيادة سعة الحجز',
    
    'testimonial3.name': 'د. فاطمة الشريف',
    'testimonial3.role': 'المديرة الطبية',
    'testimonial3.company': 'عيادات الرعاية الدمام',
    'testimonial3.quote': 'نبراتي AI يحجز الاستشارات الطبية باللهجة السعودية المثالية. انخفضت حالات عدم الحضور بنسبة 80%',
    'testimonial3.metric': '80%',
    'testimonial3.metricLabel': 'انخفاض عدم الحضور',
    
    // FAQ Questions and Answers
    'faq.q1': 'كيف يتعامل نبراتي AI مع اللهجات السعودية المختلفة؟',
    'faq.a1': 'نبراتي AI يدعم 10+ لهجات سعودية بما في ذلك النجدية والحجازية والشرقية والجنوبية. ذكاءنا الاصطناعي يكتشف ويتكيف تلقائياً مع لهجة كل عميل للمحادثات الطبيعية',
    'faq.q2': 'هل يمكن لنبراتي AI التكامل مع نظام CRM الحالي لدينا؟',
    'faq.a2': 'نعم، نبراتي AI يتكامل بسلاسة مع أنظمة CRM الشائعة مثل Salesforce وHubSpot والمنصات السعودية الإقليمية. كما ندعم تكاملات API المخصصة',
    'faq.q3': 'ما هو الجدول الزمني النموذجي للتنفيذ؟',
    'faq.a3': 'معظم الشركات السعودية تصبح جاهزة للعمل خلال 2-4 أسابيع. فريقنا يتولى الإعداد والتدريب والتكامل مع أنظمتك الحالية',
    'faq.q4': 'كيف تعمل ميزة حجز المواعيد؟',
    'faq.a4': 'نبراتي AI يؤهل العملاء تلقائياً أثناء المكالمات ويحجز المواعيد مباشرة في تقويم فريقك. يتعامل مع اختلافات المناطق الزمنية ويرسل تأكيدات بالعربية',
    'faq.q5': 'هل بياناتي آمنة مع نبراتي AI؟',
    'faq.a5': 'بالطبع. نحن متوافقون تماماً مع قوانين حماية البيانات السعودية والدولية. جميع المحادثات مشفرة، ونقدم خيارات إقامة البيانات في المملكة',
    
    // Industry Names
    'industry.healthcare': 'الرعاية الصحية',
    'industry.financial': 'الخدمات المالية',
    'industry.retail': 'التجزئة',
    'industry.hospitality': 'الضيافة',
    'industry.realEstate': 'العقارات',
    'industry.ecommerce': 'التجارة الإلكترونية',
    'industry.saasStartups': 'شركات البرمجيات الناشئة',
    'industry.techInnovators': 'المبتكرون التقنيون',
    'industry.marketing': 'التسويق',
    'industry.creativeStudios': 'الاستوديوهات الإبداعية',
    
    // Industry Stats
    'industryStats.costReduction': 'تقليل التكلفة',
    'industryStats.fasterService': 'خدمة أسرع',
    'industryStats.salesIncrease': 'زيادة المبيعات',
    'industryStats.efficiencyGain': 'زيادة الكفاءة',
    'industryStats.leadConversion': 'تحويل العملاء المحتملين',
    
    // Case Studies
    'caseStudy.metropolitanHealthcare': 'مستشفى العاصمة الطبي',
    'caseStudy.hospitalsNetwork': 'شبكة من 12 مستشفى',
    'caseStudy.globalFinanceBank': 'بنك التمويل العالمي',
    'caseStudy.customers': 'عميل+',
    'caseStudy.waitTimeReduction': 'تقليل وقت الانتظار',
    'caseStudy.annualSavings': 'وفورات سنوية',
    'caseStudy.supportCostCut': 'تقليل تكلفة الدعم',
    'caseStudy.fraudReduction': 'تقليل الاحتيال',
    'caseStudy.automatedScheduling': 'أتمتة 80% من جدولة المواعيد عبر شبكتهم مع دعم عربي على مدار الساعة',
    'caseStudy.voiceBiometric': 'مصادقة صوتية بيومترية مع كشف الاحتيال في الوقت الفعلي للخدمات المصرفية العربية',
    
    // Integration Section
    'integration.seamlessIntegration': 'تكامل سلس',
    'integration.title': 'تكامل سهل مع منصاتك المفضلة',
    'integration.subtitle': 'اربط نبراتي AI مع أدواتك وسير العمل الحالي في دقائق',
    'integration.seamlessAutomation': 'أتمتة سلسة',
    'integration.realTimeSync': 'مزامنة في الوقت الفعلي',
    'integration.secureScalable': 'آمن وقابل للتوسع',
    'integration.plugAndPlay': 'إعداد سهل وسريع',
    
    // Premium Features Section
    'premiumFeatures.title': 'ميزات متميزة',
    'premiumFeatures.arabicFirstAI': 'تقنية الذكاء الاصطناعي العربي الأولى',
    'premiumFeatures.menaBusiness': 'مصمم خصيصاً للشركات في منطقة الشرق الأوسط وشمال أفريقيا',
    'premiumFeatures.brandElevation': 'رفع مستوى العلامة التجارية',
    'premiumFeatures.distinguishYourself': 'ميز نفسك',
    'premiumFeatures.elevateYourBrand': 'ارفع مستوى علامتك التجارية بالذكاء الاصطناعي العربي المتميز وتواصل مع العملاء المميزين في منطقة الشرق الأوسط',
    'premiumFeatures.enterpriseInsights': 'رؤى المؤسسات',
    'premiumFeatures.workflowOptimization': 'أتمت كل شيء من تحسين سير العمل إلى تحليل المشاعر في الوقت الفعلي ومراقبة السوق',
    'premiumFeatures.yourBrand': 'علامتك التجارية',
    'premiumFeatures.realTimeAnalytics': 'تحليلات في الوقت الفعلي',
    'premiumFeatures.nativeArabicAI': 'ذكاء اصطناعي عربي أصيل',
    'premiumFeatures.deepCultural': 'معالجة لغوية طبيعية متقدمة مع فهم ثقافي عميق عبر جميع مناطق الشرق الأوسط وشمال أفريقيا',
    'premiumFeatures.multiDialectSupport': 'دعم متعدد اللهجات',
    'premiumFeatures.seamlessCommunication': 'تواصل سلس عبر جميع اللهجات العربية',
    'premiumFeatures.meetingAnalytics': 'تحليلات المواعيد',
    'premiumFeatures.deepInsights': 'رؤى عميقة حول أنماط الحجز ومعدلات التحويل',
    'premiumFeatures.weeklyPerformance': 'الأداء الأسبوعي',
    
    // Industry Solutions Section
    'industrySolutions.title': 'حلول الصناعات',
    'industrySolutions.transformingEveryIndustry': 'تحويل كل صناعة',
    'industrySolutions.subtitle': 'وكلاء الصوت بالذكاء الاصطناعي يحدثون ثورة في الصناعات المختلفة بحلول عربية مخصصة',
    
    // Testimonials
    'testimonials.title': 'قصص نجاح سعودية',
    'testimonials.subtitle': 'استمع من الشركات السعودية التي تحول خدمة عملائها',
    
    // FAQ
    'faq.title': 'الأسئلة المتكررة',
    'faq.subtitle': 'اعثر على إجابات حول منصة نبراتي AI للوكيل الصوتي العربي',
    
    // CTA
    'cta.title': 'جاهز لتجربة نبراتي AI؟',
    'cta.subtitle': 'فريق الدعم السعودي لدينا هنا لمساعدتك 24/7',
    'cta.scheduleDemo': 'احجز عرض عربي',
    'cta.contactSales': 'تواصل مع المبيعات',
    
    // Footer
    'footer.description': 'منصة الذكاء الاصطناعي الرائدة في السعودية لأتمتة المبيعات والمحادثات العربية',
    'footer.madeInSaudi': 'صنع في السعودية',
    'footer.platform': 'المنصة',
    'footer.company': 'الشركة',
    'footer.contact': 'التواصل',
    'footer.aboutUs': 'من نحن',
    'footer.careers': 'الوظائف',
    'footer.press': 'الأخبار',
    'footer.outboundCalls': 'المكالمات الصادرة',
    'footer.inboundCalls': 'المكالمات الواردة',
    'footer.riyadhSaudi': 'الرياض، المملكة العربية السعودية',
    'footer.allRightsReserved': 'جميع الحقوق محفوظة',
    'footer.privacyPolicy': 'سياسة الخصوصية',
    'footer.termsOfService': 'شروط الخدمة',
    'footer.security': 'الأمان',
    
    // Use Cases Page
    'useCases.title': 'حالات الاستخدام',
    'useCases.subtitle': 'اكتشف كيف تحول نبراتي AI الصناعات المختلفة بحلول عربية مخصصة',
    'useCases.healthcare': 'الرعاية الصحية',
    'useCases.financial': 'الخدمات المالية',
    'useCases.retail': 'التجزئة',
    'useCases.hospitality': 'الضيافة',
    'useCases.realEstate': 'العقارات',
    
    // Contact Page
    'contact.title': 'تواصل معنا',
    'contact.subtitle': 'فريقنا السعودي جاهز لمساعدتك في رحلة الذكاء الاصطناعي',
    'contact.getInTouch': 'تواصل معنا',
    'contact.name': 'الاسم',
    'contact.email': 'البريد الإلكتروني',
    'contact.phone': 'رقم الهاتف',
    'contact.company': 'الشركة',
    'contact.message': 'الرسالة',
    'contact.send': 'إرسال',
    'contact.officeHours': 'ساعات العمل',
    'contact.sundayThursday': 'الأحد - الخميس: 9:00 ص - 6:00 م',
    'contact.responseTime': 'وقت الاستجابة',
    'contact.within24Hours': 'خلال 24 ساعة',
    
    // Demo Page
    'demo.title': 'احجز عرض مجاني',
    'demo.subtitle': 'شاهد كيف يمكن لنبراتي AI تحويل خدمة العملاء لديك',
    'demo.selectTime': 'اختر الوقت المناسب',
    'demo.personalInfo': 'المعلومات الشخصية',
    'demo.companyInfo': 'معلومات الشركة',
    'demo.industry': 'الصناعة',
    'demo.employees': 'عدد الموظفين',
    'demo.currentSolution': 'الحل الحالي',
    'demo.goals': 'أهدافك',
    'demo.bookDemo': 'احجز العرض',
    'demo.whatToExpect': 'ماذا تتوقع',
    'demo.personalizedDemo': 'عرض شخصي مخصص',
    'demo.liveDemo': 'عرض مباشر للمنصة',
    'demo.qAndA': 'جلسة أسئلة وأجوبة',
    'demo.nextSteps': 'الخطوات التالية',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.useCases': 'Use Cases',
    'nav.contact': 'Contact',
    'nav.bookDemo': 'Book Demo',
    
    // Hero Section
    'hero.badge': 'Made in Saudi Arabia',
    'hero.title': 'NabratiAI: Revolutionizing Arabic Sales Conversations',
    'hero.subtitle': 'Transform your Saudi customer experience with intelligent, human-like Arabic voice interactions. Our AI speaks your customers\' language, understands their culture, and books meetings automatically - available 24/7 across all Saudi dialects.',
    'hero.phoneInput': 'Experience Arabic AI - We\'ll call you instantly',
    'hero.phonePlaceholder': 'Enter your number (e.g. 0501234567)',
    'hero.callMe': 'Call Me',
    'hero.getStarted': 'Get Started Now',
    'hero.watchDemo': 'Watch Demo',
    'hero.instantResponse': 'Instant Response',
    'hero.secure': 'Secure & Encrypted',
    'hero.allDialects': 'All Saudi Dialects',
    
    // Stats
    'stats.speakers': 'Saudi Arabic Speakers Served',
    'stats.conversion': 'Meeting Conversion Rate',
    'stats.accuracy': 'Saudi Dialect Accuracy',
    'stats.dialects': 'Saudi Dialects',
    
    // Challenge Section
    'challenge.title': 'The Arabic Sales Challenge',
    'challenge.subtitle': '$750 Billion Saudi Market Opportunity',
    'challenge.marketReality': 'Saudi Market Reality',
    'challenge.painPoints': 'Pain Points',
    'challenge.stat1': 'Saudi customers prefer Arabic communication',
    'challenge.stat2': 'Sales calls fail due to language barriers',
    'challenge.stat3': 'Qualified leads never get scheduled meetings',
    'challenge.pain1': 'Manual lead qualification wastes 60% of sales time',
    'challenge.pain2': 'Language barriers reduce conversion by 45%',
    'challenge.pain3': 'Scaling Arabic sales operations is expensive',
    'challenge.pain4': 'Inconsistent customer experience across regions',
    
    // Solution Section
    'solution.title': 'The NabratiAI Solution',
    'solution.subtitle': 'Complete Arabic Sales Automation with Meeting Booking',
    'solution.nativeAI': 'Native Arabic AI',
    'solution.nativeAIDesc': 'Natural dialect recognition',
    'solution.automatedCalling': 'Automated Calling',
    'solution.automatedCallingDesc': 'Thousands of calls daily',
    'solution.leadQualification': 'Lead Qualification',
    'solution.leadQualificationDesc': 'AI-powered scoring',
    'solution.meetingBooking': 'Meeting Booking',
    'solution.meetingBookingDesc': 'Auto calendar sync',
    'solution.analytics': 'Real-time Analytics',
    'solution.analyticsDesc': 'Performance insights',
    'solution.integration': 'Enterprise Integration',
    'solution.integrationDesc': 'CRM & SIP compatible',
    
    // How it Works
    'howItWorks.title': 'How NabratiAI Works',
    'howItWorks.subtitle': 'Our Arabic AI Voice Agents provide seamless Saudi customer support',
    'howItWorks.step1Title': 'Arabic Call Request',
    'howItWorks.step1Desc': 'Customer initiates contact in their preferred Saudi dialect',
    'howItWorks.step2Title': 'AI Agent Responds',
    'howItWorks.step2Desc': 'Advanced Arabic AI processes cultural context and intent',
    'howItWorks.step3Title': 'Query Resolution & Booking',
    'howItWorks.step3Desc': 'Resolves queries and automatically books meetings',
    'howItWorks.instantConnection': 'Instant connection',
    'howItWorks.saudiDialects': '10+ Saudi dialects',
    'howItWorks.available247': '24/7 availability',
    'howItWorks.naturalConversation': 'Natural conversation',
    'howItWorks.culturalRecognition': 'Cultural recognition',
    'howItWorks.saudiContext': 'Saudi context',
    'howItWorks.quickResolution': 'Quick resolution',
    'howItWorks.smartEscalation': 'Smart escalation',
    'howItWorks.autoBooking': 'Auto booking',
    
    // Stats Section
    'stats.queriesResolved': 'Queries Resolved Automatically',
    'stats.responseTime': 'Response Time',
    'stats.meetingIncrease': 'Meeting Booking Increase',
    'stats.firstContactResolution': 'First Contact Resolution',
    'stats.arabicSupport': 'Arabic Support Availability',
    'stats.speakersServed': 'Saudi Arabic Speakers Served',
    
    // Transform Section
    'transform.title': 'Transform Your Arabic Customer Experience',
    'transform.subtitle': 'NabratiAI handles thousands of Arabic customer interactions simultaneously',
    
    // Workflow Steps
    'workflow.lead': 'Lead',
    'workflow.call': 'Call',
    'workflow.qualification': 'Qualification',
    'workflow.booking': 'Booking',
    'workflow.handoff': 'Handoff',
    
    // Testimonials
    'testimonial1.name': 'Ahmed Al-Rashid',
    'testimonial1.role': 'CEO & Founder',
    'testimonial1.company': 'Riyadh Tech Solutions',
    'testimonial1.quote': 'NabratiAI revolutionized our Arabic customer support. Meeting booking rate increased by 500%',
    'testimonial1.metric': '500%',
    'testimonial1.metricLabel': 'Meeting booking increase',
    
    'testimonial2.name': 'Khalid Al-Mansouri',
    'testimonial2.role': 'Operations Director',
    'testimonial2.company': 'Jeddah Authentic Cuisine',
    'testimonial2.quote': 'The AI handles all our Arabic reservations perfectly - from Najdi to Hijazi dialects',
    'testimonial2.metric': '400%',
    'testimonial2.metricLabel': 'Reservation capacity increase',
    
    'testimonial3.name': 'Dr. Fatima El-Sharif',
    'testimonial3.role': 'Medical Director',
    'testimonial3.company': 'Dammam LifeCare Clinics',
    'testimonial3.quote': 'NabratiAI books medical consultations in perfect Saudi Arabic. No-shows dropped by 80%',
    'testimonial3.metric': '80%',
    'testimonial3.metricLabel': 'Reduction in no-shows',
    
    // FAQ Questions and Answers
    'faq.q1': 'How does NabratiAI handle different Saudi dialects?',
    'faq.a1': 'NabratiAI supports 10+ Saudi dialects including Najdi, Hijazi, Eastern, and Southern. Our AI automatically detects and adapts to each customer\'s dialect for natural conversations',
    'faq.q2': 'Can NabratiAI integrate with our existing CRM?',
    'faq.a2': 'Yes, NabratiAI seamlessly integrates with popular CRM systems like Salesforce, HubSpot, and regional Saudi platforms. We also support custom API integrations',
    'faq.q3': 'What\'s the typical implementation timeline?',
    'faq.a3': 'Most Saudi businesses are up and running within 2-4 weeks. Our team handles the setup, training, and integration with your existing systems',
    'faq.q4': 'How does the meeting booking feature work?',
    'faq.a4': 'NabratiAI automatically qualifies leads during calls and books meetings directly into your team\'s calendar. It handles time zone differences and sends confirmations in Arabic',
    'faq.q5': 'Is my data secure with NabratiAI?',
    'faq.a5': 'Absolutely. We\'re fully compliant with Saudi and international data protection laws. All conversations are encrypted, and we offer data residency options in the Kingdom',
    
    // Industry Names
    'industry.healthcare': 'Healthcare',
    'industry.financial': 'Financial Services',
    'industry.retail': 'Retail',
    'industry.hospitality': 'Hospitality',
    'industry.realEstate': 'Real Estate',
    'industry.ecommerce': 'E-commerce',
    'industry.saasStartups': 'SAAS Startups',
    'industry.techInnovators': 'Tech Innovators',
    'industry.marketing': 'Marketing',
    'industry.creativeStudios': 'Creative Studios',
    
    // Industry Stats
    'industryStats.costReduction': 'Cost Reduction',
    'industryStats.fasterService': 'Faster Service',
    'industryStats.salesIncrease': 'Sales Increase',
    'industryStats.efficiencyGain': 'Efficiency Gain',
    'industryStats.leadConversion': 'Lead Conversion',
    
    // Case Studies
    'caseStudy.metropolitanHealthcare': 'Metropolitan Healthcare',
    'caseStudy.hospitalsNetwork': '12 Hospitals Network',
    'caseStudy.globalFinanceBank': 'Global Finance Bank',
    'caseStudy.customers': '5M+ Customers',
    'caseStudy.waitTimeReduction': 'Wait Time Reduction',
    'caseStudy.annualSavings': 'Annual Savings',
    'caseStudy.supportCostCut': 'Support Cost Cut',
    'caseStudy.fraudReduction': 'Fraud Reduction',
    'caseStudy.automatedScheduling': 'Automated 80% of appointment scheduling across their network with 24/7 Arabic support',
    'caseStudy.voiceBiometric': 'Voice biometric authentication with real-time fraud detection for Arabic banking',
    
    // Integration Section
    'integration.seamlessIntegration': 'Seamless Integration',
    'integration.title': 'Integrate effortlessly with your favorite platforms',
    'integration.subtitle': 'Connect NATIQ AI with your existing tools and workflows in minutes',
    'integration.seamlessAutomation': 'Seamless automation',
    'integration.realTimeSync': 'Real-Time sync',
    'integration.secureScalable': 'Secure and scalable',
    'integration.plugAndPlay': 'Plug and play setup',
    
    // Premium Features Section
    'premiumFeatures.title': 'Premium Features',
    'premiumFeatures.arabicFirstAI': 'Arabic-First AI Technology',
    'premiumFeatures.menaBusiness': 'Designed specifically for MENA businesses',
    'premiumFeatures.brandElevation': 'Brand Elevation',
    'premiumFeatures.distinguishYourself': 'Distinguish yourself',
    'premiumFeatures.elevateYourBrand': 'Elevate your brand with premium Arabic AI and connect with top-tier MENA customers',
    'premiumFeatures.enterpriseInsights': 'Enterprise Insights',
    'premiumFeatures.workflowOptimization': 'Automate everything from workflow optimization to real-time sentiment analysis and market monitoring',
    'premiumFeatures.yourBrand': 'Your Brand',
    'premiumFeatures.realTimeAnalytics': 'Real-time analytics',
    'premiumFeatures.nativeArabicAI': 'Native Arabic AI',
    'premiumFeatures.deepCultural': 'Advanced NLP with deep cultural understanding across all MENA regions',
    'premiumFeatures.multiDialectSupport': 'Multi-Dialect Support',
    'premiumFeatures.seamlessCommunication': 'Seamless communication across all Arabic dialects',
    'premiumFeatures.meetingAnalytics': 'Meeting Analytics',
    'premiumFeatures.deepInsights': 'Deep insights into booking patterns and conversion rates',
    'premiumFeatures.weeklyPerformance': 'Weekly Performance',
    
    // Industry Solutions Section
    'industrySolutions.title': 'Industry Solutions',
    'industrySolutions.transformingEveryIndustry': 'Transforming Every Industry',
    'industrySolutions.subtitle': 'AI voice agents revolutionizing different industries with tailored Arabic solutions',
    
    // Testimonials
    'testimonials.title': 'Saudi Success Stories',
    'testimonials.subtitle': 'Hear from Saudi businesses transforming their customer service',
    
    // FAQ
    'faq.title': 'Frequently Asked Questions',
    'faq.subtitle': 'Find answers about NabratiAI Arabic Voice Agent platform',
    
    // CTA
    'cta.title': 'Ready to experience NabratiAI?',
    'cta.subtitle': 'Our Saudi support team is here to help you 24/7',
    'cta.scheduleDemo': 'Schedule Arabic Demo',
    'cta.contactSales': 'Contact Sales',
    
    // Footer
    'footer.description': 'Leading Saudi AI platform transforming Arabic customer experiences with intelligent voice interactions.',
    'footer.madeInSaudi': 'Made in Saudi Arabia',
    'footer.platform': 'Platform',
    'footer.company': 'Company',
    'footer.contact': 'Contact',
    'footer.aboutUs': 'About Us',
    'footer.careers': 'Careers',
    'footer.press': 'Press',
    'footer.outboundCalls': 'Outbound Calls',
    'footer.inboundCalls': 'Inbound Calls',
    'footer.riyadhSaudi': 'Riyadh, Saudi Arabia',
    'footer.allRightsReserved': 'All rights reserved',
    'footer.privacyPolicy': 'Privacy Policy',
    'footer.termsOfService': 'Terms of Service',
    'footer.security': 'Security',
    
    // Use Cases Page
    'useCases.title': 'Use Cases',
    'useCases.subtitle': 'Discover how NabratiAI transforms different industries with tailored Arabic solutions',
    'useCases.healthcare': 'Healthcare',
    'useCases.financial': 'Financial Services',
    'useCases.retail': 'Retail',
    'useCases.hospitality': 'Hospitality',
    'useCases.realEstate': 'Real Estate',
    
    // Contact Page
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Our Saudi team is ready to help you on your AI journey',
    'contact.getInTouch': 'Get in Touch',
    'contact.name': 'Name',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.company': 'Company',
    'contact.message': 'Message',
    'contact.send': 'Send',
    'contact.officeHours': 'Office Hours',
    'contact.sundayThursday': 'Sunday - Thursday: 9:00 AM - 6:00 PM',
    'contact.responseTime': 'Response Time',
    'contact.within24Hours': 'Within 24 hours',
    
    // Demo Page
    'demo.title': 'Book a Free Demo',
    'demo.subtitle': 'See how NabratiAI can transform your customer service',
    'demo.selectTime': 'Select a Time',
    'demo.personalInfo': 'Personal Information',
    'demo.companyInfo': 'Company Information',
    'demo.industry': 'Industry',
    'demo.employees': 'Number of Employees',
    'demo.currentSolution': 'Current Solution',
    'demo.goals': 'Your Goals',
    'demo.bookDemo': 'Book Demo',
    'demo.whatToExpect': 'What to Expect',
    'demo.personalizedDemo': 'Personalized Demo',
    'demo.liveDemo': 'Live Platform Demo',
    'demo.qAndA': 'Q&A Session',
    'demo.nextSteps': 'Next Steps',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as Language;
    if (savedLanguage && (savedLanguage === 'ar' || savedLanguage === 'en')) {
      setLanguage(savedLanguage);
    }
    
    // Set document direction and language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};