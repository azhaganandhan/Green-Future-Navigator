import { useState } from "react";
import { ChevronDown, Menu, X, Sparkles } from "lucide-react";

const navItems = [
  { label: "Why Tamil Nadu", hasDropdown: true },
  { label: "About Us", hasDropdown: true },
  { label: "Sectors", hasDropdown: true },
  { label: "Business in Tamil Nadu", hasDropdown: true },
  { label: "Industrial Site Options", hasDropdown: false },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Floating logo (centered, like the actual ITN site) */}
      <div className="hidden md:flex justify-center pt-4">
        <a href="#" className="flex items-center gap-3 bg-card/90 backdrop-blur-md rounded-full px-5 py-2 shadow-pill">
          <div className="w-8 h-8 rounded-full bg-gradient-cta flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary-foreground" strokeWidth={2.25} />
          </div>
          <div className="leading-tight">
            <span className="font-display text-foreground font-semibold text-sm block">Guidance</span>
            <span className="text-primary text-[10px] font-medium tracking-wide block -mt-0.5">Tamil Nadu</span>
          </div>
        </a>
      </div>

      {/* Pill nav */}
      <div className="container mx-auto mt-3 md:mt-4 flex justify-center">
        <nav className="hidden lg:flex items-center gap-1 bg-card/95 backdrop-blur-md rounded-full px-2 py-1.5 shadow-pill">
          {navItems.map((item) => (
            <button
              key={item.label}
              className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-foreground/80 hover:bg-primary hover:text-primary-foreground transition-colors rounded-full"
            >
              {item.label}
              {item.hasDropdown && <ChevronDown className="w-3 h-3 opacity-60" />}
            </button>
          ))}
          <button className="ml-1 px-4 py-2 text-sm font-semibold bg-gradient-cta text-primary-foreground rounded-full hover:opacity-92 transition-opacity">
            Invest Now
          </button>
        </nav>

        {/* Mobile bar */}
        <div className="lg:hidden w-full bg-card/95 backdrop-blur-md rounded-full px-3 py-2 shadow-pill flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-cta flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
            <span className="font-display text-foreground font-semibold text-sm">Guidance TN</span>
          </a>
          <button onClick={() => setOpen(!open)} className="p-1.5" aria-label="Toggle menu">
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden container mx-auto mt-2">
          <div className="bg-card rounded-2xl shadow-pill p-2">
            <nav className="flex flex-col">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  className="text-left px-3 py-2.5 text-sm text-foreground hover:bg-muted rounded-xl transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <button className="mt-1 bg-gradient-cta text-primary-foreground text-sm font-semibold px-4 py-2.5 rounded-full">
                Invest Now
              </button>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
