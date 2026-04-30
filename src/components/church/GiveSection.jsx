export default function GiveSection() {
  return (
    <section id="give" className="bg-charcoal-900 py-28">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <p className="text-gold text-[10px] font-bold tracking-[0.4em] uppercase mb-5">Generosity</p>
        <h2 className="text-white font-playfair italic text-4xl lg:text-5xl font-bold leading-tight mb-6">
          Support Our Mission
        </h2>
        <p className="text-white/50 text-lg font-light leading-relaxed mb-4 max-w-lg mx-auto">
          Your generosity makes it possible to serve our community, care for families in need, and share hope with our neighbors.
        </p>
        <p className="text-white/40 text-base mb-12">
          Every gift, no matter the size, makes a real difference.
        </p>
        <a
          href="#"
          className="inline-flex items-center bg-gold hover:bg-gold-light text-charcoal-900 font-bold text-sm tracking-[0.18em] uppercase px-12 py-4 transition-colors duration-200"
        >
          Give Online
        </a>
      </div>
    </section>
  );
}