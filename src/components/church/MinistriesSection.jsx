const MINISTRIES_BASE = [
  { label: "Men", img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/c0bd9d780_image.png" },
  { label: "Women", img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/80875ee7d_image.png" },
  { label: "Youth", img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/db5a8514c_image.png" },
  { label: "Kids", img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/a631b4a63_image.png" },
  { label: "Life Groups", img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/872103f55_image.png" },
  { label: "Worship", img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/f0a326c63_image.png" },
];

// Duplicate the full set for a seamless marquee loop
const MINISTRIES = [...MINISTRIES_BASE, ...MINISTRIES_BASE];

export default function MinistriesSection() {
  return (
    <section id="ministries" className="bg-charcoal-800 py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 mb-12">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-gold text-xs font-semibold tracking-[0.3em] uppercase mb-3">Get Involved</p>
            <h2 className="text-white text-4xl lg:text-5xl font-bold leading-tight">
              Ministries at Grace
            </h2>
          </div>
          <a
            href="#"
            className="hidden sm:inline-flex border border-white/30 hover:border-gold text-white/60 hover:text-gold text-sm font-medium tracking-wider px-6 py-3 transition-colors duration-300"
          >
            View All Ministries
          </a>
        </div>
      </div>

      <div className="relative">
        <div className="flex gap-4 animate-marquee" style={{ width: "max-content" }}>
          {MINISTRIES.map((m, i) => (
            <div
              key={`${m.label}-${i}`}
              className="relative group cursor-pointer flex-shrink-0 overflow-hidden"
              style={{ width: "260px", height: "360px" }}
            >
              <img
                src={m.img}
                alt={m.label}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/20 to-transparent" />
              <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/30 transition-colors duration-400" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-white text-2xl font-bold tracking-tight">{m.label}</h3>
                <span className="block mt-2 w-8 h-0.5 bg-gold group-hover:w-14 transition-all duration-300" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}