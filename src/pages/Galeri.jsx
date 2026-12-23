import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, MapPin, Filter } from "lucide-react";
import { villageAssets, galleryImages } from "../data/villageData";
import PageHero from "../components/PageHero";
import LightboxModal from "../components/LightboxModal";

const categories = ["Semua", "Alam", "Wisata", "Pertanian", "Budaya", "Pemerintahan"];

export default function Galeri() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredImages = useMemo(() => {
    if (selectedCategory === "Semua") return galleryImages;
    return galleryImages.filter(
      (img) => img.category.toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [selectedCategory]);

  const countByCategory = useMemo(() => {
    const counts = { Semua: galleryImages.length };
    for (const img of galleryImages) {
      counts[img.category] = (counts[img.category] || 0) + 1;
    }
    return counts;
  }, []);

  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setLightboxIndex(null);
  };

  return (
    <div className="min-h-screen bg-[#F6F5F0]">
      <PageHero
        eyebrow="Dokumentasi Visual"
        breadcrumb="Galeri Foto"
        title="Galeri Visual"
        highlight="Desa Argosari"
        description="Kumpulan potret bentang alam pegunungan, lautan awan Puncak B29, kesuburan ladang sayur Tengger, tradisi adat, dan wajah pemerintahan Desa Argosari."
        backgroundImage={villageAssets.semeru}
        backgroundAlt="Fajar keemasan Gunung Semeru di atas lautan awan Desa Argosari"
        metaItems={[
          { label: "Total Koleksi", value: `${galleryImages.length} Foto` },
          { label: "Kategori", value: `${categories.length - 1} Tema` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 space-y-10">
        {/* Category Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-4 sm:p-5 rounded-3xl bg-white border border-[#15261C]/8 editorial-card">
          <div className="flex items-center gap-2.5 pl-1 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#55665B]">
            <Filter className="w-4 h-4 text-[#5A8F56]" />
            <span>Filter Kategori ({filteredImages.length} Foto)</span>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const count = countByCategory[cat] || 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryChange(cat)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-2 ${
                    isSelected
                      ? "bg-[#15261C] text-white shadow-md"
                      : "bg-[#F6F5F0] text-[#3D4E42] hover:bg-[#ECE9E0]"
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`font-mono-tech text-[10px] px-1.5 py-0.5 rounded-full ${
                      isSelected ? "bg-white/15 text-[#E8C98F]" : "bg-[#15261C]/8 text-[#55665B]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Masonry Editorial Grid */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.button
                layout
                type="button"
                key={image.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35 }}
                onClick={() => setLightboxIndex(index)}
                className="text-left w-full break-inside-avoid relative rounded-[1.75rem] overflow-hidden editorial-card border border-[#15261C]/10 group cursor-pointer bg-[#0A120D] block"
              >
                <img
                  src={image.url}
                  alt={image.title}
                  loading="lazy"
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Persistent Subtle Bottom Gradient + Enhanced Hover Reveal */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A120D]/90 via-[#0A120D]/20 to-transparent opacity-85 group-hover:opacity-100 transition-opacity duration-300 p-5 sm:p-6 flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-[#0A120D]/70 backdrop-blur-md border border-white/15 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#E8C98F]">
                      {image.category}
                    </span>
                    <span className="p-2.5 rounded-full bg-white/15 backdrop-blur-md text-white opacity-0 group-hover:opacity-100 transition-all duration-300 scale-90 group-hover:scale-100">
                      <ZoomIn className="w-4 h-4" />
                    </span>
                  </div>

                  <div className="space-y-1">
                    {image.location && (
                      <div className="inline-flex items-center gap-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[#8CC482]">
                        <MapPin className="w-3 h-3" />
                        <span>{image.location}</span>
                      </div>
                    )}
                    <h3 className="font-display text-2xl font-medium text-white leading-snug group-hover:text-[#E8C98F] transition-colors">
                      {image.title}
                    </h3>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <LightboxModal
        isOpen={lightboxIndex !== null}
        image={lightboxIndex !== null ? filteredImages[lightboxIndex] : null}
        currentIndex={lightboxIndex}
        totalCount={filteredImages.length}
        onClose={() => setLightboxIndex(null)}
        onNext={() =>
          setLightboxIndex((prev) => (prev + 1) % filteredImages.length)
        }
        onPrev={() =>
          setLightboxIndex(
            (prev) => (prev - 1 + filteredImages.length) % filteredImages.length
          )
        }
      />
    </div>
  );
}
