import { Play } from "lucide-react";
import ImgBlock from "./ImgBlock";

export default function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden" style={{ height: "100vh", minHeight: "640px" }}>
      {/* Background image */}
      <div
        className="absolute inset-0 w-full h-full"
        style={{
          backgroundImage: "url('https://media.base44.com/images/public/69f3ae25b9d5f70388c737d0/e704dfc6f_image.png')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "blur(3px)",
          transform: "scale(1.05)",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content — centered-left, vertically centered */}
      <div className="absolute inset-0 flex flex-col justify-center px-6 lg:px-16 xl:px-24">
        <div className="max-w-7xl w-full mx-auto">
          <p className="text-gold text-[11px] font-semibold tracking-[0.35em] uppercase mb-6">
            Grace Community Church
          </p>
          {/* Large italic serif headline like Crossroads */}
          <h1
            className="text-white font-playfair italic font-bold leading-[0.95] mb-7"
            style={{ fontSize: "clamp(3.5rem, 9vw, 7.5rem)" }}
          >
            Welcome<br />Home.
          </h1>
          <p className="text-white/65 text-lg font-light tracking-wide mb-10 max-w-sm">
            Join us Sundays at 10:00 AM
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#connect"
              className="inline-flex items-center bg-gold hover:bg-gold-light text-charcoal-900 font-semibold text-sm tracking-wider px-8 py-4 transition-colors duration-200"
            >
              Plan Your Visit
            </a>
            <a
              href="#sermons"
              className="inline-flex items-center gap-2.5 border border-white/40 hover:border-white/80 text-white font-medium text-sm tracking-wider px-8 py-4 transition-colors duration-200"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              Watch Online
            </a>
          </div>
        </div>
      </div>

      {/* "New to Grace?" circle — bottom right, like Cedar Run */}
      <a
        href="#connect"
        className="absolute bottom-10 right-8 lg:right-16 z-20 w-[110px] h-[110px] rounded-full border-2 border-white/50 hover:border-gold flex items-center justify-center text-center transition-colors duration-300 group"
      >
        <span className="text-white text-[13px] font-semibold leading-snug group-hover:text-gold transition-colors">
          New to<br />Grace?
        </span>
      </a>
    </section>
  );
}