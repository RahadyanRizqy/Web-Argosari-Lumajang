import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PageHero({
  eyebrow,
  title,
  highlight,
  description,
  backgroundImage,
  backgroundAlt,
  breadcrumb,
  metaItems = [],
}) {
  return (
    <section className="relative min-h-[52vh] sm:min-h-[58vh] flex items-end overflow-hidden bg-[#0A120D] pt-32 pb-14 sm:pb-20">
      {/* Full-bleed Mountain Photography */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.05 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          src={backgroundImage}
          alt={backgroundAlt || title}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A120D] via-[#0A120D]/62 to-[#0A120D]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A120D]/82 via-[#0A120D]/32 to-transparent" />
        <div className="absolute inset-0 film-grain pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 font-mono-tech text-[11px] uppercase tracking-[0.2em] text-white/75 mb-5"
        >
          <NavLink to="/" className="hover:text-[#E8C98F] transition-colors">
            Beranda
          </NavLink>
          <ChevronRight className="w-3.5 h-3.5 text-[#D4A359]" />
          <span className="text-[#E8C98F]">{breadcrumb || eyebrow}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 min-w-0 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0A120D]/55 backdrop-blur-md border border-white/20">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4A359]" />
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.22em] text-[#F2DCAD]">
                {eyebrow}
              </span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-medium tracking-tight text-white leading-[1.03]"
            >
              {title}{" "}
              {highlight && <span className="italic text-[#F2DCAD]">{highlight}</span>}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="text-sm sm:text-base text-white/88 max-w-2xl leading-relaxed font-light"
            >
              {description}
            </motion.p>
          </div>

          {metaItems.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 }}
              className="lg:col-span-4 min-w-0 flex flex-wrap lg:justify-end gap-3"
            >
              {metaItems.map((meta, idx) => (
                <div
                  key={idx}
                  className="px-4 py-3.5 rounded-2xl bg-[#0A120D]/72 backdrop-blur-xl border border-white/18 min-w-[136px] shadow-xl"
                >
                  <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#8CC482]">
                    {meta.label}
                  </div>
                  <div className="font-display text-2xl sm:text-3xl font-semibold text-white mt-0.5">
                    {meta.value}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
