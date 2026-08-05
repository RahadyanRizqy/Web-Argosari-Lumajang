import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import {
  Users, Home as HomeIcon, UserCheck, Heart,
  MapPin, ChevronDown, Sparkles, ArrowRight,
  ExternalLink, Compass, ShieldCheck
} from 'lucide-react';
import { villageInfo, populationStats, filmStripImages } from '../data/villageData';

// Custom CountUp Component for animated population numbers
function Counter({ value, duration = 2 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = parseInt(value, 10);
    if (start === end) return;

    let totalMiliseconds = duration * 1000;
    let incrementTime = (totalMiliseconds / end) * 4;

    let timer = setInterval(() => {
      start += Math.ceil(end / 50);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, Math.max(incrementTime, 20));

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{count.toLocaleString('id-ID')}</span>;
}

export default function Home() {
  return (
    <div className="min-h-screen bg-white">

      {/* ========================================================================= */}
      {/* HERO SECTION */}
      {/* ========================================================================= */}
      <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">

        {/* Fullscreen Hero Image background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&q=80&w=1920"
            alt="Puncak B29 Desa Argosari Lumajang"
            className="w-full h-full object-cover scale-105 animate-pulse transition-transform duration-10000"
          />
          {/* Elegant Dark & Green Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#20331D] via-[#20331D]/50 to-black/40" />
          <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/60" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white space-y-6 pt-16">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 shadow-xl text-emerald-200 text-xs sm:text-sm font-medium"
          >
            <Sparkles className="w-4 h-4 text-emerald-300 animate-spin" />
            <span>Pemerintahan Desa Argosari • Senduro, Lumajang</span>
          </motion.div>

          {/* Main Title */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight sm:leading-none text-white drop-shadow-lg"
          >
            Selamat Datang di <br />
            <span className="bg-gradient-to-r from-emerald-200 via-white to-[#86C17C] bg-clip-text text-transparent">
              Desa Argosari
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-base sm:text-xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed drop-shadow"
          >
            Pesona keasrian kawasan agrowisata budaya Tengger di Ketinggian 2.200 MDPL. Pintu gerbang Puncak B29 <span className="font-semibold text-white">"Negeri di Atas Awan"</span>.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
          >
            <NavLink
              to="/profil"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#619958] hover:bg-[#619958]/90 text-white font-semibold shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <span>Jelajahi Profil Desa</span>
              <ArrowRight className="w-4 h-4" />
            </NavLink>

            <NavLink
              to="/wisata"
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white/15 hover:bg-white/25 text-white font-semibold backdrop-blur-md border border-white/30 transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Compass className="w-4 h-4 text-emerald-300" />
              <span>Destinasi Wisata</span>
            </NavLink>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-white/80 cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight - 80, behavior: 'smooth' })}
        >
          <span className="text-xs uppercase tracking-widest font-medium">Gulir ke bawah</span>
          <ChevronDown className="w-6 h-6 text-[#86C17C]" />
        </motion.div>
      </section>

      {/* ========================================================================= */}
      {/* EXPLORE VILLAGE SECTION (Film-Strip Gallery) */}
      {/* ========================================================================= */}
      <section className="py-20 bg-gradient-to-b from-[#20331D] to-[#162514] text-white relative overflow-hidden">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center space-y-3">
          <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#619958]/30 text-emerald-300 border border-[#619958]/40 uppercase tracking-widest inline-block">
            Galeri Film-Strip Interaktif
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Eksplorasi Keindahan Desa Argosari
          </h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-xl mx-auto font-light">
            Sentuh atau sorot gambar di bawah ini untuk menghentikan gulir otomatis dan menikmati keasrian suasana desa.
          </p>
        </div>

        {/* Moving Film-Strip Container */}
        <div className="relative w-full overflow-hidden py-4">

          {/* Edge Gradient Fades */}
          <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-[#20331D] to-transparent z-10 pointer-events-none" />
          <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-[#162514] to-transparent z-10 pointer-events-none" />

          <div className="flex gap-6 w-max animate-infinite-scroll hover:[animation-play-state:paused]">
            {/* Repeat array twice for continuous seamless loop */}
            {[...filmStripImages, ...filmStripImages].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="w-72 sm:w-80 h-96 rounded-2xl overflow-hidden relative group shrink-0 border border-white/10 shadow-2xl transition-all duration-500 hover:scale-105 hover:border-[#619958] cursor-pointer"
              >
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />

                {/* Overlay Card Details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-6 flex flex-col justify-end opacity-90 group-hover:opacity-100 transition-opacity">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#619958] text-white w-fit mb-2 shadow">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-bold text-white leading-snug group-hover:text-emerald-300 transition-colors">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* POPULATION STATISTICS SECTION */}
      {/* ========================================================================= */}
      <section className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-2xl mx-auto space-y-3 mb-16">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#619958]/15 text-[#20331D] border border-[#619958]/30 uppercase tracking-widest inline-block">
              Demografi Desa
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20331D]">
              Statistik Kependudukan
            </h2>
            <p className="text-gray-600 text-sm sm:text-base">
              Data statistik kependudukan resmi Desa Argosari tahun ini.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Card 1: Total Population */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-3xl card-shadow border border-slate-100 relative overflow-hidden group transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#20331D]/10 flex items-center justify-center text-[#20331D] mb-6 group-hover:bg-[#20331D] group-hover:text-white transition-colors duration-300">
                <Users className="w-7 h-7" />
              </div>
              <div className="text-4xl font-extrabold text-[#20331D] mb-2 tracking-tight">
                <Counter value={populationStats.totalPopulation} />
              </div>
              <div className="text-base font-semibold text-slate-800">Jumlah Penduduk</div>
              <div className="text-xs text-slate-500 mt-1">Jiwa terdaftar resmi</div>
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#619958]/5 rounded-bl-full pointer-events-none" />
            </motion.div>

            {/* Card 2: Families */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-3xl card-shadow border border-slate-100 relative overflow-hidden group transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#619958]/15 flex items-center justify-center text-[#619958] mb-6 group-hover:bg-[#619958] group-hover:text-white transition-colors duration-300">
                <HomeIcon className="w-7 h-7" />
              </div>
              <div className="text-4xl font-extrabold text-[#20331D] mb-2 tracking-tight">
                <Counter value={populationStats.families} />
              </div>
              <div className="text-base font-semibold text-slate-800">Kepala Keluarga</div>
              <div className="text-xs text-slate-500 mt-1">KK bermukim</div>
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#619958]/5 rounded-bl-full pointer-events-none" />
            </motion.div>

            {/* Card 3: Male */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-3xl card-shadow border border-slate-100 relative overflow-hidden group transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <UserCheck className="w-7 h-7" />
              </div>
              <div className="text-4xl font-extrabold text-[#20331D] mb-2 tracking-tight">
                <Counter value={populationStats.male} />
              </div>
              <div className="text-base font-semibold text-slate-800">Laki-Laki</div>
              <div className="text-xs text-slate-500 mt-1">Jiwa Laki-Laki</div>
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full pointer-events-none" />
            </motion.div>

            {/* Card 4: Female */}
            <motion.div
              whileHover={{ y: -8 }}
              className="bg-white p-8 rounded-3xl card-shadow border border-slate-100 relative overflow-hidden group transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-500/10 flex items-center justify-center text-rose-500 mb-6 group-hover:bg-rose-500 group-hover:text-white transition-colors duration-300">
                <Heart className="w-7 h-7" />
              </div>
              <div className="text-4xl font-extrabold text-[#20331D] mb-2 tracking-tight">
                <Counter value={populationStats.female} />
              </div>
              <div className="text-base font-semibold text-slate-800">Perempuan</div>
              <div className="text-xs text-slate-500 mt-1">Jiwa Perempuan</div>
              <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/5 rounded-bl-full pointer-events-none" />
            </motion.div>

          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* INTERACTIVE VILLAGE MAP SECTION */}
      {/* ========================================================================= */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Map Information Left */}
            <div className="lg:col-span-5 space-y-6">
              <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#20331D]/10 text-[#20331D] border border-[#20331D]/20 uppercase tracking-widest inline-block">
                Peta Wilayah
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#20331D] leading-tight">
                Peta Interaktif Desa Argosari
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Desa Argosari berjarak sekitar 40 km dari pusat Kota Lumajang. Berada di ketinggian 2.200 MDPL dengan topografi perbukitan nan hijau serta akses langsung menuju kawasan Bromo Tengger Semeru.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="p-3 rounded-xl bg-[#619958] text-white">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">Lokasi Geografis</h4>
                    <p className="text-xs text-slate-500">Kec. Senduro, Kab. Lumajang, Jawa Timur</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="p-3 rounded-xl bg-[#20331D] text-white">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">Wilayah Terdaftar</h4>
                    <p className="text-xs text-slate-500">11 RT • 4 RW • Luas Wilayah 274.565 Ha</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href={villageInfo.contact.qrOneLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[#20331D] hover:bg-[#619958] text-white font-semibold transition-all shadow-lg hover:shadow-xl"
                >
                  <span>Jelajahi Web Wisata Argosari</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Embedded Google Map Right */}
            <div className="lg:col-span-7">
              <div className="relative rounded-3xl overflow-hidden card-shadow border-4 border-slate-100 bg-slate-100 h-[420px] sm:h-[500px]">
                <iframe
                  title="Peta Desa Argosari"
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
      </section>

    </div>
  );
}
