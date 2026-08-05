import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen, Users, Smartphone, Monitor, History,
  ChevronRight, Award, Shield, CheckCircle2
} from 'lucide-react';
import { villageHistoryText, orgStructureData } from '../data/villageData';

export default function ProfilDesa() {
  const [activeTab, setActiveTab] = useState('desktop'); // 'desktop' or 'mobile'

  return (
    <div className="min-h-screen bg-slate-50 pt-28 pb-24">

      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-r from-[#20331D] via-[#284224] to-[#619958] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-2xl">
          <div className="absolute right-0 top-0 w-96 h-96 bg-white/5 rounded-full filter blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="px-4 py-1.5 rounded-full text-xs font-semibold bg-white/15 text-emerald-200 border border-white/20 uppercase tracking-widest inline-block">
              Tentang Desa Argosari
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Profil & Struktur Organisasi Desa
            </h1>
            <p className="text-gray-200 text-sm sm:text-base font-light leading-relaxed">
              Mengenal rekam jejak sejarah, kearifan lokal Tengger, serta bagur struktur tata kelola pemerintahan Desa Argosari.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

        {/* ========================================================================= */}
        {/* VILLAGE HISTORY SECTION */}
        {/* ========================================================================= */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-[#20331D] text-white">
              <History className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-semibold text-[#619958] uppercase tracking-wider">Sejarah Pendirian</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#20331D]">
                Sejarah Singkat Desa Argosari
              </h2>
            </div>
          </div>

          {/* Large Card containing scrollable history paragraphs */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 card-shadow border border-slate-200/80 relative">
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-slate-100">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <BookOpen className="w-4 h-4 text-[#619958]" />
                <span>Dokumen Sejarah Resmi Desa Argosari</span>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-50 text-[#619958] font-medium border border-emerald-200">
                Latar Belakang & Nilai Tengger
              </span>
            </div>

            {/* Scrollable Content Container */}
            <div className="max-h-[420px] overflow-y-auto pr-4 space-y-5 scrollbar-thin scrollbar-thumb-[#619958] scrollbar-track-slate-100">
              {villageHistoryText.map((paragraph, index) => (
                <div key={index} className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-[#20331D]/5 text-[#20331D] font-bold text-xs flex items-center justify-center shrink-0 mt-1">
                    0{index + 1}
                  </div>
                  <p className="text-slate-700 text-base leading-relaxed font-normal">
                    {paragraph}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>* Data dihimpun dari tokoh adat dan arsip Pemerintahan Desa Argosari.</span>
              <span className="text-emerald-700 font-semibold">Kecamatan Senduro • Kabupaten Lumajang</span>
            </div>
          </div>
        </section>

        {/* ========================================================================= */}
        {/* VILLAGE ORGANIZATIONAL STRUCTURE */}
        {/* ========================================================================= */}
        <section className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-[#619958] text-white">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-semibold text-[#619958] uppercase tracking-wider">Tata Kelola Desa</span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#20331D]">
                  Struktur Organisasi Pemerintahan Desa
                </h2>
              </div>
            </div>

            {/* Toggle Button for Desktop vs Mobile Image Chart */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm w-fit">
              <button
                onClick={() => setActiveTab('desktop')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${activeTab === 'desktop'
                  ? 'bg-[#20331D] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                <Monitor className="w-4 h-4" />
                <span>Versi Desktop</span>
              </button>

              <button
                onClick={() => setActiveTab('mobile')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${activeTab === 'mobile'
                  ? 'bg-[#20331D] text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900'
                  }`}
              >
                <Smartphone className="w-4 h-4" />
                <span>Versi Mobile</span>
              </button>
            </div>
          </div>

          {/* Graphical Structure Chart Display Container */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl card-shadow border border-slate-200">
            <div className="text-center mb-6">
              <h3 className="text-lg font-bold text-[#20331D]">
                Bagan Struktur Organisasi ({activeTab === 'desktop' ? 'Tampilan Desktop Full' : 'Tampilan Mobile Portrait'})
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Klik atau ketuk gambar untuk memperbesar detail bagan tata kerja desa.
              </p>
            </div>

            <div className="rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 flex items-center justify-center p-4">
              {activeTab === 'desktop' ? (
                <img
                  src={orgStructureData.desktopChartImg}
                  alt="Bagan Struktur Organisasi Desa Argosari (Desktop)"
                  className="w-full max-h-[500px] object-contain rounded-xl shadow-sm"
                  loading="lazy"
                />
              ) : (
                <img
                  src={orgStructureData.mobileChartImg}
                  alt="Bagan Struktur Organisasi Desa Argosari (Mobile)"
                  className="max-w-md w-full max-h-[550px] object-contain rounded-xl shadow-sm"
                  loading="lazy"
                />
              )}
            </div>
          </div>

          {/* Interactive Member Hierarchy Grid
          <div className="space-y-4 pt-4">
            <h3 className="text-xl font-bold text-[#20331D] flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#619958]" />
              <span>Daftar Perangkat Desa Argosari</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {orgStructureData.members.map((member, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4 }}
                  className="bg-white p-6 rounded-2xl card-shadow border border-slate-100 flex items-start gap-4"
                >
                  <div className="p-3 rounded-xl bg-[#20331D]/10 text-[#20331D] shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-[#619958] border border-emerald-200 inline-block mb-1">
                      {member.position}
                    </span>
                    <h4 className="font-bold text-slate-900 text-base">{member.name}</h4>
                    <p className="text-xs text-slate-500 mt-1">{member.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div> */}

        </section>

      </div>
    </div>
  );
}
