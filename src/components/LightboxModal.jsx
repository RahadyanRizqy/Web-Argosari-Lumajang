import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MapPin } from "lucide-react";

export default function LightboxModal({
  isOpen,
  image,
  currentIndex,
  totalCount,
  onClose,
  onNext,
  onPrev,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose?.();
      if (e.key === "ArrowRight") onNext?.();
      if (e.key === "ArrowLeft") onPrev?.();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, onNext, onPrev]);

  return (
    <AnimatePresence>
      {isOpen && image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={image.title}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050A07]/92 backdrop-blur-2xl"
          />

          {/* Top Bar */}
          <div className="fixed top-4 inset-x-4 sm:top-6 sm:inset-x-8 z-50 flex items-center justify-between pointer-events-none">
            {typeof currentIndex === "number" && typeof totalCount === "number" ? (
              <div className="pointer-events-auto px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 font-mono-tech text-xs text-white/85">
                {String(currentIndex + 1).padStart(2, "0")} / {String(totalCount).padStart(2, "0")}
              </div>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau"
              className="pointer-events-auto p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-white transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Prev Button */}
          {onPrev && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrev();
              }}
              aria-label="Foto sebelumnya"
              className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-white/10 hover:bg-[#D4A359] hover:text-[#0A120D] border border-white/15 text-white transition-all shadow-xl cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          {/* Next Button */}
          {onNext && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNext();
              }}
              aria-label="Foto selanjutnya"
              className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-white/10 hover:bg-[#D4A359] hover:text-[#0A120D] border border-white/15 text-white transition-all shadow-xl cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}

          {/* Main Image Card */}
          <motion.div
            key={image.url}
            initial={{ scale: 0.94, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.96, opacity: 0, y: 8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-40 max-w-5xl w-full bg-[#0E1812] rounded-3xl overflow-hidden border border-white/12 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.85)] flex flex-col max-h-[86vh]"
          >
            <div className="relative flex-1 bg-[#070D09] flex items-center justify-center overflow-hidden min-h-[280px] sm:min-h-[420px] p-2 sm:p-4">
              <img
                src={image.url}
                alt={image.title}
                className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl select-none"
              />
            </div>

            <div className="px-6 py-5 bg-[#0E1812] border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  {image.category && (
                    <span className="px-3 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-[#5A8F56]/25 text-[#8CC482] border border-[#8CC482]/30">
                      {image.category}
                    </span>
                  )}
                  {image.location && (
                    <span className="inline-flex items-center gap-1 font-mono-tech text-[11px] text-white/55">
                      <MapPin className="w-3 h-3 text-[#D4A359]" />
                      {image.location}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-medium text-white">
                  {image.title}
                </h3>
              </div>

              {onPrev && onNext && (
                <p className="font-mono-tech text-[11px] text-white/45 shrink-0">
                  ← / → Navigasi · ESC Tutup
                </p>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
