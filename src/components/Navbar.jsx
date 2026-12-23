import React, { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Compass, ArrowUpRight, Phone } from "lucide-react";
import { villageAssets, villageInfo } from "../data/villageData";

const navItems = [
  { name: "Beranda", path: "/" },
  { name: "Profil Desa", path: "/profil" },
  { name: "Infografis", path: "/infografis" },
  { name: "Wisata", path: "/wisata" },
  { name: "Galeri", path: "/galeri" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false, animate: false });
  const itemRefs = useRef({});
  const hasMeasuredRef = useRef(false);
  const location = useLocation();

  const activePath =
    navItems.find((item) =>
      item.path === "/" ? location.pathname === "/" : location.pathname.startsWith(item.path)
    )?.path || "/";

  const measureActivePill = useCallback(
    (shouldAnimate) => {
      const el = itemRefs.current[activePath];
      if (!el) return;

      const left = el.offsetLeft;
      const width = el.offsetWidth;
      if (width === 0) return;

      setPillStyle({
        left,
        width,
        ready: true,
        animate: shouldAnimate && hasMeasuredRef.current,
      });
      hasMeasuredRef.current = true;
    },
    [activePath]
  );

  useLayoutEffect(() => {
    measureActivePill(true);
  }, [measureActivePill]);

  useEffect(() => {
    const handleResize = () => measureActivePill(false);
    window.addEventListener("resize", handleResize);

    let cancelled = false;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measureActivePill(false);
      });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("resize", handleResize);
    };
  }, [measureActivePill]);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "py-3 bg-[#0A120D]/82 backdrop-blur-xl border-b border-white/10 shadow-[0_12px_40px_-14px_rgba(0,0,0,0.65)]"
          : "py-5 bg-gradient-to-b from-[#0A120D]/75 via-[#0A120D]/30 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Official Brand Crest */}
          <NavLink to="/" className="flex items-center gap-3.5 group shrink-0">
            <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white/10 border border-white/15 p-1.5 flex items-center justify-center backdrop-blur-md group-hover:border-[#D4A359]/60 transition-colors duration-300">
              <img
                src={villageAssets.logoLumajang}
                alt="Lambang Kabupaten Lumajang"
                className="w-full h-full object-contain drop-shadow"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-white group-hover:text-[#E8C98F] transition-colors">
                {villageInfo.name}
              </span>
              <span className="font-mono-tech text-[10px] tracking-[0.2em] text-[#8CC482]/90 uppercase mt-1">
                2.200 MDPL · Senduro
              </span>
            </div>
          </NavLink>

          {/* Desktop Navigation Pill — Strictly Horizontal Sliding Indicator */}
          <nav
            aria-label="Navigasi Utama"
            className="relative hidden md:flex items-center gap-1 px-1.5 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-xl border border-white/12 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          >
            {pillStyle.ready && (
              <span
                aria-hidden="true"
                style={{
                  transform: `translate3d(${pillStyle.left}px, 0, 0)`,
                  width: `${pillStyle.width}px`,
                }}
                className={`pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-full bg-gradient-to-r from-[#E8C98F] via-[#F2DFB6] to-[#D4A359] shadow-[0_6px_18px_-4px_rgba(212,163,89,0.55)] z-0 ${
                  pillStyle.animate
                    ? "transition-[transform,width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    : ""
                }`}
              />
            )}

            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                ref={(node) => {
                  itemRefs.current[item.path] = node;
                }}
                className={({ isActive }) =>
                  `relative z-10 px-4 lg:px-5 py-2 rounded-full text-[13px] font-medium tracking-wide transition-colors duration-300 ${
                    isActive ? "text-[#0A120D] font-semibold" : "text-white/80 hover:text-white"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Action Button */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={villageInfo.contact.qrOneLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold tracking-wide bg-white/10 hover:bg-[#5A8F56] text-white border border-white/15 hover:border-[#8CC482]/60 transition-all duration-300"
            >
              <Compass className="w-3.5 h-3.5 text-[#E8C98F] group-hover:text-white transition-colors" />
              <span>Peta QR-ONE</span>
              <ArrowUpRight className="w-3.5 h-3.5 opacity-75 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Tutup Menu" : "Buka Menu"}
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-2.5 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Full-Screen Atmospheric Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden fixed inset-x-0 top-[68px] bottom-0 bg-[#0A120D]/96 backdrop-blur-2xl border-t border-white/10 px-6 py-8 flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-2">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.24em] text-[#D4A359] mb-4">
                Navigasi Portal Desa
              </p>
              {navItems.map((item, idx) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-4 rounded-2xl border transition-all ${
                      isActive
                        ? "bg-white/10 border-[#D4A359]/50 text-[#E8C98F]"
                        : "border-transparent text-white/85 hover:bg-white/5 hover:text-white"
                    }`
                  }
                >
                  <div className="flex items-center gap-4">
                    <span className="font-mono-tech text-xs text-white/40">0{idx + 1}</span>
                    <span className="font-display text-2xl font-medium tracking-wide">
                      {item.name}
                    </span>
                  </div>
                  <ArrowUpRight className="w-4 h-4 opacity-60" />
                </NavLink>
              ))}
            </div>

            <div className="pt-8 mt-8 border-t border-white/10 space-y-3">
              <a
                href={villageInfo.contact.qrOneLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-[#5A8F56] to-[#3E6E3B] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg"
              >
                <Compass className="w-4 h-4 text-[#E8C98F]" />
                <span>Peta Wisata QR-ONE Argosari</span>
              </a>
              <a
                href={`tel:${villageInfo.contact.phoneHref}`}
                className="w-full py-3.5 px-5 rounded-2xl bg-white/8 border border-white/12 text-white/90 font-medium text-sm flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-[#8CC482]" />
                <span>{villageInfo.contact.phone}</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
