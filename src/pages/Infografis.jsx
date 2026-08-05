import React from 'react';
import { motion } from 'framer-motion';
import {
  BarChart3, Compass, MapPin, Mountain, CloudRain,
  TrendingUp, Thermometer, Layers, Sprout, Beef,
  Hammer, Store, Users, Home, UserCheck, Heart, ArrowUpRight
} from 'lucide-react';
import {
  geographyData, geographicalConditions,
  villageBoundaries, populationStats
} from '../data/villageData';

export default function Infografis() {
  // Map icon component strings to Lucide components
  const getConditionIcon = (iconName) => {
    switch (iconName) {
      case 'Mountain': return <Mountain className="w-6 h-6" />;
      case 'MapPin': return <MapPin className="w-6 h-6" />;
      case 'CloudRain': return <CloudRain className="w-6 h-6" />;
      case 'TrendingUp': return <TrendingUp className="w-6 h-6" />;
      case 'Thermometer': return <Thermometer className="w-6 h-6" />;
      case 'Layers': return <Layers className="w-6 h-6" />;
      default: return <Compass className="w-6 h-6" />;
    }
  };

  const getOccupationIcon = (iconName) => {
    switch (iconName) {
      case 'Sprout': return <Sprout className="w-6 h-6" />;
      case 'Beef': return <Beef className="w-6 h-6" />;
      case 'Hammer': return <Hammer className="w-6 h-6" />;
      case 'Store': return <Store className="w-6 h-6" />;
      default: return <Sprout className="w-6 h-6" />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-24">

      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-r from-[#20331D] via-[#1A2E17] to-[#619958] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 w-96 h-96 bg-emerald-500/10 rounded-full filter blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-white/15 text-emerald-200 border border-white/20 uppercase tracking-widest inline-block">
              Data & Infografis
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Infografis Desa Argosari
            </h1>
            <p className="text-gray-200 text-sm sm:text-base font-light leading-relaxed">
              Ringkasan komprehensif mengenai kondisi geografis, keanekaragaman profesi warga, batas wilayah administratif, dan statistik kependudukan.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

        {/* ========================================================================= */}
        {/* 1. VILLAGE GEOGRAPHY SECTION */}
        {/* ========================================================================= */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#20331D] text-white">
              <MapPin className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#619958] uppercase tracking-wider">Wilayah Lahan & Profesi</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#20331D]">
                Geografi Desa Argosari
              </h2>
            </div>
          </div>

          {/* Key Geographic Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <motion.div whileHover={{ y: -6 }} className="bg-white p-8 rounded-3xl card-shadow border border-slate-100 relative">
              <div className="text-4xl font-extrabold text-[#20331D] mb-1">
                {geographyData.rtCount} <span className="text-xl font-semibold text-[#619958]">RT</span>
              </div>
              <div className="text-[#619958] text-sm font-semibold mb-2">Rukun Tetangga</div>
              <p className="text-xs text-slate-500">Tersebar di 3 wilayah dusun utama desa.</p>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="bg-white p-8 rounded-3xl card-shadow border border-slate-100 relative">
              <div className="text-4xl font-extrabold text-[#20331D] mb-1">
                {geographyData.rwCount} <span className="text-xl font-semibold text-[#619958]">RW</span>
              </div>
              <div className="text-[#619958] text-sm font-semibold mb-2">Rukun Warga</div>
              <p className="text-xs text-slate-500">Unit koordinasi kemasyarakatan desa.</p>
            </motion.div>

            <motion.div whileHover={{ y: -6 }} className="bg-white p-8 rounded-3xl card-shadow border border-slate-100 relative">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#20331D] mb-1">
                {geographyData.areaSize}
              </div>
              <div className="text-[#619958] text-sm font-semibold mb-2">Luas Wilayah Desa</div>
              <p className="text-xs text-slate-500">Kawasan subur lahan pertanian vulkanik.</p>
            </motion.div>

          </div>

          {/* Main Occupations Grid */}
          <div className="bg-white rounded-3xl p-8 card-shadow border border-slate-100 space-y-6">
            <h3 className="text-xl font-bold text-[#20331D]">Mata Pencaharian Utama Warga</h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {geographyData.occupations.map((occ, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/60 hover:bg-emerald-50/50 hover:border-emerald-200 transition-all">
                  <div className="p-3 rounded-xl bg-[#20331D] text-white w-fit mb-3">
                    {getOccupationIcon(occ.icon)}
                  </div>
                  <h4 className="font-bold text-slate-900 text-base">{occ.title}</h4>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{occ.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 2. GEOGRAPHICAL CONDITIONS SECTION */}
        {/* ========================================================================= */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#619958] text-white">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#619958] uppercase tracking-wider">Karakteristik Fisik</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#20331D]">
                Kondisi Geografis Desa
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {geographicalConditions.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-3xl card-shadow border border-slate-100 flex items-start gap-4"
              >
                <div className="p-4 rounded-2xl bg-[#20331D] text-white shrink-0 shadow-md">
                  {getConditionIcon(item.icon)}
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#619958] uppercase tracking-wider mb-1">
                    {item.label}
                  </div>
                  <div className="text-2xl font-extrabold text-[#20331D]">
                    {item.value}
                  </div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">
                    {item.unit}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* 3. VILLAGE BOUNDARIES SECTION */}
        {/* ========================================================================= */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#20331D] text-white">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#619958] uppercase tracking-wider">Batas Administratif</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#20331D]">
                Batas Wilayah Desa
              </h2>
            </div>
          </div>

          {/* Compass Layout Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {/* North Boundary */}
            <motion.div whileHover={{ scale: 1.02 }} className="bg-gradient-to-br from-[#20331D] to-[#2b4427] text-white p-6 rounded-3xl shadow-xl relative">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/20 text-emerald-200">
                  Utara (North)
                </span>
                <ArrowUpRight className="w-5 h-5 text-emerald-300" />
              </div>
              <h3 className="text-lg font-bold mb-1">{villageBoundaries.north.name}</h3>
              <p className="text-xs text-gray-300">{villageBoundaries.north.desc}</p>
            </motion.div>

            {/* East Boundary */}
            <motion.div whileHover={{ scale: 1.02 }} className="bg-white p-6 rounded-3xl card-shadow border border-slate-200 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#619958] border border-emerald-200">
                  Timur (East)
                </span>
                <ArrowUpRight className="w-5 h-5 text-[#619958]" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{villageBoundaries.east.name}</h3>
              <p className="text-xs text-slate-500">{villageBoundaries.east.desc}</p>
            </motion.div>

            {/* South Boundary */}
            <motion.div whileHover={{ scale: 1.02 }} className="bg-white p-6 rounded-3xl card-shadow border border-slate-200 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#619958] border border-emerald-200">
                  Selatan (South)
                </span>
                <ArrowUpRight className="w-5 h-5 text-[#619958]" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{villageBoundaries.south.name}</h3>
              <p className="text-xs text-slate-500">{villageBoundaries.south.desc}</p>
            </motion.div>

            {/* West Boundary */}
            <motion.div whileHover={{ scale: 1.02 }} className="bg-white p-6 rounded-3xl card-shadow border border-slate-200 relative">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-[#619958] border border-emerald-200">
                  Barat (West)
                </span>
                <ArrowUpRight className="w-5 h-5 text-[#619958]" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{villageBoundaries.west.name}</h3>
              <p className="text-xs text-slate-500">{villageBoundaries.west.desc}</p>
            </motion.div>

          </div>
        </section>

        {/* ========================================================================= */}
        {/* 4. POPULATION SUMMARY INFOGRAPHICS */}
        {/* ========================================================================= */}
        <section className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#619958] text-white">
              <BarChart3 className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#619958] uppercase tracking-wider">Demografi Terurai</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#20331D]">
                Ringkasan Populasi Penduduk
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

            <div className="bg-gradient-to-br from-[#20331D] to-[#142212] text-white p-8 rounded-3xl shadow-xl flex flex-col justify-between">
              <div className="p-3 rounded-2xl bg-white/10 w-fit text-emerald-300 mb-4">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="text-4xl font-extrabold text-white mb-1">
                  {populationStats.totalPopulation.toLocaleString('id-ID')}
                </div>
                <div className="text-sm font-semibold text-emerald-200">Total Penduduk</div>
                <div className="text-xs text-gray-400 mt-1">Jiwa terdaftar</div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl card-shadow border border-slate-100 flex flex-col justify-between">
              <div className="p-3 rounded-2xl bg-[#619958]/15 w-fit text-[#619958] mb-4">
                <Home className="w-6 h-6" />
              </div>
              <div>
                <div className="text-4xl font-extrabold text-[#20331D] mb-1">
                  {populationStats.families.toLocaleString('id-ID')}
                </div>
                <div className="text-sm font-semibold text-slate-800">Kepala Keluarga</div>
                <div className="text-xs text-slate-500 mt-1">Kartu Keluarga (KK)</div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl card-shadow border border-slate-100 flex flex-col justify-between">
              <div className="p-3 rounded-2xl bg-rose-50 w-fit text-rose-500 mb-4">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <div className="text-4xl font-extrabold text-[#20331D] mb-1">
                  {populationStats.female.toLocaleString('id-ID')}
                </div>
                <div className="text-sm font-semibold text-slate-800">Perempuan</div>
                <div className="text-xs text-slate-500 mt-1">50.17% dari total penduduk</div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-3xl card-shadow border border-slate-100 flex flex-col justify-between">
              <div className="p-3 rounded-2xl bg-blue-50 w-fit text-blue-600 mb-4">
                <UserCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="text-4xl font-extrabold text-[#20331D] mb-1">
                  {populationStats.male.toLocaleString('id-ID')}
                </div>
                <div className="text-sm font-semibold text-slate-800">Laki-Laki</div>
                <div className="text-xs text-slate-500 mt-1">49.83% dari total penduduk</div>
              </div>
            </div>

          </div>

          {/* Gender Ratio Balance Visual Bar */}
          <div className="bg-white p-8 rounded-3xl card-shadow border border-slate-100 space-y-4">
            <h3 className="font-bold text-slate-800 text-sm">Rasio Keseimbangan Gender Penduduk</h3>

            <div className="h-6 w-full rounded-full bg-slate-100 overflow-hidden flex shadow-inner">
              <div className="h-full bg-[#619958] flex items-center justify-center text-[10px] text-white font-bold" style={{ width: '50.17%' }}>
                Perempuan 1622 (50.17%)
              </div>
              <div className="h-full bg-[#20331D] flex items-center justify-center text-[10px] text-white font-bold" style={{ width: '49.83%' }}>
                Laki-Laki 1611 (49.83%)
              </div>
            </div>
          </div>

        </section>

      </div>
    </div>
  );
}
