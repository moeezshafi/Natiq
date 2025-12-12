import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-black/40 border-t border-white/5 pt-20 pb-10 px-4 md:px-8 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="space-y-4">
          <h3 className="text-2xl font-display font-bold text-white">Natiq</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Transforming MENA customer experiences with intelligent, human-like Arabic voice interactions.
            <br /><br />
            Made in Saudi 🇸🇦
          </p>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-6">Platform</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><Link href="/" className="hover:text-primary transition-colors cursor-pointer">Home</Link></li>
            <li><Link href="/use-cases" className="hover:text-primary transition-colors cursor-pointer">Use Cases</Link></li>
            <li><a href="#" className="hover:text-primary transition-colors">Outbound Calls</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Inbound Calls</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-6">Company</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Press</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold text-white mb-6">Contact</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li>Riyadh, KSA</li>
            <li>+966 53 123 5255</li>
            <li>contact@natiq.ai</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
        <p>© 2025 Natiq AI. All rights reserved.</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Security</a>
        </div>
      </div>
    </footer>
  );
}
