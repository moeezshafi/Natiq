import { Link } from "wouter";
import { useLanguage } from "@/contexts/LanguageContext";

export function Footer() {
  const { t, isRTL } = useLanguage();

  return (
    <footer className="bg-black/40 border-t border-white/5 pt-20 pb-10 px-4 md:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-4">
          {/* Arabic/English Logo */}
          <div className="flex flex-col gap-2">
            <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent font-['Amiri']">
              نبراتي
            </h3>
            <div className="text-lg font-semibold text-blue-400 font-['Space_Grotesk'] tracking-wider">
              NabratiAI
            </div>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {t('footer.description')}
            <br /><br />
            {t('footer.madeInSaudi')} 🇸🇦
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-6">{t('footer.platform')}</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link href="/" className="hover:text-primary transition-colors cursor-pointer">{t('nav.home')}</Link></li>
            <li><Link href="/use-cases" className="hover:text-primary transition-colors cursor-pointer">{t('nav.useCases')}</Link></li>
            <li><a href="#" className="hover:text-primary transition-colors">{t('footer.outboundCalls')}</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">{t('footer.inboundCalls')}</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-6">{t('footer.company')}</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-primary transition-colors">{t('footer.aboutUs')}</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">{t('footer.careers')}</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">{t('footer.press')}</a></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors cursor-pointer">{t('nav.contact')}</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-6">{t('footer.contact')}</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>{t('footer.riyadhSaudi')}</li>
            <li>+966 53 123 5255</li>
            <li>contact@nabratiai.com</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
        <p>© 2025 نبراتي AI - NabratiAI. {t('footer.allRightsReserved')}</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">{t('footer.privacyPolicy')}</a>
          <a href="#" className="hover:text-white transition-colors">{t('footer.termsOfService')}</a>
          <a href="#" className="hover:text-white transition-colors">{t('footer.security')}</a>
        </div>
      </div>
    </footer>
  );
}
