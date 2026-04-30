import { useState, useEffect } from "react";
import { X } from "lucide-react";

export default function DemoBanner({ onHeightChange }) {
  const [visible, setVisible] = useState(true);
  const bannerRef = (el) => {
    if (el && onHeightChange) onHeightChange(el.offsetHeight);
  };

  const dismiss = () => {
    setVisible(false);
    if (onHeightChange) onHeightChange(0);
  };

  if (!visible) return null;

  return (
    <div
      ref={bannerRef}
      className="fixed top-0 left-0 right-0 z-[200] bg-charcoal-900 border-b border-gold/30 flex items-center justify-center px-6 py-2.5"
    >
      <p className="text-white/70 text-xs sm:text-sm text-center">
        This is a demo site created exclusively for{" "}
        <span className="text-gold font-semibold">Dr. John L. Jacobs III</span>{" "}
        by{" "}
        <span className="text-gold font-semibold">KOVIA Creative</span>.
      </p>
      <button
        onClick={dismiss}
        className="absolute right-4 text-white/40 hover:text-white transition-colors"
        aria-label="Dismiss"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}