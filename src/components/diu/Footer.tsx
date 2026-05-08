import { Mail, Linkedin, Twitter, Youtube, Instagram, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-20 -right-20 w-96 h-96 rounded-full bg-gradient-cta opacity-20 blur-3xl"
      />
      <div className="container mx-auto py-14 relative">
        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-gradient-cta flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary-foreground" strokeWidth={2.25} />
              </div>
              <div className="leading-tight">
                <span className="font-display text-base font-semibold block">Guidance Tamil Nadu</span>
                <span className="text-primary-foreground/60 text-[11px] tracking-wide block">A Tamil Nadu Government Portal</span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm max-w-sm leading-relaxed mb-5">
              The single-window investment promotion agency of the Government of Tamil Nadu —
              supporting industries through guidance, intelligence, and practical tools.
            </p>
            <form className="flex gap-2 max-w-sm">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 bg-primary-foreground/8 border border-primary-foreground/15 rounded-full text-primary-foreground placeholder:text-primary-foreground/50 text-sm flex-1 focus-visible:outline-none focus-visible:border-primary-foreground/40 transition-colors"
              />
              <Button variant="accent" size="sm" type="submit">
                <Mail className="w-3.5 h-3.5" />
                Subscribe
              </Button>
            </form>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-semibold text-sm mb-3">Initiatives</h4>
            <ul className="space-y-2">
              {["Decarbonisation Unit", "Business Intelligence Unit", "EV Mission", "Hydrogen Hub"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-primary-foreground/65 text-sm hover:text-primary-foreground transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h4 className="font-display font-semibold text-sm mb-3">Resources</h4>
            <ul className="space-y-2">
              {["Guidance notes", "Calculators", "Videos", "Sector reports"].map((l) => (
                <li key={l}>
                  <a href="#" className="text-primary-foreground/65 text-sm hover:text-primary-foreground transition-colors">{l}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display font-semibold text-sm mb-3">Contact</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/70 leading-relaxed">
              <li>Guidance Tamil Nadu</li>
              <li>Chennai 600002, India</li>
              <li>
                <a href="mailto:decarb@investtn.in" className="hover:text-primary-foreground transition-colors">
                  decarb@investtn.in
                </a>
              </li>
            </ul>
            <div className="flex gap-2 mt-4">
              {[Linkedin, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-full bg-primary-foreground/8 border border-primary-foreground/15 flex items-center justify-center hover:bg-gradient-cta hover:border-transparent transition-all"
                  aria-label="Social link"
                >
                  <Icon className="w-3.5 h-3.5 text-primary-foreground/80" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-10 pt-5 flex flex-wrap justify-between items-center gap-3">
          <p className="text-primary-foreground/50 text-xs">© 2026 Guidance Tamil Nadu. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Use", "Accessibility"].map((l) => (
              <a key={l} href="#" className="text-primary-foreground/50 text-xs hover:text-primary-foreground/85 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
