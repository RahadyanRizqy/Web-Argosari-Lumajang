import React from "react";
import { NavLink } from "react-router-dom";
import {
  Phone,
  Mail,
  MapPin,
  ArrowUp,
  ExternalLink,
  Mountain,
  Heart,
} from "lucide-react";
import { villageAssets, villageInfo } from "../data/villageData";
import { smoothScrollTo } from "../utils/smoothScroll";

const footerLinks = [
  { name: "Beranda", path: "/" },
  { name: "Profil & Sejarah Desa", path: "/profil" },
  { name: "Infografis & Geografi", path: "/infografis" },
  { name: "Wisata Puncak B29", path: "/wisata" },
  { name: "Galeri Visual", path: "/galeri" },
];

export default function Footer() {
  const scrollToTop = () => {
    smoothScrollTo(0);
  };

  return (
    <footer className="relative z-10 bg-[#0A120D] text-[#EAE8DF] overflow-hidden border-t border-white/10">
      {/* Subtle Topographic Contour Background SVG */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-[0.045]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern id="topo" width="320" height="320" patternUnits="userSpaceOnUse">
            <path
              d="M0 160 C80 110, 140 210, 220 150 C270 112, 295 135, 320 160"
              fill="none"
              stroke="#E8C98F"
              strokeWidth="1"
            />
            <path
              d="M0 240 C90 190, 150 280, 240 220 C280 194, 300 215, 320 240"
              fill="none"
              stroke="#8CC482"
              strokeWidth="1"
            />
            <path
              d="M0 80 C70 40, 160 120, 235 70 C280 40, 302 65, 320 80"
              fill="none"
              stroke="#8CC482"
              strokeWidth="0.9"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#topo)" />
      </svg>

      {/* Atmospheric Glow Orbs */}
      <div className="pointer-events-none absolute -top-24 right-0 w-[460px] h-[460px] rounded-full bg-[#5A8F56]/12 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#D4A359]/8 blur-[110px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        {/* Top Monumental Brand Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-14 border-b border-white/10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#D4A359]">
              <Mountain className="w-3.5 h-3.5" />
              <span>{villageInfo.elevation} · {villageInfo.coordinates}</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-white leading-[1.05]">
              Desa Argosari, <span className="italic text-[#E8C98F]">Negeri di Atas Awan</span>
            </h2>
          </div>

          <a
            href={villageInfo.contact.qrOneLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#5A8F56] to-[#3E6E3B] hover:from-[#6BA567] hover:to-[#4B8047] text-white text-sm font-semibold shadow-xl shadow-black/30 transition-all self-start md:self-auto"
          >
            <span>Buka Peta Wisata QR-ONE</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>

        {/* Main Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-14 border-b border-white/10">
          {/* Official Leadership & About */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.04] border border-white/10">
              <div className="relative shrink-0">
                <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#D4A359]/45 shadow-lg">
                  <img
                    src={villageInfo.headPhoto}
                    alt={villageInfo.headName}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>
                <img
                  src={villageAssets.logoLumajang}
                  alt="Lambang Lumajang"
                  className="w-7 h-7 object-contain absolute -bottom-2 -right-2 bg-[#0A120D] rounded-full p-1 border border-white/15"
                />
              </div>

              <div>
                <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8CC482]">
                  {villageInfo.headTitle}
                </span>
                <h3 className="font-display text-2xl font-semibold text-white mt-0.5">
                  {villageInfo.headName}
                </h3>
                <p className="text-xs text-white/60 mt-0.5">
                  Kecamatan Senduro, Kabupaten Lumajang
                </p>
              </div>
            </div>

            <p className="text-sm text-white/70 leading-relaxed max-w-md">
              Kawasan agrowisata budaya Suku Tengger dan pintu gerbang utama Puncak B29.
              Pemerintahan Desa Argosari berkomitmen menghadirkan layanan publik yang modern,
              transparan, dan berkelanjutan bagi warga dan wisatawan.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D4A359]">
              Eksplorasi Portal
            </h4>
            <ul className="space-y-3 text-sm">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-2 transition-all duration-300 ${
                        isActive
                          ? "text-[#E8C98F] font-semibold translate-x-1"
                          : "text-white/70 hover:text-white hover:translate-x-1"
                      }`
                    }
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#5A8F56]" />
                    <span>{link.name}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#D4A359]">
              Kontak Kantor Desa
            </h4>

            <div className="space-y-4 text-sm">
              <a
                href={`tel:${villageInfo.contact.phoneHref}`}
                className="flex items-start gap-3.5 group"
              >
                <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-[#8CC482] group-hover:border-[#8CC482]/50 transition-colors shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-white/45">
                    Telepon / WhatsApp
                  </div>
                  <div className="font-medium text-white group-hover:text-[#E8C98F] transition-colors mt-0.5">
                    {villageInfo.contact.phone}
                  </div>
                </div>
              </a>

              <a
                href={`mailto:${villageInfo.contact.email}`}
                className="flex items-start gap-3.5 group"
              >
                <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-[#8CC482] group-hover:border-[#8CC482]/50 transition-colors shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-white/45">
                    Email Resmi
                  </div>
                  <div className="font-medium text-white group-hover:text-[#E8C98F] transition-colors break-all mt-0.5">
                    {villageInfo.contact.email}
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-[#8CC482] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-white/45">
                    Alamat Kantor Desa
                  </div>
                  <p className="text-white/75 leading-relaxed mt-0.5">
                    {villageInfo.contact.address}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>
            © {new Date().getFullYear()} Pemerintahan Desa Argosari. Hak Cipta Dilindungi
            Undang-Undang.
          </p>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-white/60">
              KKN-PPM UGM Swadarma Senduro 2026
              <Heart className="w-3.5 h-3.5 text-[#D4A359] fill-[#D4A359]" />
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Kembali ke atas"
              title="Kembali ke atas"
              className="group p-2.5 rounded-full bg-white/8 hover:bg-[#D4A359] text-white hover:text-[#0A120D] border border-white/12 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
