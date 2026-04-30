import { Play, ArrowRight } from "lucide-react";
export default function SermonSection() {
  return (
    <section id="sermons" className="grid grid-cols-1 lg:grid-cols-2 min-h-[520px]">
      {/* Left panel — deep teal, like Cedar Run's sermon block */}
      <div className="flex flex-col justify-center px-10 lg:px-16 py-20" style={{ backgroundColor: "#2a1f14" }}>
        <p className="text-white/50 text-[10px] font-bold tracking-[0.4em] uppercase mb-6">
          Latest Sermon
        </p>
        <h2 className="text-white font-playfair text-3xl lg:text-4xl font-bold italic leading-snug mb-4 max-w-sm">
          Finding Rest in a Restless World
        </h2>
        <p className="text-white/55 text-sm tracking-wide mb-2">April 27, 2026</p>
        <p className="text-white/55 text-sm mb-10">Dr. John L. Jacobs III</p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#"
            className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white text-sm font-semibold tracking-wider px-6 py-3.5 transition-colors duration-200"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            Watch Now
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-white/60 hover:text-white text-sm font-medium transition-colors duration-200 group"
          >
            See All Sermons
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      {/* Right panel — image */}
      <div className="relative min-h-[420px] lg:min-h-0">
        <img
          src="https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/1301b3dae_image.png"
          alt="Sermon thumbnail"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button className="w-20 h-20 rounded-full bg-white/15 hover:bg-white/25 border-2 border-white/40 hover:border-white flex items-center justify-center transition-all duration-200 group">
            <Play className="w-7 h-7 fill-white text-white ml-1" />
          </button>
        </div>
      </div>
    </section>
  );
}