import { Facebook, Instagram, Youtube } from "lucide-react";

const COL1 = {
  title: "Grace Community Church",
  lines: ["1234 Maple Avenue", "Springfield, IL 62704"],
};

const TIMES = [
  { day: "Sunday Morning", time: "10:00 AM" },
  { day: "Wednesday Evening", time: "7:00 PM" },
  { day: "Youth (Friday)", time: "6:30 PM" },
];

const CONTACT = [
  { label: "(555) 987-6543", href: "tel:5559876543" },
  { label: "hello@gracecommunity.church", href: "mailto:hello@gracecommunity.church" },
  { label: "Send Us a Message", href: "#connect" },
];

const SOCIALS = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

const NAV = ["Home", "About", "Ministries", "Events", "Sermons", "Give"];

export default function SiteFooter() {
  return (
    <footer className="bg-charcoal-800">
      {/* Top border accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-12">
        {/* Church name centered */}
        <div className="flex justify-center mb-16">
          <img
            src="https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/03afb6c6d_gracecommunitychurchbase44logo.png"
            alt="Grace Community Church"
            className="h-16 w-auto"
          />
        </div>

        {/* Four columns */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-16">
          {/* Church info */}
          <div>
            <h4 className="text-white/40 text-[10px] font-bold tracking-[0.3em] uppercase mb-5">Church Info</h4>
            <p className="text-white/70 text-sm leading-relaxed">
              {COL1.lines[0]}<br />{COL1.lines[1]}
            </p>
          </div>

          {/* Service Times */}
          <div>
            <h4 className="text-white/40 text-[10px] font-bold tracking-[0.3em] uppercase mb-5">Service Times</h4>
            <ul className="space-y-3">
              {TIMES.map((t) => (
                <li key={t.day}>
                  <p className="text-white/70 text-sm">{t.day}</p>
                  <p className="text-gold text-sm font-semibold">{t.time}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white/40 text-[10px] font-bold tracking-[0.3em] uppercase mb-5">Contact Us</h4>
            <ul className="space-y-3">
              {CONTACT.map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="text-white/60 hover:text-gold text-sm transition-colors duration-200">
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Follow */}
          <div>
            <h4 className="text-white/40 text-[10px] font-bold tracking-[0.3em] uppercase mb-5">Follow Us</h4>
            <div className="flex items-center gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="w-9 h-9 flex items-center justify-center border border-white/15 hover:border-gold hover:text-gold text-white/50 transition-colors duration-200"
                >
                  <s.icon className="w-4 h-4" strokeWidth={1.8} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Quick links + copyright */}
        <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <nav className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
            {NAV.map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="text-white/35 hover:text-white/65 text-xs tracking-wide transition-colors">
                {l}
              </a>
            ))}
          </nav>
          <p className="text-white/25 text-xs tracking-wide">
            © {new Date().getFullYear()} Grace Community Church. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}