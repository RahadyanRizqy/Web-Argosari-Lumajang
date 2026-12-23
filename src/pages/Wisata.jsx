import React from "react";
import { motion } from "framer-motion";
import {
  Map,
  ExternalLink,
  MapPin,
  Clock,
  Mountain,
  ArrowUpRight,
  Compass,
} from "lucide-react";
import {
  villageAssets,
  tourismSpots,
  visitorTips,
  villageInfo,
} from "../data/villageData";
import PageHero from "../components/PageHero";

export default function Wisata() {
  return (
    <div className="min-h-screen bg-[#F6F5F0]">
      <PageHero
        eyebrow="Potensi Pariwisata Unggulan"
        breadcrumb="Wisata"
        title="Wisata Alam &"
        highlight="Puncak B29"
        description="Menyaksikan lautan awan dari ketinggian 2.900 MDPL, bentangan perbukitan hijau B30, kesegaran agrowisata dataran tinggi, serta kearifan budaya Suku Tengger."
        backgroundImage={villageAssets.bromo}
        backgroundAlt="Lautan awan menyelimuti lembah dan terasering Desa Argosari"
        metaItems={[
          { label: "Puncak B29", value: "2.900 m" },
          { label: "Destinasi", value: "4 Pilihan" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-24">
        {/* =================================================================== */}
        {/* 1. FLAGSHIP QR-ONE ARGOSARI DIGITAL MAP PORTAL */}
        {/* =================================================================== */}
        <section className="relative rounded-[2.25rem] overflow-hidden bg-[#0A120D] text-white editorial-card border border-[#15261C]/15 group">
          <div className="absolute inset-0 z-0">
            <img
              src={villageAssets.semeru}
              alt="Fajar Gunung Semeru dari Puncak B29 Argosari"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0A120D]/95 via-[#0A120D]/80 to-[#0A120D]/40" />
            <div className="absolute inset-0 film-grain pointer-events-none" />
          </div>

          <div className="relative z-10 p-8 sm:p-14 lg:p-16 max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#D4A359]/20 border border-[#D4A359]/45 text-[#E8C98F] font-mono-tech text-[11px] uppercase tracking-[0.2em]">
              <Map className="w-3.5 h-3.5" />
              <span>Peta Digital Resmi Desa Argosari</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight leading-[1.06]">
              Peta Wisata & Panduan Rute{" "}
              <span className="italic text-[#E8C98F]">Negeri di Atas Awan</span>
            </h2>

            <p className="text-sm sm:text-base text-white/75 leading-relaxed font-light max-w-2xl">
              Akses panduan rute menuju Puncak B29 & B30, titik homestay warga, warung kuliner
              hangat, hingga spot foto terbaik secara instan melalui portal navigasi resmi
              QR-ONE Argosari.
            </p>

            <div className="pt-2">
              <a
                href={villageInfo.contact.qrOneLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4.5 rounded-full bg-gradient-to-r from-[#E8C98F] via-[#F0D8A6] to-[#D4A359] hover:brightness-105 text-[#0A120D] font-bold text-sm sm:text-base shadow-[0_16px_40px_-10px_rgba(212,163,89,0.55)] transition-all duration-300 group/btn"
              >
                <Compass className="w-5 h-5" />
                <span>QR-ONE ARGOSARI | Peta Wisata Desa Argosari</span>
                <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            <p className="font-mono-tech text-[11px] text-[#8CC482]/90">
              * Membuka portal peta navigasi wisata resmi di tab baru.
            </p>
          </div>
        </section>

        {/* =================================================================== */}
        {/* 2. EDITORIAL DESTINATIONS SHOWCASE */}
        {/* =================================================================== */}
        <section className="space-y-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-8 bg-[#D4A359]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#5A8F56] font-semibold">
                Destinasi Pilihan
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#15261C]">
              Ragam Pesona <span className="italic text-[#5A8F56]">Wisata Argosari</span>
            </h2>
          </div>

          <div className="space-y-8">
            {tourismSpots.map((spot, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.article
                  key={spot.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.65 }}
                  className="grid grid-cols-1 lg:grid-cols-12 rounded-[2rem] overflow-hidden bg-white border border-[#15261C]/8 editorial-card group"
                >
                  <div
                    className={`lg:col-span-6 relative min-h-[300px] sm:min-h-[380px] overflow-hidden ${
                      isReversed ? "lg:order-2" : ""
                    }`}
                  >
                    <img
                      src={spot.image}
                      alt={spot.name}
                      loading="lazy"
                      className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-1000"
                    />
                    <div className="absolute top-5 left-5 flex flex-wrap gap-2">
                      <span className="px-3.5 py-1.5 rounded-full bg-[#0A120D]/80 backdrop-blur-md text-[#E8C98F] font-mono-tech text-[11px] uppercase tracking-wider border border-white/15">
                        {spot.tag}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 p-8 sm:p-11 flex flex-col justify-between gap-6 ${
                      isReversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5A8F56] font-semibold">
                          0{idx + 1} · {spot.subtitle}
                        </span>
                      </div>

                      <h3 className="font-display text-3xl sm:text-4xl font-semibold text-[#15261C] leading-tight">
                        {spot.name}
                      </h3>

                      <p className="text-sm sm:text-base text-[#3D4E42] leading-relaxed">
                        {spot.desc}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        <div className="p-3.5 rounded-2xl bg-[#F6F5F0] flex items-center gap-3">
                          <Mountain className="w-4 h-4 text-[#5A8F56] shrink-0" />
                          <div>
                            <div className="text-[10px] uppercase tracking-wider text-[#55665B]">
                              Elevasi / Lokasi
                            </div>
                            <div className="font-mono-tech text-xs font-semibold text-[#15261C]">
                              {spot.elevation}
                            </div>
                          </div>
                        </div>

                        <div className="p-3.5 rounded-2xl bg-[#F6F5F0] flex items-center gap-3">
                          <Clock className="w-4 h-4 text-[#B58238] shrink-0" />
                          <div>
                            <div className="text-[10px] uppercase tracking-wider text-[#55665B]">
                              Waktu Terbaik
                            </div>
                            <div className="font-mono-tech text-xs font-semibold text-[#15261C]">
                              {spot.bestTime}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#15261C]/8 flex items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#55665B]">
                        <MapPin className="w-3.5 h-3.5 text-[#5A8F56]" />
                        Argosari, Kec. Senduro
                      </span>

                      <a
                        href={villageInfo.contact.qrOneLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#15261C] hover:text-[#5A8F56] transition-colors"
                      >
                        <span>Lihat Rute di QR-ONE</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        {/* =================================================================== */}
        {/* 3. PANDUAN KUNJUNGAN DATARAN TINGGI */}
        {/* =================================================================== */}
        <section className="rounded-[2.25rem] bg-[#15261C] text-white p-8 sm:p-12 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#E8C98F]">
                Tips Wisatawan
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-medium">
                Panduan Berkunjung ke <span className="italic text-[#8CC482]">Dataran Tinggi</span>
              </h2>
            </div>
            <span className="font-mono-tech text-xs text-white/55">
              Argosari · Senduro · Lumajang
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visitorTips.map((tip) => (
              <div
                key={tip.title}
                className="p-6 rounded-2xl bg-white/[0.05] border border-white/10 space-y-3"
              >
                <span className="inline-block font-mono-tech text-xs font-semibold px-3 py-1 rounded-full bg-[#D4A359]/20 text-[#E8C98F] border border-[#D4A359]/30">
                  {tip.metric}
                </span>
                <h3 className="font-display text-2xl font-medium text-white">{tip.title}</h3>
                <p className="text-xs text-white/70 leading-relaxed">{tip.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
