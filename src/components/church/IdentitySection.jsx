const CARDS = [
  {
    label: "Who We Are",
    sub: "The mission and vision of Grace Community Church.",
    img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/c1cbce610_image.png",
  },
  {
    label: "What We Believe",
    sub: "How we understand Scripture, Jesus, and faith.",
    img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/b75033d7e_image.png",
  },
  {
    label: "Get Connected",
    sub: "Learn how to grow and join with others at Grace.",
    img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/289ce2b8b_image.png",
  },
];

export default function IdentitySection() {
  return (
    <section id="about" className="bg-white">
      <div className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <h2 className="font-playfair text-charcoal-800 text-3xl md:text-4xl lg:text-[2.6rem] leading-tight italic mb-6">
          We are a community of people being drawn to<br className="hidden md:block" /> and transformed by faith.
        </h2>
        <p className="text-charcoal-500 text-base md:text-lg leading-relaxed font-light max-w-2xl mx-auto">
          We passionately share the good news of Jesus Christ, equipping people to become fully devoted
          followers — living transformed lives and building a community that actively shares God's love with the world.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3">
        {CARDS.map((card) => (
          <div key={card.label} className="relative group cursor-pointer overflow-hidden" style={{ height: "400px" }}>
            <img
              src={card.img}
              alt={card.label}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-charcoal-900/55 group-hover:bg-charcoal-900/35 transition-colors duration-400" />
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <h3 className="text-white text-2xl font-bold tracking-tight mb-1.5">{card.label}</h3>
              <p className="text-white/65 text-sm leading-relaxed group-hover:text-white/85 transition-colors duration-300">{card.sub}</p>
              <span className="mt-4 text-gold text-xs font-semibold tracking-[0.2em] uppercase flex items-center gap-2">
                Learn More
                <span className="inline-block w-4 h-px bg-gold group-hover:w-8 transition-all duration-300" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}