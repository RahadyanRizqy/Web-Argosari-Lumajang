import React from "react";
import { motion } from "framer-motion";
import {
  Compass,
  MapPin,
  Mountain,
  CloudRain,
  TrendingUp,
  Thermometer,
  Layers,
  Sprout,
  Beef,
  Hammer,
  Store,
  Users,
  Home as HomeIcon,
  UserCheck,
  Heart,
} from "lucide-react";
import {
  villageAssets,
  geographyData,
  geographicalConditions,
  villageBoundaries,
  populationStats,
} from "../data/villageData";
import PageHero from "../components/PageHero";

const conditionIcons = {
  Mountain,
  MapPin,
  CloudRain,
  TrendingUp,
  Thermometer,
  Layers,
};

const occupationIcons = {
  Sprout,
  Beef,
  Hammer,
  Store,
};

export default function Infografis() {
  const maleRatio = (populationStats.male / populationStats.totalPopulation) * 100;
  const femaleRatio = (populationStats.female / populationStats.totalPopulation) * 100;
  const malePct = maleRatio.toFixed(2);
  const femalePct = femaleRatio.toFixed(2);

  // SVG Donut Chart Circumference
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const maleStroke = (maleRatio / 100) * circumference;

  return (
    <div className="min-h-screen bg-[#F6F5F0]">
      <PageHero
        eyebrow="Data & Infografis Desa"
        breadcrumb="Infografis"
        title="Data Wilayah &"
        highlight="Statistik Desa"
        description="Ringkasan terstruktur mengenai kondisi geografis dataran tinggi, mata pencaharian utama masyarakat, batas wilayah administratif, serta komposisi kependudukan Desa Argosari."
        backgroundImage={villageAssets.kabut}
        backgroundAlt="Kabut pagi menyelimuti terasering perbukitan Desa Argosari"
        metaItems={[
          { label: "Total Penduduk", value: populationStats.totalPopulation.toLocaleString("id-ID") },
          { label: "Luas Wilayah", value: geographyData.areaSize },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-24">
        {/* =================================================================== */}
        {/* 1. GEOGRAFI WILAYAH & MATA PENCAHARIAN */}
        {/* =================================================================== */}
        <section className="space-y-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-8 bg-[#D4A359]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#5A8F56] font-semibold">
                Wilayah & Ekonomi Warga
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#15261C]">
              Geografi & <span className="italic text-[#5A8F56]">Mata Pencaharian</span>
            </h2>
          </div>

          {/* Administrative KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-[#15261C] text-white editorial-card"
            >
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#E8C98F]">
                Rukun Tetangga
              </div>
              <div className="font-display text-5xl sm:text-6xl font-semibold mt-3">
                {geographyData.rtCount}{" "}
                <span className="text-2xl font-normal italic text-[#8CC482]">RT</span>
              </div>
              <p className="text-xs text-white/65 mt-2">
                Tersebar merata di kawasan permukiman pegunungan Desa Argosari.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-white border border-[#15261C]/8 editorial-card"
            >
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5A8F56]">
                Rukun Warga
              </div>
              <div className="font-display text-5xl sm:text-6xl font-semibold text-[#15261C] mt-3">
                {geographyData.rwCount}{" "}
                <span className="text-2xl font-normal italic text-[#5A8F56]">RW</span>
              </div>
              <p className="text-xs text-[#55665B] mt-2">
                Unit koordinasi sosial dan gotong royong kemasyarakatan desa.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-white border border-[#15261C]/8 editorial-card"
            >
              <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5A8F56]">
                Luas Wilayah Administratif
              </div>
              <div className="font-display text-4xl sm:text-5xl font-semibold text-[#15261C] mt-4">
                {geographyData.areaSize}
              </div>
              <p className="text-xs text-[#55665B] mt-3">
                Didominasi lahan pertanian subur {geographyData.landType}.
              </p>
            </motion.div>
          </div>

          {/* Occupations */}
          <div className="bg-white rounded-[2rem] p-7 sm:p-10 editorial-card border border-[#15261C]/8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#15261C]/8">
              <h3 className="font-display text-3xl font-semibold text-[#15261C]">
                Mata Pencaharian Utama Masyarakat
              </h3>
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#5A8F56]">
                4 Sektor Penopang Desa
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {geographyData.occupations.map((occ) => {
                const Icon = occupationIcons[occ.icon] || Sprout;
                return (
                  <div
                    key={occ.title}
                    className="p-6 rounded-2xl bg-[#F6F5F0] border border-[#15261C]/8 hover:border-[#5A8F56]/50 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#15261C] text-[#E8C98F] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-display text-2xl font-semibold text-[#15261C]">
                      {occ.title}
                    </h4>
                    <p className="text-xs text-[#4C5E52] mt-1.5 leading-relaxed">{occ.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* 2. KONDISI GEOGRAFIS (ALPINE TELEMETRY GRID) */}
        {/* =================================================================== */}
        <section className="rounded-[2.25rem] bg-[#0A120D] text-white p-8 sm:p-12 relative overflow-hidden">
          <div className="pointer-events-none absolute inset-0 film-grain" />
          <div className="pointer-events-none absolute -top-24 right-0 w-96 h-96 rounded-full bg-[#5A8F56]/15 blur-[110px]" />

          <div className="relative z-10 space-y-10">
            <div className="space-y-2.5 max-w-2xl">
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#D4A359]">
                Karakteristik Fisik Dataran Tinggi
              </span>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-white">
                Kondisi Geografis <span className="italic text-[#8CC482]">Argosari</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {geographicalConditions.map((item) => {
                const Icon = conditionIcons[item.icon] || Compass;
                return (
                  <div
                    key={item.label}
                    className="p-6 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#D4A359]/45 transition-colors flex items-start gap-4"
                  >
                    <div className="p-3.5 rounded-xl bg-white/8 text-[#E8C98F] shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8CC482]">
                        {item.label}
                      </div>
                      <div className="font-display text-3xl font-semibold text-white mt-0.5">
                        {item.value}
                      </div>
                      <div className="text-xs text-white/60 mt-1">{item.unit}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* 3. BATAS WILAYAH (ARCHITECTURAL COMPASS ROSE) */}
        {/* =================================================================== */}
        <section className="space-y-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-8 bg-[#D4A359]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#5A8F56] font-semibold">
                Orientasi Wilayah
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#15261C]">
              Batas Wilayah <span className="italic text-[#5A8F56]">Administratif</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-center">
            {/* West */}
            <div className="p-6 rounded-3xl bg-white border border-[#15261C]/10 editorial-card order-2 lg:order-1">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5A8F56] font-semibold">
                  Barat · {villageBoundaries.west.code}
                </span>
                <span className="w-8 h-8 rounded-full bg-[#ECE9E0] text-[#15261C] font-mono-tech text-xs font-bold flex items-center justify-center">
                  W
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#15261C]">
                {villageBoundaries.west.name}
              </h3>
              <p className="text-xs text-[#55665B] mt-1">{villageBoundaries.west.desc}</p>
            </div>

            {/* Center Column: North -> Argosari -> South */}
            <div className="space-y-5 order-1 lg:order-2">
              {/* North (Featured TNBTS) */}
              <div className="p-6 rounded-3xl bg-gradient-to-br from-[#15261C] to-[#0A120D] text-white editorial-card border border-[#D4A359]/30">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#E8C98F] font-semibold">
                    Utara · {villageBoundaries.north.code}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#D4A359] text-[#0A120D] font-mono-tech text-xs font-bold flex items-center justify-center">
                    N
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-white leading-snug">
                  {villageBoundaries.north.name}
                </h3>
                <p className="text-xs text-white/65 mt-1">{villageBoundaries.north.desc}</p>
              </div>

              {/* Center Marker */}
              <div className="py-5 px-6 rounded-3xl bg-[#ECE9E0] border border-[#15261C]/12 flex items-center justify-center gap-3 text-center">
                <Compass className="w-5 h-5 text-[#5A8F56]" />
                <div>
                  <div className="font-display text-xl font-bold text-[#15261C]">Desa Argosari</div>
                  <div className="font-mono-tech text-[10px] tracking-[0.18em] text-[#55665B]">
                    7°59'41"S · 112°59'57"E
                  </div>
                </div>
              </div>

              {/* South */}
              <div className="p-6 rounded-3xl bg-white border border-[#15261C]/10 editorial-card">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5A8F56] font-semibold">
                    Selatan · {villageBoundaries.south.code}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#ECE9E0] text-[#15261C] font-mono-tech text-xs font-bold flex items-center justify-center">
                    S
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#15261C]">
                  {villageBoundaries.south.name}
                </h3>
                <p className="text-xs text-[#55665B] mt-1">{villageBoundaries.south.desc}</p>
              </div>
            </div>

            {/* East */}
            <div className="p-6 rounded-3xl bg-white border border-[#15261C]/10 editorial-card order-3">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5A8F56] font-semibold">
                  Timur · {villageBoundaries.east.code}
                </span>
                <span className="w-8 h-8 rounded-full bg-[#ECE9E0] text-[#15261C] font-mono-tech text-xs font-bold flex items-center justify-center">
                  E
                </span>
              </div>
              <h3 className="font-display text-2xl font-semibold text-[#15261C]">
                {villageBoundaries.east.name}
              </h3>
              <p className="text-xs text-[#55665B] mt-1">{villageBoundaries.east.desc}</p>
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* 4. DEMOGRAFI & KOMPOSISI PENDUDUK (ACCURATE DATA + DONUT CHART) */}
        {/* =================================================================== */}
        <section className="space-y-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-8 bg-[#D4A359]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#5A8F56] font-semibold">
                Statistik Kependudukan
              </span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#15261C]">
              Ringkasan <span className="italic text-[#5A8F56]">Populasi Penduduk</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-7 rounded-3xl bg-[#15261C] text-white editorial-card space-y-4">
              <div className="w-11 h-11 rounded-xl bg-white/10 text-[#E8C98F] flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display text-4xl sm:text-5xl font-semibold">
                  {populationStats.totalPopulation.toLocaleString("id-ID")}
                </div>
                <div className="text-sm font-medium text-[#8CC482] mt-1">Total Penduduk</div>
                <div className="text-xs text-white/55">Jiwa terdaftar resmi</div>
              </div>
            </div>

            <div className="p-7 rounded-3xl bg-white border border-[#15261C]/8 editorial-card space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#5A8F56]/15 text-[#5A8F56] flex items-center justify-center">
                <HomeIcon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display text-4xl sm:text-5xl font-semibold text-[#15261C]">
                  {populationStats.families.toLocaleString("id-ID")}
                </div>
                <div className="text-sm font-semibold text-[#15261C] mt-1">Kepala Keluarga</div>
                <div className="text-xs text-[#55665B]">Kartu Keluarga (KK)</div>
              </div>
            </div>

            <div className="p-7 rounded-3xl bg-white border border-[#15261C]/8 editorial-card space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#15261C]/10 text-[#15261C] flex items-center justify-center">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display text-4xl sm:text-5xl font-semibold text-[#15261C]">
                  {populationStats.male.toLocaleString("id-ID")}
                </div>
                <div className="text-sm font-semibold text-[#15261C] mt-1">Laki-Laki</div>
                <div className="text-xs text-[#55665B]">{malePct}% dari total penduduk</div>
              </div>
            </div>

            <div className="p-7 rounded-3xl bg-white border border-[#15261C]/8 editorial-card space-y-4">
              <div className="w-11 h-11 rounded-xl bg-[#D4A359]/18 text-[#B58238] flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display text-4xl sm:text-5xl font-semibold text-[#15261C]">
                  {populationStats.female.toLocaleString("id-ID")}
                </div>
                <div className="text-sm font-semibold text-[#15261C] mt-1">Perempuan</div>
                <div className="text-xs text-[#55665B]">{femalePct}% dari total penduduk</div>
              </div>
            </div>
          </div>

          {/* Gender Balance Visualization Card */}
          <div className="bg-white rounded-[2rem] p-7 sm:p-10 editorial-card border border-[#15261C]/8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-44 h-44">
                <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="#D4A359"
                    strokeWidth="16"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r={radius}
                    fill="none"
                    stroke="#15261C"
                    strokeWidth="16"
                    strokeDasharray={`${maleStroke} ${circumference}`}
                    strokeLinecap="butt"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#55665B]">
                    Total
                  </span>
                  <span className="font-display text-3xl font-bold text-[#15261C]">
                    {populationStats.totalPopulation.toLocaleString("id-ID")}
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div>
                <h3 className="font-display text-3xl font-semibold text-[#15261C]">
                  Rasio Keseimbangan Gender Penduduk
                </h3>
                <p className="text-xs sm:text-sm text-[#55665B] mt-1">
                  Komposisi penduduk laki-laki dan perempuan di Desa Argosari berada dalam proporsi
                  yang sangat seimbang.
                </p>
              </div>

              <div className="h-7 w-full rounded-full overflow-hidden flex bg-[#ECE9E0] p-1">
                <div
                  className="h-full rounded-l-full bg-[#15261C] flex items-center justify-center font-mono-tech text-[10px] text-white font-semibold"
                  style={{ width: `${malePct}%` }}
                >
                  Laki-Laki {malePct}%
                </div>
                <div
                  className="h-full rounded-r-full bg-[#D4A359] flex items-center justify-center font-mono-tech text-[10px] text-[#0A120D] font-semibold"
                  style={{ width: `${femalePct}%` }}
                >
                  Perempuan {femalePct}%
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F6F5F0]">
                  <span className="flex items-center gap-2 font-medium text-[#15261C]">
                    <span className="w-3 h-3 rounded-full bg-[#15261C]" />
                    Laki-Laki
                  </span>
                  <span className="font-mono-tech font-semibold text-[#15261C]">
                    {populationStats.male.toLocaleString("id-ID")} jiwa ({malePct}%)
                  </span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-2xl bg-[#F6F5F0]">
                  <span className="flex items-center gap-2 font-medium text-[#15261C]">
                    <span className="w-3 h-3 rounded-full bg-[#D4A359]" />
                    Perempuan
                  </span>
                  <span className="font-mono-tech font-semibold text-[#15261C]">
                    {populationStats.female.toLocaleString("id-ID")} jiwa ({femalePct}%)
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
