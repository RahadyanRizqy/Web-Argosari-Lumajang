import React from 'react';
import { NavLink } from 'react-router-dom';
import { Phone, Mail, MapPin, Mountain, ArrowUp, Heart, ExternalLink } from 'lucide-react';
import { villageInfo } from '../data/villageData';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-[#20331D] via-[#162514] to-[#0D160C] text-white relative overflow-hidden pt-16 pb-8 border-t border-white/10">

      {/* Background Decorative Blur Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#619958]/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-white/10">

          {/* Left Column: Village Head & Official Branding */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-4">
              <div className="relative group">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border-2 border-[#619958] shadow-xl">
                  <img
                    src={villageInfo.headPhoto}
                    alt="Pemerintahan Desa Argosari"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-[#619958] border-2 border-[#20331D] flex items-center justify-center text-white shadow-md">
                  <Mountain className="w-3 h-3" />
                </div>
              </div>

              <div>
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#619958]/30 text-emerald-300 border border-[#619958]/40 inline-block mb-1">
                  Website Resmi
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  {villageInfo.headOfVillage}
                </h3>
                <p className="text-sm text-emerald-100/80">
                  Kecamatan Senduro, Kabupaten Lumajang
                </p>
              </div>
            </div>

            <p className="text-sm text-gray-300 leading-relaxed max-w-md">
              Desa Argosari merupakan kawasan agrowisata budaya dan pintu gerbang utama Puncak B29 Negeri di Atas Awan. Berkomitmen mewujudkan pelayanan publik modern, transparan, dan inklusif.
            </p>

            <div className="flex items-center gap-3">
              <a
                href={villageInfo.contact.qrOneLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-[#619958] hover:bg-[#619958]/80 text-white transition-all shadow-md"
              >
                <span>Peta Wisata QR-ONE</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-base font-semibold text-[#86C17C] uppercase tracking-wider">
              Navigasi
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-300">
              <li>
                <NavLink to="/" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/profil" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                  Profil Desa
                </NavLink>
              </li>
              <li>
                <NavLink to="/infografis" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                  Infografis
                </NavLink>
              </li>
              <li>
                <NavLink to="/wisata" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                  Wisata B29
                </NavLink>
              </li>
              <li>
                <NavLink to="/galeri" className="hover:text-white hover:translate-x-1 transition-all inline-block">
                  Galeri Foto
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Right Column: Contact Information */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-base font-semibold text-[#86C17C] uppercase tracking-wider">
              Kontak Informasi
            </h4>

            <div className="space-y-3.5 text-sm text-gray-200">

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#86C17C] shrink-0 mt-0.5">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-medium">Telepon / WhatsApp</div>
                  <a href={`tel:${villageInfo.contact.phone}`} className="font-semibold hover:text-[#86C17C] transition-colors">
                    {villageInfo.contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#86C17C] shrink-0 mt-0.5">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-medium">Email Resmi</div>
                  <a href={`mailto:${villageInfo.contact.email}`} className="font-semibold hover:text-[#86C17C] transition-colors break-all">
                    {villageInfo.contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-[#86C17C] shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-medium">Alamat Kantor Desa</div>
                  <p className="text-gray-300 leading-snug">
                    {villageInfo.contact.address}
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom copyright & scroll top button */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Pemerintahan Desa Argosari. Hak Cipta Dilindungi Undang-Undang.</p>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Dibuat oleh KKN-PPM UGM Swadarma Senduro 2026 <Heart className="w-3.5 h-3.5 text-red-400 fill-red-400" />
            </span>
            <button
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
              className="p-2.5 rounded-xl bg-white/10 text-white hover:bg-[#619958] transition-all shadow-md focus:outline-none"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
