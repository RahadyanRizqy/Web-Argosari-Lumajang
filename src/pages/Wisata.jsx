import React from 'react';
import { motion } from 'framer-motion';
import { 
  Compass, Map, ExternalLink, Sparkles, MapPin, 
  Sun, CloudSun, Camera, ChevronRight 
} from 'lucide-react';
import { tourismSpots, villageInfo } from '../data/villageData';

export default function Wisata() {
  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-24">
      
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-r from-[#20331D] via-[#1A2E17] to-[#619958] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full filter blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-white/15 text-emerald-200 border border-white/20 uppercase tracking-widest inline-block">
              Potensi Pariwisata Unggulan
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Wisata Desa Argosari
            </h1>
            <p className="text-gray-200 text-sm sm:text-base font-light leading-relaxed">
              Jelajahi Puncak B29 Negeri di Atas Awan, pemandangan panorama 360 derajat B30, serta pesona agrowisata perbukitan Tengger.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* ========================================================================= */}
        {/* PROMINENT QR-ONE CTA SECTION WITH IMAGE BACKGROUND */}
        {/* ========================================================================= */}
        <section className="relative rounded-3xl overflow-hidden card-shadow border border-slate-200 group">
          
          {/* Background image & gradient overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=1600"
              alt="Background Peta Wisata Argosari B29"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#20331D] via-[#20331D]/90 to-black/70" />
          </div>

          <div className="relative z-10 p-8 sm:p-14 text-white max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#619958] text-white text-xs font-semibold shadow-md">
              <Map className="w-4 h-4" />
              <span>Peta Digital Resmi</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Peta Wisata & Panduan Rute Lokasi Argosari
            </h2>

            <p className="text-gray-200 text-sm sm:text-base font-light leading-relaxed">
              Akses informasi rute jalan, fasilitas homestay, tempat istirahat, dan spot foto terbaik di Puncak B29 & B30 secara instan via Google Maps & Portal Wisata Resmi.
            </p>

            <div className="pt-4">
              {/* LARGE BUTTON REQUIRED BY PROMPT */}
              <a
                href={villageInfo.contact.qrOneLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-5 rounded-2xl bg-[#619958] hover:bg-emerald-500 text-white font-bold text-base sm:text-lg shadow-2xl hover:shadow-emerald-500/40 hover:scale-105 transition-all duration-300 border border-emerald-400/40 group/btn"
              >
                <Sparkles className="w-5 h-5 text-amber-300 animate-bounce" />
                <span>QR-ONE ARGOSARI | Peta Wisata Desa Argosari</span>
                <ExternalLink className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
              </a>
            </div>

            <p className="text-xs text-emerald-200/80">
              * Mengklik tombol di atas akan membuka peta navigasi resmi di tab baru.
            </p>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* TOURISM DESTINATIONS GRID */}
        {/* ========================================================================= */}
        <section className="space-y-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-[#20331D] text-white">
                <Compass className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-semibold text-[#619958] uppercase tracking-wider">Spot Favorit</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#20331D]">
                  Destinasi Wisata Pilihan
                </h2>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tourismSpots.map((spot) => (
              <motion.div
                key={spot.id}
                whileHover={{ y: -8 }}
                className="bg-white rounded-3xl overflow-hidden card-shadow border border-slate-100 flex flex-col group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={spot.image}
                    alt={spot.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#20331D]/90 text-white backdrop-blur-md shadow">
                      {spot.tag}
                    </span>
                  </div>
                </div>

                <div className="p-8 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <span className="text-xs font-semibold text-[#619958] uppercase tracking-widest">
                      {spot.subtitle}
                    </span>
                    <h3 className="text-2xl font-bold text-[#20331D] group-hover:text-[#619958] transition-colors">
                      {spot.name}
                    </h3>
                    <p className="text-slate-600 text-sm leading-relaxed font-light">
                      {spot.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#619958]" />
                      Argosari, Senduro
                    </span>

                    <a
                      href={villageInfo.contact.qrOneLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#20331D] group-hover:text-[#619958] flex items-center gap-1"
                    >
                      <span>Lihat Rute</span>
                      <ChevronRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
