const EVENTS = [
  {
    date: "May 18, 2026",
    name: "Spring Family Picnic",
    desc: "A day of food, games, and fellowship for the whole family on the church grounds.",
    img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/7540ca878_image.png",
  },
  {
    date: "June 6–7, 2026",
    name: "Women's Conference",
    desc: "Two days of worship, teaching, and connection for women of all ages.",
    img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/c9fadfb47_image.png",
  },
  {
    date: "June 21, 2026",
    name: "Community Service Day",
    desc: "Serve alongside us as we give back to our local neighborhood.",
    img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/808aad5e7_image.png",
  },
  {
    date: "July 12, 2026",
    name: "Youth Summer Retreat",
    desc: "Students grades 6–12 spend a weekend growing and connecting.",
    img: "https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/78fa0d96a_image.png",
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="bg-[#f5f5f5] py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="flex items-start justify-between mb-14 gap-6">
          <div>
            <p className="text-gold text-xs font-semibold tracking-[0.3em] uppercase mb-3">What's Happening</p>
            <h2 className="font-inter text-charcoal-800 text-4xl lg:text-5xl font-bold leading-tight">
              Events at<br />Grace Community
            </h2>
          </div>
          <div className="shrink-0 hidden sm:flex">
            <a
              href="#"
              className="w-[108px] h-[108px] rounded-full border-2 border-charcoal-800 hover:border-gold hover:text-gold text-charcoal-800 flex items-center justify-center text-center transition-colors duration-300 group"
            >
              <span className="text-[12px] font-semibold leading-snug tracking-wide">
                View All<br />Events
              </span>
            </a>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-0 border border-charcoal-200">
          {EVENTS.map((ev, i) => (
            <div
              key={ev.name}
              className={`group flex flex-col cursor-pointer hover:bg-white transition-colors duration-200 ${
                i < EVENTS.length - 1 ? "border-r border-charcoal-200" : ""
              }`}
            >
              <div className="overflow-hidden" style={{ height: "200px" }}>
                <img
                  src={ev.img}
                  alt={ev.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <p className="text-gold text-xs font-bold tracking-wider uppercase mb-2">{ev.date}</p>
                <h3 className="text-charcoal-800 text-lg font-bold leading-snug mb-2 group-hover:text-charcoal-900">
                  {ev.name}
                </h3>
                <p className="text-charcoal-400 text-sm leading-relaxed">{ev.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 sm:hidden text-center">
          <a href="#" className="inline-flex border-2 border-charcoal-800 text-charcoal-800 font-semibold text-sm tracking-wider px-8 py-3 hover:bg-charcoal-800 hover:text-white transition-colors">
            View All Events
          </a>
        </div>
      </div>
    </section>
  );
}