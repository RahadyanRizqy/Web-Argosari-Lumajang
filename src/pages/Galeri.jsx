import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image, ZoomIn, Filter, Tag } from 'lucide-react';
import { galleryImages } from '../data/villageData';
import LightboxModal from '../components/LightboxModal';

export default function Galeri() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const categories = ['Semua', 'Alam', 'Wisata', 'Pertanian', 'Budaya'];

  const filteredImages = selectedCategory === 'Semua'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (index) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextLightbox = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    }
  };

  const prevLightbox = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-24">

      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="bg-gradient-to-r from-[#20331D] via-[#1A2E17] to-[#619958] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full filter blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-white/15 text-emerald-200 border border-white/20 uppercase tracking-widest inline-block">
              Dokumentasi Visual
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Galeri Foto Desa Argosari
            </h1>
            <p className="text-gray-200 text-sm sm:text-base font-light leading-relaxed">
              Koleksi foto lanskap alam, kehidupan masyarakat Suku Tengger, kawasan pertanian subur, serta momen keasrian desa.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">

        {/* Category Filters */}
        <div className="flex items-center justify-between flex-wrap gap-4 bg-white p-4 rounded-2xl card-shadow border border-slate-200/80">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 uppercase tracking-wider pl-2">
            <Filter className="w-4 h-4 text-[#619958]" />
            <span>Kategori Foto:</span>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${selectedCategory === cat
                    ? 'bg-[#20331D] text-white shadow-md'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Masonry / Grid Gallery */}
        <motion.div
          layout
          className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6"
        >
          <AnimatePresence>
            {filteredImages.map((image, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={image.id}
                onClick={() => openLightbox(index)}
                className="break-inside-avoid relative rounded-3xl overflow-hidden card-shadow border border-slate-200 group cursor-pointer bg-white"
              >
                {/* Image */}
                <img
                  src={image.url}
                  alt={image.title}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#20331D]/90 via-[#20331D]/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 p-6 flex flex-col justify-between">

                  <div className="flex justify-end">
                    <div className="p-3 rounded-full bg-white/20 backdrop-blur-md text-white shadow-lg">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="px-3 py-1 rounded-full text-[10px] font-semibold bg-[#619958] text-white inline-block mb-1">
                      {image.category}
                    </span>
                    <h3 className="text-lg font-bold text-white leading-snug">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>

      {/* Lightbox Preview Modal */}
      <LightboxModal
        isOpen={lightboxIndex !== null}
        image={lightboxIndex !== null ? filteredImages[lightboxIndex] : null}
        onClose={closeLightbox}
        onNext={nextLightbox}
        onPrev={prevLightbox}
      />
    </div>
  );
}
