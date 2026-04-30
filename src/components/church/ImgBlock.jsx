/**
 * Reusable image placeholder block.
 * Looks intentional — dark gradient texture, not a clunky wireframe box.
 */
export default function ImgBlock({ label, className = "", style = {} }) {
  return (
    <div
      className={`relative overflow-hidden bg-charcoal-700 flex items-end ${className}`}
      style={style}
    >
      {/* Subtle noise/grain texture via layered gradients */}
      <div className="absolute inset-0 bg-gradient-to-br from-charcoal-600/80 via-charcoal-800/60 to-charcoal-900/90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(212,168,83,0.08),transparent_60%)]" />
      {/* Label tag at bottom-left — like a photographer's caption */}
      <div className="relative z-10 p-4 w-full">
        <span className="inline-block text-[11px] font-medium tracking-widest uppercase text-white/40 border border-white/10 px-2.5 py-1 rounded-sm">
          {label}
        </span>
      </div>
    </div>
  );
}