import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: "What is Natiq AI?",
    questionAr: "ما هو ناطق للذكاء الاصطناعي؟",
    answer: "Natiq AI is the leading Arabic AI Voice Agent and Call Center solution in Saudi Arabia. It provides 24/7 intelligent voice agents that support all Arabic dialects, automate customer service, and book meetings automatically.",
    answerAr: "ناطق هو وكيل الذكاء الاصطناعي الصوتي الأول في السعودية. يوفر خدمة عملاء ذكية على مدار الساعة بجميع اللهجات العربية مع حجز تلقائي للمواعيد."
  },
  {
    question: "Which Arabic dialects does Natiq support?",
    questionAr: "ما هي اللهجات العربية التي يدعمها ناطق؟",
    answer: "Natiq AI supports 15+ Arabic dialects including Gulf (Khaleeji), Saudi (Najdi, Hijazi), Egyptian, Levantine (Lebanese, Syrian, Jordanian, Palestinian), Moroccan Darija, Tunisian, Algerian, Sudanese, Iraqi, and more.",
    answerAr: "يدعم ناطق أكثر من 15 لهجة عربية تشمل الخليجية والسعودية (النجدية والحجازية) والمصرية والشامية (اللبنانية والسورية والأردنية والفلسطينية) والدارجة المغربية والتونسية والجزائرية والسودانية والعراقية وغيرها."
  },
  {
    question: "How does the meeting booking feature work?",
    questionAr: "كيف تعمل ميزة حجز الاجتماعات؟",
    answer: "Natiq AI automatically qualifies leads during conversations and books meetings directly into your team's calendar. It syncs with popular calendar systems like Google Calendar, Microsoft Outlook, and CRM platforms.",
    answerAr: "يقوم ناطق تلقائياً بتأهيل العملاء المحتملين أثناء المحادثات وحجز الاجتماعات مباشرة في تقويم فريقك. يتزامن مع أنظمة التقويم الشائعة مثل Google Calendar و Microsoft Outlook ومنصات CRM."
  },
  {
    question: "Is Natiq compliant with MENA data protection laws?",
    questionAr: "هل ناطق متوافق مع قوانين حماية البيانات في المنطقة؟",
    answer: "Yes, Natiq AI is fully compliant with Saudi Arabia's PDPL (Personal Data Protection Law), UAE's data protection regulations, GDPR, and other regional data protection laws. We offer data residency options within the GCC.",
    answerAr: "نعم، ناطق متوافق تماماً مع نظام حماية البيانات الشخصية السعودي (PDPL) ولوائح حماية البيانات الإماراتية و GDPR وقوانين حماية البيانات الإقليمية الأخرى. نوفر خيارات إقامة البيانات داخل دول مجلس التعاون الخليجي."
  },
  {
    question: "How quickly can I get started with Natiq?",
    questionAr: "ما مدى سرعة البدء مع ناطق؟",
    answer: "You can get started within 24-48 hours. Our team will help you configure your AI agent, integrate with your existing systems, and train the AI on your specific business context and terminology.",
    answerAr: "يمكنك البدء خلال 24-48 ساعة. سيساعدك فريقنا في تكوين وكيل الذكاء الاصطناعي الخاص بك والتكامل مع أنظمتك الحالية وتدريب الذكاء الاصطناعي على سياق عملك ومصطلحاتك المحددة."
  },
  {
    question: "What industries does Natiq serve?",
    questionAr: "ما هي الصناعات التي يخدمها ناطق؟",
    answer: "Natiq serves multiple industries including Healthcare, Financial Services, Retail, Hospitality, Real Estate, Travel & Tourism, Education, Insurance, and Restaurants. Each solution is tailored to industry-specific needs.",
    answerAr: "يخدم ناطق صناعات متعددة تشمل الرعاية الصحية والخدمات المالية والتجزئة والضيافة والعقارات والسفر والسياحة والتعليم والتأمين والمطاعم. كل حل مصمم خصيصاً لاحتياجات الصناعة."
  },
  {
    question: "Can Natiq handle both inbound and outbound calls?",
    questionAr: "هل يمكن لناطق التعامل مع المكالمات الواردة والصادرة؟",
    answer: "Yes, Natiq AI handles both inbound customer service calls and outbound sales/marketing calls. It can scale to thousands of simultaneous calls while maintaining natural, human-like conversations.",
    answerAr: "نعم، يتعامل ناطق مع كل من مكالمات خدمة العملاء الواردة ومكالمات المبيعات/التسويق الصادرة. يمكنه التوسع لآلاف المكالمات المتزامنة مع الحفاظ على محادثات طبيعية تشبه البشر."
  },
  {
    question: "What integrations are available?",
    questionAr: "ما هي التكاملات المتاحة؟",
    answer: "Natiq integrates with popular CRM systems (Salesforce, HubSpot, Zoho), calendar platforms, SIP/VoIP systems, and custom APIs. We also support webhooks for real-time data synchronization.",
    answerAr: "يتكامل ناطق مع أنظمة CRM الشائعة (Salesforce, HubSpot, Zoho) ومنصات التقويم وأنظمة SIP/VoIP وواجهات برمجة التطبيقات المخصصة. ندعم أيضاً webhooks للمزامنة الفورية للبيانات."
  }
];

export function FAQSection() {
  return (
    <section className="py-32 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            الأسئلة الشائعة
            <br />
            <span className="text-gray-500">Frequently Asked Questions</span>
          </h2>
          <p className="text-xl text-gray-400">
            Find answers to common questions about Natiq AI
          </p>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <AccordionItem 
                value={`item-${i}`} 
                className="glass-card rounded-2xl border-none px-6 overflow-hidden"
              >
                <AccordionTrigger className="text-left py-6 hover:no-underline">
                  <div className="flex flex-col gap-1">
                    <span className="text-white font-medium">{faq.question}</span>
                    <span className="text-gray-500 text-sm">{faq.questionAr}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <div className="space-y-3 text-gray-400">
                    <p>{faq.answer}</p>
                    <p className="text-gray-500 text-sm border-t border-white/5 pt-3">{faq.answerAr}</p>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

export default FAQSection;
