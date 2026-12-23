import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { NavLink } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  MapPin,
  Users,
  Home as HomeIcon,
  UserCheck,
  Heart,
  Mountain,
  Thermometer,
  Layers,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
  ZoomIn,
} from "lucide-react";
import {
  villageInfo,
  villageAssets,
  heroScenes,
  populationStats,
  filmStripImages,
  tourismSpots,
} from "../data/villageData";
import LightboxModal from "../components/LightboxModal";

function AnimatedCounter({ value, duration = 1600 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let startTime = null;
    let frameId;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, value, duration]);

  return <span ref={ref}>{display.toLocaleString("id-ID")}</span>;
}

export default function Home() {
  const [activeScene, setActiveScene] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Auto-cycle hero scenes gently
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveScene((prev) => (prev + 1) % heroScenes.length);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const currentScene = heroScenes[activeScene];

  const malePct = ((populationStats.male / populationStats.totalPopulation) * 100).toFixed(2);
  const femalePct = ((populationStats.female / populationStats.totalPopulation) * 100).toFixed(2);

  return (
    <div className="min-h-screen bg-[#F6F5F0]">
      {/* ===================================================================== */}
      {/* 1. CINEMATIC FULL-VIEWPORT HERO */}
      {/* ===================================================================== */}
      <section className="relative min-h-[680px] md:h-[100svh] md:max-h-[1020px] w-full overflow-hidden bg-[#0A120D] flex flex-col justify-between">
        {/* Static Real-Photo Crossfade Background */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentScene.id}
              src={currentScene.image}
              alt={currentScene.alt}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-center"
            />
          </AnimatePresence>

          {/* Cinematic Atmospheric Veils */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0A120D]/68 via-[#0A120D]/32 to-[#0A120D]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A120D]/78 via-[#0A120D]/30 to-transparent" />

          {/* Soft Drifting Mountain Mist */}
          <div className="pointer-events-none absolute -bottom-16 -left-20 w-[75vw] h-[42vh] rounded-full bg-[#8CC482]/12 blur-[120px] animate-mist" />
          <div className="pointer-events-none absolute top-1/4 right-0 w-[45vw] h-[35vh] rounded-full bg-[#D4A359]/10 blur-[120px]" />
          <div className="absolute inset-0 film-grain pointer-events-none" />
        </div>

        {/* Main Hero Editorial Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-10 flex-1 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
            {/* Left Monumental Typography */}
            <div className="lg:col-span-8 min-w-0 space-y-5 sm:space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#0A120D]/55 backdrop-blur-md border border-white/20 max-w-full"
              >
                <span className="w-2 h-2 rounded-full bg-[#D4A359] shadow-[0_0_10px_#D4A359] shrink-0" />
                <span className="font-mono-tech text-[10px] sm:text-[11px] uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#F2DCAD] truncate">
                  Pemerintahan Desa Argosari · Senduro
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="font-display text-[2.75rem] sm:text-7xl lg:text-[5.5rem] font-medium tracking-tight text-white leading-[1.02] sm:leading-[0.98]"
              >
                Negeri di Atas Awan,
                <br />
                <span className="italic bg-gradient-to-r from-[#F6E3BC] via-white to-[#A8D8A0] bg-clip-text text-transparent">
                  Desa Argosari
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.12 }}
                className="text-sm sm:text-lg text-white/90 max-w-xl leading-relaxed font-light"
              >
                Bersemayam di lereng agung Pegunungan Bromo Tengger Semeru pada ketinggian{" "}
                <span className="text-white font-semibold">2.200 MDPL</span>. Harmoni kearifan Suku
                Tengger, kesuburan tanah vulkanik, dan gerbang utama menuju fajar Puncak B29.
              </motion.p>

              {/* Hero CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.18 }}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1"
              >
                <NavLink
                  to="/profil"
                  className="group inline-flex items-center justify-center gap-3 px-7 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#E8C98F] to-[#D4A359] hover:from-[#F2DCAD] hover:to-[#DFB169] text-[#0A120D] font-semibold text-sm tracking-wide shadow-[0_14px_32px_-8px_rgba(212,163,89,0.5)] transition-all duration-300"
                >
                  <span>Jelajahi Profil Desa</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </NavLink>

                <NavLink
                  to="/wisata"
                  className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-[#0A120D]/55 hover:bg-white/15 text-white font-medium text-sm tracking-wide backdrop-blur-md border border-white/25 transition-all duration-300"
                >
                  <Compass className="w-4 h-4 text-[#8CC482]" />
                  <span>Destinasi Wisata B29</span>
                </NavLink>
              </motion.div>
            </div>

            {/* Right Interactive Scene Selector */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="lg:col-span-4 min-w-0 flex flex-col items-start lg:items-end gap-2.5"
            >
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.24em] text-[#E8C98F]/90">
                Suasana Alam Argosari
              </div>
              <div className="w-full max-w-sm rounded-2xl bg-[#0A120D]/80 backdrop-blur-xl border border-white/18 p-2 space-y-1 shadow-2xl">
                {heroScenes.map((scene, idx) => {
                  const isSelected = idx === activeScene;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => setActiveScene(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl transition-all duration-300 flex items-center justify-between gap-3 cursor-pointer ${
                        isSelected
                          ? "bg-white/15 text-white border border-[#E8C98F]/40"
                          : "text-white/75 hover:text-white hover:bg-white/8 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`font-mono-tech text-[11px] font-semibold ${
                            isSelected ? "text-[#E8C98F]" : "text-white/50"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate">{scene.label}</div>
                          <div className="text-[11px] text-white/65 truncate">{scene.location}</div>
                        </div>
                      </div>
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 transition-all ${
                          isSelected ? "bg-[#E8C98F] scale-110 shadow-[0_0_8px_#E8C98F]" : "bg-white/25"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Alpine Telemetry Bar */}
        <div className="relative z-10 border-t border-white/10 bg-[#0A120D]/65 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
              <div className="flex items-center gap-2">
                <Mountain className="w-3.5 h-3.5 text-[#D4A359]" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/55">
                  Elevasi
                </span>
                <span className="font-mono-tech text-xs text-white font-medium">
                  {villageInfo.elevation}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Thermometer className="w-3.5 h-3.5 text-[#8CC482]" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-white/55">
                  Suhu
                </span>
                <span className="font-mono-tech text-xs text-white font-medium">
                  ~{villageInfo.temperature}
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4A359]" />
                <span className="font-mono-tech text-xs text-white/80">
                  {villageInfo.coordinates}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                window.scrollTo({ top: window.innerHeight - 64, behavior: "smooth" })
              }
              className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-[#E8C98F] transition-colors cursor-pointer"
            >
              <span>Gulir Eksplorasi</span>
              <ChevronDown className="w-4 h-4 text-[#D4A359] animate-bounce" />
            </button>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 2. EDITORIAL PRELUDE — "ARGO · SARI" */}
      {/* ===================================================================== */}
      <div className="relative bg-[#F6F5F0]">
      <section className="py-24 sm:py-32 bg-[#F6F5F0] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
            {/* Editorial Narrative Left */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.75 }}
              className="lg:col-span-6 space-y-7"
            >
              <div className="inline-flex items-center gap-3">
                <span className="h-px w-10 bg-[#D4A359]" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#5A8F56] font-semibold">
                  Filosofi & Identitas Desa
                </span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-[#15261C] leading-[1.06] tracking-tight">
                <span className="italic text-[#5A8F56]">Argo</span> berarti Gunung,{" "}
                <span className="italic text-[#B58238]">Sari</span> berarti Inti Kebaikan.
              </h2>

              <p className="text-base text-[#36463B] leading-relaxed">
                Desa Argosari bukan sekadar bentang alam megah di kaki Bromo Tengger Semeru—ia
                adalah ruang hidup yang menyatukan keteduhan hutan cemara, tanah vulkanik Andosol
                yang menghidupi pertanian kentang dan sayuran unggulan, serta keluhuran tradisi Suku
                Tengger yang diwariskan lintas generasi.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-[#ECE9E0]/70 border border-[#15261C]/8">
                  <div className="font-display text-2xl font-semibold text-[#15261C]">Andosol</div>
                  <p className="text-xs text-[#4C5E52] mt-1">Tanah vulkanik sangat subur</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#ECE9E0]/70 border border-[#15261C]/8">
                  <div className="font-display text-2xl font-semibold text-[#15261C]">Tengger</div>
                  <p className="text-xs text-[#4C5E52] mt-1">Kearifan lokal & gotong royong</p>
                </div>
                <div className="p-4 rounded-2xl bg-[#ECE9E0]/70 border border-[#15261C]/8">
                  <div className="font-display text-2xl font-semibold text-[#15261C]">2.900 m</div>
                  <p className="text-xs text-[#4C5E52] mt-1">Gerbang puncak awan B29</p>
                </div>
              </div>

              <div className="pt-2">
                <NavLink
                  to="/profil"
                  className="group inline-flex items-center gap-3 text-sm font-semibold text-[#15261C] hover:text-[#5A8F56] transition-colors"
                >
                  <span className="border-b border-[#15261C]/30 group-hover:border-[#5A8F56] pb-1">
                    Baca Sejarah & Struktur Pemerintahan
                  </span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </NavLink>
              </div>
            </motion.div>

            {/* Layered Photographic Diptych Right */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-[2rem] overflow-hidden editorial-card border border-[#15261C]/10 aspect-[4/3]">
                <img
                  src={villageAssets.argosari}
                  alt="Lembah hijau Desa Argosari di pagi hari"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A120D]/55 via-transparent to-transparent" />
                <div className="absolute top-5 left-5 px-3.5 py-1.5 rounded-full bg-[#0A120D]/75 backdrop-blur-md border border-white/15 font-mono-tech text-[11px] text-[#E8C98F]">
                  Lembah Argosari · 2.200 MDPL
                </div>
              </div>

              {/* Overlapping Cultural Inset Card */}
              <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-8 sm:-left-8 w-full sm:w-64 rounded-2xl overflow-hidden bg-[#0A120D] border-4 border-[#F6F5F0] shadow-2xl">
                <div className="aspect-[16/10] sm:aspect-[4/3] overflow-hidden">
                  <img
                    src={villageAssets.karo}
                    alt="Tradisi adat Suku Tengger Desa Argosari"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-3.5 text-white">
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#D4A359]">
                    Warisan Adat
                  </div>
                  <div className="font-display text-lg leading-tight mt-0.5">
                    Tradisi Luhur Suku Tengger
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. GALERI FILM-STRIP INTERAKTIF 1:1 (DARK OBSIDIAN CHAPTER) */}
      {/* ===================================================================== */}
      <section id="film-strip" className="py-24 sm:py-28 bg-[#0A120D] text-white relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 film-grain" />
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[240px] bg-[#5A8F56]/12 blur-[120px] rounded-full" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-8 bg-[#D4A359]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#D4A359]">
                Galeri Film-Strip Sinematik
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium tracking-tight text-white leading-tight">
              Potret Kehidupan <span className="italic text-[#8CC482]">di Atas Awan</span>
            </h2>
            <p className="text-sm sm:text-base text-white/70 font-light">
              Arahkan kursor untuk menjeda guliran, atau klik bingkai foto untuk menikmati detail
              visual Desa Argosari dalam layar penuh.
            </p>
          </div>

          <NavLink
            to="/galeri"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-white/8 hover:bg-white/15 border border-white/15 text-xs font-semibold tracking-wide text-white transition-all self-start md:self-auto"
          >
            <span>Lihat Semua Galeri</span>
            <ArrowUpRight className="w-4 h-4 text-[#E8C98F]" />
          </NavLink>
        </div>

        {/* Continuous Right-to-Left 1:1 Film-Strip Track */}
        <div className="relative w-full border-y border-white/10 bg-[#060B08]/80 py-6 sm:py-8">
          {/* Top & Bottom Subtle Cinema Sprocket Rails */}
          <div className="pointer-events-none absolute top-2.5 inset-x-0 h-1.5 film-sprockets opacity-75" />
          <div className="pointer-events-none absolute bottom-2.5 inset-x-0 h-1.5 film-sprockets opacity-75" />

          {/* Edge Atmospheric Fades */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-36 bg-gradient-to-r from-[#0A120D] via-[#0A120D]/80 to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-36 bg-gradient-to-l from-[#0A120D] via-[#0A120D]/80 to-transparent z-10" />

          <div className="overflow-hidden py-3">
            <div className="flex gap-5 sm:gap-6 w-max animate-marquee">
              {[...filmStripImages, ...filmStripImages].map((item, idx) => {
                const originalIndex = idx % filmStripImages.length;
                return (
                  <button
                    key={`${item.id}-${idx}`}
                    type="button"
                    onClick={() => setLightboxIndex(originalIndex)}
                    className="text-left w-64 sm:w-72 md:w-80 aspect-square rounded-2xl overflow-hidden relative group shrink-0 border border-white/12 hover:border-[#E8C98F]/70 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.85)] transition-all duration-500 cursor-pointer bg-[#111D15] ring-1 ring-inset ring-white/10"
                  >
                    <img
                      src={item.url}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 ease-out"
                    />

                    {/* Subtle Framing Overlay preserving 1:1 Landscape Clarity */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A120D]/90 via-[#0A120D]/15 to-transparent p-5 flex flex-col justify-between">
                      <div className="flex items-center justify-between">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-mono-tech uppercase tracking-[0.16em] bg-[#0A120D]/75 backdrop-blur-md text-[#E8C98F] border border-white/15">
                          0{originalIndex + 1} · {item.category}
                        </span>
                        <span className="p-2 rounded-full bg-[#0A120D]/65 backdrop-blur-md border border-white/15 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <ZoomIn className="w-3.5 h-3.5" />
                        </span>
                      </div>

                      <div className="space-y-0.5">
                        <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8CC482]">
                          {item.location}
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-medium text-white leading-snug group-hover:text-[#E8C98F] transition-colors line-clamp-2">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. DEMOGRAPHICS & POPULATION STATS (EDITORIAL BENTO) */}
      {/* ===================================================================== */}
      <section className="py-24 sm:py-28 bg-[#F6F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#5A8F56] font-semibold">
                Demografi Resmi Desa
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#15261C] tracking-tight">
                Statistik Kependudukan <span className="italic text-[#5A8F56]">Argosari</span>
              </h2>
            </div>

            <NavLink
              to="/infografis"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#15261C] hover:text-[#5A8F56] transition-colors"
            >
              <span>Buka Infografis Lengkap</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </NavLink>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Total Population (Featured Dark Moss Card) */}
            <motion.div
              whileHover={{ y: -6 }}
              className="rounded-3xl p-8 bg-gradient-to-br from-[#15261C] to-[#0A120D] text-white editorial-card relative overflow-hidden flex flex-col justify-between min-h-[230px]"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-white/10 border border-white/10 text-[#E8C98F]">
                  <Users className="w-5 h-5" />
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8CC482]">
                  Total Jiwa
                </span>
              </div>
              <div className="pt-8">
                <div className="font-display text-5xl font-semibold tracking-tight text-white">
                  <AnimatedCounter value={populationStats.totalPopulation} />
                </div>
                <div className="text-sm font-medium text-white/85 mt-1">Jumlah Penduduk</div>
                <div className="text-xs text-white/50 mt-0.5">Terdaftar resmi di Desa Argosari</div>
              </div>
            </motion.div>

            {/* Families */}
            <motion.div
              whileHover={{ y: -6 }}
              className="rounded-3xl p-8 bg-white editorial-card editorial-card-hover border border-[#15261C]/8 flex flex-col justify-between min-h-[230px]"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-[#5A8F56]/12 text-[#5A8F56]">
                  <HomeIcon className="w-5 h-5" />
                </div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#5A8F56]">
                  11 RT · 4 RW
                </span>
              </div>
              <div className="pt-8">
                <div className="font-display text-5xl font-semibold tracking-tight text-[#15261C]">
                  <AnimatedCounter value={populationStats.families} />
                </div>
                <div className="text-sm font-semibold text-[#15261C] mt-1">Kepala Keluarga</div>
                <div className="text-xs text-[#55665B] mt-0.5">Kartu Keluarga bermukim</div>
              </div>
            </motion.div>

            {/* Male */}
            <motion.div
              whileHover={{ y: -6 }}
              className="rounded-3xl p-8 bg-white editorial-card editorial-card-hover border border-[#15261C]/8 flex flex-col justify-between min-h-[230px]"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-[#15261C]/8 text-[#15261C]">
                  <UserCheck className="w-5 h-5" />
                </div>
                <span className="font-mono-tech text-[11px] font-semibold text-[#15261C]/70">
                  {malePct}%
                </span>
              </div>
              <div className="pt-8">
                <div className="font-display text-5xl font-semibold tracking-tight text-[#15261C]">
                  <AnimatedCounter value={populationStats.male} />
                </div>
                <div className="text-sm font-semibold text-[#15261C] mt-1">Laki-Laki</div>
                <div className="text-xs text-[#55665B] mt-0.5">Jiwa penduduk laki-laki</div>
              </div>
            </motion.div>

            {/* Female */}
            <motion.div
              whileHover={{ y: -6 }}
              className="rounded-3xl p-8 bg-white editorial-card editorial-card-hover border border-[#15261C]/8 flex flex-col justify-between min-h-[230px]"
            >
              <div className="flex items-center justify-between">
                <div className="p-3 rounded-2xl bg-[#D4A359]/15 text-[#B58238]">
                  <Heart className="w-5 h-5" />
                </div>
                <span className="font-mono-tech text-[11px] font-semibold text-[#B58238]">
                  {femalePct}%
                </span>
              </div>
              <div className="pt-8">
                <div className="font-display text-5xl font-semibold tracking-tight text-[#15261C]">
                  <AnimatedCounter value={populationStats.female} />
                </div>
                <div className="text-sm font-semibold text-[#15261C] mt-1">Perempuan</div>
                <div className="text-xs text-[#55665B] mt-0.5">Jiwa penduduk perempuan</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. CURATED DESTINATIONS PREVIEW */}
      {/* ===================================================================== */}
      <section className="py-24 bg-[#ECE9E0] border-y border-[#15261C]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-2xl">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#5A8F56] font-semibold">
                Pesona Pariwisata & Budaya
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#15261C] leading-tight">
                Destinasi Unggulan <span className="italic text-[#B58238]">Pegunungan Tengger</span>
              </h2>
            </div>

            <NavLink
              to="/wisata"
              className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#15261C] hover:bg-[#1E3728] text-white text-xs font-semibold tracking-wide transition-colors self-start md:self-auto"
            >
              <span>Jelajahi Halaman Wisata</span>
              <ArrowRight className="w-4 h-4 text-[#E8C98F]" />
            </NavLink>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Hero Destination Card (B29) */}
            <NavLink
              to="/wisata"
              className="lg:col-span-7 group relative rounded-[2rem] overflow-hidden min-h-[420px] editorial-card bg-[#0A120D]"
            >
              <img
                src={tourismSpots[0].image}
                alt={tourismSpots[0].name}
                loading="lazy"
                className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A120D]/92 via-[#0A120D]/30 to-transparent" />
              <div className="relative z-10 h-full p-8 sm:p-10 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#D4A359] text-[#0A120D] font-mono-tech text-[11px] font-semibold uppercase tracking-wider">
                    {tourismSpots[0].tag}
                  </span>
                  <span className="font-mono-tech text-xs text-white/85 bg-[#0A120D]/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/15">
                    {tourismSpots[0].elevation}
                  </span>
                </div>

                <div className="space-y-2.5 max-w-lg">
                  <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#E8C98F]">
                    {tourismSpots[0].subtitle}
                  </div>
                  <h3 className="font-display text-3xl sm:text-4xl font-medium text-white">
                    {tourismSpots[0].name}
                  </h3>
                  <p className="text-sm text-white/75 leading-relaxed line-clamp-3">
                    {tourismSpots[0].desc}
                  </p>
                </div>
              </div>
            </NavLink>

            {/* Right Stack of 3 Destinations */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              {tourismSpots.slice(1).map((spot) => (
                <NavLink
                  key={spot.id}
                  to="/wisata"
                  className="group flex items-center gap-5 p-4 rounded-3xl bg-[#F6F5F0] hover:bg-white border border-[#15261C]/8 editorial-card-hover transition-all"
                >
                  <div className="w-28 h-28 rounded-2xl overflow-hidden shrink-0">
                    <img
                      src={spot.image}
                      alt={spot.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="space-y-1 min-w-0">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5A8F56] font-semibold">
                      {spot.tag} · {spot.elevation}
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-[#15261C] group-hover:text-[#5A8F56] transition-colors truncate">
                      {spot.name}
                    </h3>
                    <p className="text-xs text-[#4C5E52] line-clamp-2 leading-relaxed">
                      {spot.desc}
                    </p>
                  </div>
                </NavLink>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. INTERACTIVE MAP & ACCESS SECTION */}
      {/* ===================================================================== */}
      <section className="py-24 sm:py-28 bg-[#F6F5F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#5A8F56] font-semibold">
                Peta Wilayah & Akses
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#15261C] leading-[1.06]">
                Peta Interaktif <span className="italic text-[#5A8F56]">Desa Argosari</span>
              </h2>
              <p className="text-sm sm:text-base text-[#3D4E42] leading-relaxed">
                Berjarak sekitar 40 km dari pusat Kota Lumajang, Desa Argosari berada di ketinggian
                2.200 MDPL dengan topografi perbukitan hijau yang terhubung langsung ke kawasan
                Taman Nasional Bromo Tengger Semeru.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-[#15261C]/8 editorial-card">
                  <div className="p-2.5 rounded-xl bg-[#15261C] text-[#E8C98F] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#15261C]">Alamat Kantor Desa</h3>
                    <p className="text-xs text-[#4C5E52] mt-0.5 leading-relaxed">
                      {villageInfo.contact.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-[#15261C]/8 editorial-card">
                  <div className="p-2.5 rounded-xl bg-[#5A8F56] text-white shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#15261C]">Administrasi Wilayah</h3>
                    <p className="text-xs text-[#4C5E52] mt-0.5">
                      11 RT · 4 RW · Luas Wilayah 274.565 Ha · Jenis Tanah Andosol
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={villageInfo.contact.qrOneLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#15261C] hover:bg-[#5A8F56] text-white text-sm font-semibold transition-all duration-300 shadow-lg"
                >
                  <span>Jelajahi Portal Wisata QR-ONE</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[2rem] overflow-hidden bg-[#0A120D] p-2.5 editorial-card border border-[#15261C]/15">
                <div className="flex items-center justify-between px-4 py-2.5 text-white/70">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px]">
                    <Layers className="w-3.5 h-3.5 text-[#D4A359]" />
                    <span>ARGOSARI, SENDURO, LUMAJANG</span>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[#8CC482]">
                    {villageInfo.coordinates}
                  </span>
                </div>
                <div className="rounded-[1.4rem] overflow-hidden h-[400px] sm:h-[470px] bg-[#15261C]">
                  <iframe
                    title="Peta Interaktif Desa Argosari"
                    src={villageInfo.contact.googleMapsEmbed}
                    className="w-full h-full border-0"
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>

      {/* Lightbox for Film-Strip */}
      <LightboxModal
        isOpen={lightboxIndex !== null}
        image={lightboxIndex !== null ? filmStripImages[lightboxIndex] : null}
        currentIndex={lightboxIndex}
        totalCount={filmStripImages.length}
        onClose={() => setLightboxIndex(null)}
        onNext={() =>
          setLightboxIndex((prev) => (prev + 1) % filmStripImages.length)
        }
        onPrev={() =>
          setLightboxIndex(
            (prev) => (prev - 1 + filmStripImages.length) % filmStripImages.length
          )
        }
      />
    </div>
  );
}
