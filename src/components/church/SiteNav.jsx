import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Ministries", href: "#ministries" },
  { label: "Events", href: "#events" },
  { label: "Sermons", href: "#sermons" },
  { label: "Give", href: "#give" },
];

export default function SiteNav({ bannerHeight = 0 }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      style={{ top: bannerHeight }}
      className={`fixed left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal-900/98 backdrop-blur-md shadow-lg shadow-black/30"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Church Logo */}
          <a href="#hero" className="flex items-center">
            <img
              src="https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/03afb6c6d_gracecommunitychurchbase44logo.png"
              alt="Grace Community Church"
              className="h-14 w-auto"
            />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-white/80 hover:text-white text-sm font-medium tracking-wide transition-colors duration-200 relative group"
              >
                {l.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* CTA + Mobile */}
          <div className="flex items-center gap-4">
            <a
              href="#connect"
              className="hidden sm:inline-flex items-center gap-2 bg-gold hover:bg-gold-light text-charcoal-900 text-sm font-semibold tracking-wide px-6 py-2.5 transition-colors duration-200"
            >
              Plan Your Visit
            </a>
            <button
              className="lg:hidden text-white/80 hover:text-white p-1"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-charcoal-900 border-t border-white/10">
          <nav className="flex flex-col px-6 py-6 gap-1">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-white/70 hover:text-white text-base font-medium border-b border-white/5 last:border-0 transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#connect"
              onClick={() => setOpen(false)}
              className="mt-4 bg-gold hover:bg-gold-light text-charcoal-900 font-semibold text-center py-3 transition-colors"
            >
              Plan Your Visit
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}