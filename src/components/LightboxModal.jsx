import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Tag } from 'lucide-react';

export default function LightboxModal({ isOpen, image, onClose, onNext, onPrev }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  if (!isOpen || !image) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10">
        
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/90 backdrop-blur-md"
        />

        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Tutup preview"
          className="absolute top-4 right-4 sm:top-6 sm:right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus:outline-none"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Previous navigation button */}
        {onPrev && (
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            aria-label="Foto Sebelumnya"
            className="absolute left-4 sm:left-6 z-50 p-3 rounded-full bg-white/10 hover:bg-[#619958] text-white transition-all focus:outline-none shadow-lg"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
        )}

        {/* Next navigation button */}
        {onNext && (
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            aria-label="Foto Selanjutnya"
            className="absolute right-4 sm:right-6 z-50 p-3 rounded-full bg-white/10 hover:bg-[#619958] text-white transition-all focus:outline-none shadow-lg"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        )}

        {/* Modal Main Content Container */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative z-40 max-w-5xl max-h-[85vh] w-full bg-[#20331D] rounded-3xl overflow-hidden shadow-2xl border border-white/10 flex flex-col"
        >
          <div className="relative flex-1 overflow-hidden flex items-center justify-center bg-black/40 min-h-[300px] sm:min-h-[450px]">
            <img
              src={image.url}
              alt={image.title}
              className="max-h-[70vh] w-auto max-w-full object-contain select-none"
            />
          </div>

          <div className="p-6 bg-[#20331D] border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-[#619958] text-white flex items-center gap-1">
                  <Tag className="w-3 h-3" />
                  {image.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">
                {image.title}
              </h3>
            </div>

            <p className="text-xs text-gray-300">
              Gunakan tombol panah keyboard (← / →) atau tombol pada layar untuk navigasi.
            </p>
          </div>
        </motion.div>

      </div>
    </AnimatePresence>
  );
}
