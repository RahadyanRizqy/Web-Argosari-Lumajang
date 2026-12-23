import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Users,
  Network,
  LayoutGrid,
  ZoomIn,
  Shield,
  Image as ImageIcon,
} from "lucide-react";
import {
  villageAssets,
  villageHistoryText,
  villageInfo,
  orgStructureData,
} from "../data/villageData";
import PageHero from "../components/PageHero";
import LightboxModal from "../components/LightboxModal";

export default function ProfilDesa() {
  const [orgView, setOrgView] = useState("bagan"); // 'bagan' | 'foto' | 'direktori'
  const [zoomImage, setZoomImage] = useState(null);

  return (
    <div className="min-h-screen bg-[#F6F5F0]">
      <PageHero
        eyebrow="Tentang Desa Argosari"
        breadcrumb="Profil Desa"
        title="Profil & Tata Kelola"
        highlight="Desa Argosari"
        description="Mengenal jejak sejarah, keluhuran kearifan lokal Suku Tengger, serta bagan struktur organisasi pemerintahan Desa Argosari di ketinggian 2.200 MDPL."
        backgroundImage={villageAssets.argosari}
        backgroundAlt="Lanskap Desa Argosari di lereng Pegunungan Tengger"
        metaItems={[
          { label: "Ketinggian", value: "2.200 m" },
          { label: "Wilayah", value: "4 Dusun" },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 space-y-28">
        {/* =================================================================== */}
        {/* 1. SEJARAH DESA ARGOSARI (EDITORIAL READING LAYOUT) */}
        {/* =================================================================== */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Editorial Left Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="inline-flex items-center gap-2.5">
              <span className="h-px w-8 bg-[#D4A359]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#5A8F56] font-semibold">
                Arsip & Sejarah Desa
              </span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#15261C] leading-[1.06]">
              Sejarah Singkat <span className="italic text-[#5A8F56]">Desa Argosari</span>
            </h2>

            <blockquote className="p-6 rounded-3xl bg-[#15261C] text-white editorial-card relative overflow-hidden">
              <div className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#D4A359] mb-2">
                Etimologi Bahasa Jawa
              </div>
              <p className="font-display text-2xl sm:text-3xl italic leading-snug text-[#F6F5F0]">
                “Argo berarti Gunung, dan Sari berarti Inti atau Kebaikan.”
              </p>
              <p className="text-xs text-white/60 mt-3">
                — Nilai filosofis Desa Argosari, Kecamatan Senduro, Kabupaten Lumajang
              </p>
            </blockquote>

            <div className="rounded-3xl overflow-hidden editorial-card border border-[#15261C]/10 bg-white">
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={villageAssets.karo}
                  alt="Tradisi dan kearifan masyarakat Suku Tengger Argosari"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#5A8F56]">
                    Identitas Kultural
                  </div>
                  <div className="font-display text-xl font-semibold text-[#15261C]">
                    Keturunan & Kearifan Suku Tengger
                  </div>
                </div>
                <BookOpen className="w-5 h-5 text-[#D4A359] shrink-0" />
              </div>
            </div>
          </div>

          {/* Numbered Narrative Chapters Right */}
          <div className="lg:col-span-7 space-y-5">
            {villageHistoryText.map((item, idx) => (
              <motion.article
                key={item.chapter}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="p-7 sm:p-9 rounded-3xl bg-white border border-[#15261C]/8 editorial-card"
              >
                <div className="flex items-start gap-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#15261C] text-[#E8C98F] font-mono-tech text-xs font-semibold flex items-center justify-center shrink-0">
                    {item.chapter}
                  </div>
                  <div className="space-y-2.5">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#15261C] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#394A3E] leading-relaxed">
                      {item.body}
                    </p>
                  </div>
                </div>
              </motion.article>
            ))}

            <div className="px-6 py-4 rounded-2xl bg-[#ECE9E0] border border-[#15261C]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4B5D51]">
              <span>* Dihimpun dari tokoh adat dan arsip Pemerintahan Desa Argosari.</span>
              <span className="font-semibold text-[#15261C]">
                Kecamatan Senduro · Kabupaten Lumajang
              </span>
            </div>
          </div>
        </section>

        {/* =================================================================== */}
        {/* 2. STRUKTUR ORGANISASI PEMERINTAHAN DESA */}
        {/* =================================================================== */}
        <section className="space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2.5">
                <span className="h-px w-8 bg-[#D4A359]" />
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#5A8F56] font-semibold">
                  Tata Kelola Pemerintahan
                </span>
              </div>
              <h2 className="font-display text-4xl sm:text-5xl font-medium text-[#15261C] leading-tight">
                Struktur Organisasi <span className="italic text-[#5A8F56]">Pemerintahan Desa</span>
              </h2>
            </div>

            {/* Interactive Mode Switcher */}
            <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#ECE9E0] border border-[#15261C]/10 self-start">
              <button
                type="button"
                onClick={() => setOrgView("bagan")}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  orgView === "bagan"
                    ? "bg-[#15261C] text-white shadow-md"
                    : "text-[#3D4E42] hover:text-[#15261C]"
                }`}
              >
                <Network className="w-4 h-4" />
                <span>Bagan Resmi</span>
              </button>

              <button
                type="button"
                onClick={() => setOrgView("foto")}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  orgView === "foto"
                    ? "bg-[#15261C] text-white shadow-md"
                    : "text-[#3D4E42] hover:text-[#15261C]"
                }`}
              >
                <ImageIcon className="w-4 h-4" />
                <span>Bagan Foto</span>
              </button>

              <button
                type="button"
                onClick={() => setOrgView("direktori")}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  orgView === "direktori"
                    ? "bg-[#15261C] text-white shadow-md"
                    : "text-[#3D4E42] hover:text-[#15261C]"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
                <span>Direktori Perangkat</span>
              </button>
            </div>
          </div>

          {orgView !== "direktori" ? (
            <div className="bg-white rounded-[2rem] p-5 sm:p-8 editorial-card border border-[#15261C]/10 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#15261C]/8">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#15261C]">
                    {orgView === "bagan"
                      ? "Bagan Struktur Organisasi Desa Argosari"
                      : "Bagan Foto Perangkat Desa Argosari"}
                  </h3>
                  <p className="text-xs text-[#55665B] mt-0.5">
                    Klik gambar bagan untuk memperbesar tampilan dalam mode layar penuh.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setZoomImage({
                      url:
                        orgView === "bagan"
                          ? orgStructureData.cleanChartImg
                          : orgStructureData.photoChartImg,
                      title:
                        orgView === "bagan"
                          ? "Bagan Struktur Organisasi Desa Argosari"
                          : "Bagan Foto Perangkat Desa Argosari",
                      category: "Pemerintahan",
                      location: "Kantor Desa Argosari",
                    })
                  }
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#ECE9E0] hover:bg-[#15261C] hover:text-white text-[#15261C] text-xs font-semibold transition-colors self-start cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                  <span>Perbesar Bagan</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  setZoomImage({
                    url:
                      orgView === "bagan"
                        ? orgStructureData.cleanChartImg
                        : orgStructureData.photoChartImg,
                    title:
                      orgView === "bagan"
                        ? "Bagan Struktur Organisasi Desa Argosari"
                        : "Bagan Foto Perangkat Desa Argosari",
                    category: "Pemerintahan",
                    location: "Kantor Desa Argosari",
                  })
                }
                className="w-full rounded-2xl overflow-hidden bg-[#F6F5F0] border border-[#15261C]/8 p-4 sm:p-6 flex items-center justify-center group cursor-zoom-in"
              >
                <img
                  src={
                    orgView === "bagan"
                      ? orgStructureData.cleanChartImg
                      : orgStructureData.photoChartImg
                  }
                  alt="Bagan Struktur Organisasi Pemerintahan Desa Argosari"
                  className="w-full max-h-[620px] object-contain group-hover:scale-[1.01] transition-transform duration-500"
                />
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {/* Pimpinan & Lembaga Mitra */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {orgStructureData.leadership.map((person, idx) => (
                  <div
                    key={person.name}
                    className={`p-6 rounded-3xl border editorial-card flex items-center gap-4 ${
                      idx === 0
                        ? "bg-[#15261C] text-white border-[#15261C]"
                        : "bg-white text-[#15261C] border-[#15261C]/10"
                    }`}
                  >
                    {idx === 0 ? (
                      <img
                        src={villageInfo.headPhoto}
                        alt={person.name}
                        className="w-16 h-16 rounded-2xl object-cover object-top border border-[#D4A359]/50 shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-2xl bg-[#5A8F56]/15 text-[#5A8F56] flex items-center justify-center shrink-0">
                        <Shield className="w-5 h-5" />
                      </div>
                    )}
                    <div>
                      <span
                        className={`font-mono-tech text-[10px] uppercase tracking-[0.18em] ${
                          idx === 0 ? "text-[#E8C98F]" : "text-[#5A8F56]"
                        }`}
                      >
                        {person.position}
                      </span>
                      <h3 className="font-display text-2xl font-semibold mt-0.5">
                        {person.name}
                      </h3>
                      <p
                        className={`text-xs mt-0.5 ${
                          idx === 0 ? "text-white/60" : "text-[#55665B]"
                        }`}
                      >
                        {person.group}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Kaur & Kasi */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#15261C]/8 editorial-card space-y-4">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5A8F56] font-semibold">
                    <Users className="w-4 h-4" />
                    <span>Kepala Urusan (Sekretariat Desa)</span>
                  </div>
                  <div className="space-y-3">
                    {orgStructureData.affairs.map((item) => (
                      <div
                        key={item.name}
                        className="p-4 rounded-2xl bg-[#F6F5F0] border border-[#15261C]/6 flex items-center justify-between gap-3"
                      >
                        <span className="text-xs font-medium text-[#4C5E52]">{item.position}</span>
                        <span className="font-display text-xl font-semibold text-[#15261C]">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#15261C]/8 editorial-card space-y-4">
                  <div className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5A8F56] font-semibold">
                    <Users className="w-4 h-4" />
                    <span>Kepala Seksi (Pelaksana Teknis)</span>
                  </div>
                  <div className="space-y-3">
                    {orgStructureData.sections.map((item) => (
                      <div
                        key={item.name}
                        className="p-4 rounded-2xl bg-[#F6F5F0] border border-[#15261C]/6 flex items-center justify-between gap-3"
                      >
                        <span className="text-xs font-medium text-[#4C5E52]">{item.position}</span>
                        <span className="font-display text-xl font-semibold text-[#15261C]">
                          {item.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Kepala Dusun */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#15261C]/8 editorial-card space-y-4">
                <div className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#5A8F56] font-semibold">
                  Pelaksana Kewilayahan (Kepala Dusun)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {orgStructureData.hamlets.map((item) => (
                    <div
                      key={item.position}
                      className="p-5 rounded-2xl bg-[#F6F5F0] border border-[#15261C]/8"
                    >
                      <div className="text-[11px] font-medium text-[#5A8F56]">{item.position}</div>
                      <div className="font-display text-2xl font-semibold text-[#15261C] mt-1">
                        {item.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      </div>

      <LightboxModal
        isOpen={Boolean(zoomImage)}
        image={zoomImage}
        onClose={() => setZoomImage(null)}
      />
    </div>
  );
}
