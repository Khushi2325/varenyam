"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowUpRight, 
  ShieldCheck, 
  Gift
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-[#060B18] text-white min-h-[calc(100vh-80px)] lg:h-[calc(100vh-80px)] lg:max-h-[720px] flex items-center py-4 sm:py-6 lg:py-6 overflow-hidden border-b border-slate-800">
      
      {/* 1. Subtle Blueprint Grid */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(56, 189, 248, 0.10) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(56, 189, 248, 0.10) 1px, transparent 1px)
          `,
          backgroundSize: "44px 44px"
        }}
      />

      {/* 2. Soft Ambient Glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 right-[30%] -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500/8 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 right-[5%] -translate-y-1/2 w-[380px] h-[380px] bg-amber-500/8 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
          
          {/* ======================================================= */}
          {/* LEFT COLUMN                                              */}
          {/* ======================================================= */}
          <div className="lg:col-span-5 text-left py-1 lg:py-2">
            
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase mb-3 sm:mb-4"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span>ONE NAME. TWO WORLDS.</span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mb-3 sm:mb-4"
            >
              <h1 className="text-3xl sm:text-4xl lg:text-[2.85rem] xl:text-[3.25rem] font-bold text-white tracking-tight leading-[1.06]">
                Protecting<br />
                what matters.
              </h1>
              <p className="text-2xl sm:text-3xl lg:text-[2.35rem] xl:text-[2.7rem] font-serif italic text-[#E8C582] tracking-normal leading-[1.1] mt-1">
                Celebrating who<br />
                matters.
              </p>
            </motion.div>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="text-slate-300/80 text-xs sm:text-sm lg:text-[15px] leading-relaxed max-w-md mb-5 sm:mb-6"
            >
              Industrial precision and corporate elegance, brought together by one trusted partner.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col gap-2.5 max-w-xs mb-5 sm:mb-7"
            >
              <Link
                href="/products"
                className="w-full inline-flex items-center justify-between px-5 py-3 sm:py-3.5 rounded-xl bg-[#E8C582] hover:bg-[#dfb96f] text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-[#E8C582]/20 transition-all transform hover:-translate-y-0.5 group"
              >
                <span>INDUSTRIAL SOLUTIONS</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <Link
                href="/corporate-gifting"
                className="w-full inline-flex items-center justify-between px-5 py-3 sm:py-3.5 rounded-xl bg-transparent hover:bg-white/8 border border-white/25 hover:border-[#E8C582]/50 text-white font-bold text-xs uppercase tracking-wider transition-all transform hover:-translate-y-0.5 group"
              >
                <span className="group-hover:text-[#E8C582] transition-colors">CORPORATE GIFTING</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>

            {/* Clean inline trust line — no pill boxes */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.28 }}
              className="flex items-center gap-3 text-[11px] text-slate-500"
            >
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3 h-3 text-cyan-500/70" />
                <span>23 Industrial Categories</span>
              </span>
              <span className="w-px h-3 bg-slate-700" />
              <span className="flex items-center gap-1.5">
                <Gift className="w-3 h-3 text-amber-500/70" />
                <span>Bespoke Corporate Gifting</span>
              </span>
              <span className="w-px h-3 bg-slate-700" />
              <span className="text-slate-600">IS / EN / ATEX</span>
            </motion.div>

          </div>

          {/* ======================================================= */}
          {/* RIGHT COLUMN: DUAL PORTAL CARDS — VIVID & BRIGHT        */}
          {/* ======================================================= */}
          <div className="lg:col-span-7 relative">
            
            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-4 xl:gap-5 h-[340px] sm:h-[380px] lg:h-[410px] xl:h-[440px]">
              
              {/* CARD 1: INDUSTRIAL SOLUTIONS */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="h-full"
              >
                <Link
                  href="/products"
                  className="group relative block h-full w-full rounded-2xl lg:rounded-3xl overflow-hidden border border-cyan-500/30 hover:border-cyan-400 shadow-2xl transition-all duration-400 flex flex-col justify-between p-4 sm:p-5"
                >
                  {/* Full-brightness background photo */}
                  <img
                    src="/assets/images/hero_industrial_portal.jpg"
                    alt="Varenyam Industrial Safety Solutions"
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700"
                  />
                  
                  {/* Very light scrim — only bottom 50% fades for text legibility */}
                  <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />
                  {/* Top micro-scrim so badge is readable */}
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />

                  {/* Top Badge */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-cyan-400/40 text-cyan-200 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                      <ShieldCheck className="w-3 h-3 text-cyan-400" />
                      <span>01 • Industrial</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold text-cyan-200 px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-sm border border-cyan-400/30">
                      23 Categories
                    </span>
                  </div>

                  {/* Bottom Text */}
                  <div className="relative z-10 text-left">
                    <p className="text-[10px] font-mono tracking-widest text-cyan-300 uppercase mb-1">
                      PLANT SAFETY &amp; PPE
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-cyan-100 transition-colors leading-tight mb-1.5">
                      Industrial Solutions
                    </h3>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 group-hover:text-white uppercase tracking-wider transition-colors">
                      <span>Explore Catalogue</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>

              {/* CARD 2: CORPORATE GIFTING */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.22 }}
                className="h-full"
              >
                <Link
                  href="/corporate-gifting"
                  className="group relative block h-full w-full rounded-2xl lg:rounded-3xl overflow-hidden border border-amber-500/30 hover:border-[#E8C582] shadow-2xl transition-all duration-400 flex flex-col justify-between p-4 sm:p-5"
                >
                  {/* Full-brightness background photo */}
                  <img
                    src="/assets/images/varenyam_branded_gifting_box.jpg"
                    alt="Varenyam Bespoke Corporate Gifting"
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-700"
                  />
                  
                  {/* Very light scrim */}
                  <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-black/85 via-black/40 to-transparent pointer-events-none" />
                  <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/50 to-transparent pointer-events-none" />

                  {/* Top Badge */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-sm border border-amber-400/40 text-amber-200 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                      <Gift className="w-3 h-3 text-[#E8C582]" />
                      <span>02 • Gifting</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold text-amber-200 px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-sm border border-amber-400/30">
                      4 Collections
                    </span>
                  </div>

                  {/* Bottom Text */}
                  <div className="relative z-10 text-left">
                    <p className="text-[10px] font-mono tracking-widest text-[#E8C582] uppercase mb-1">
                      BESPOKE MERCHANDISE
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-amber-100 transition-colors leading-tight mb-1.5">
                      Corporate Gifting
                    </h3>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E8C582] group-hover:text-white uppercase tracking-wider transition-colors">
                      <span>Explore Gifting</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>

              {/* Connecting Central Emblem */}
              <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-white border-2 border-[#E8C582] shadow-2xl items-center justify-center p-2 pointer-events-none">
                <img
                  src="/assets/images/logo.png"
                  alt="Varenyam"
                  className="w-full h-auto object-contain"
                />
              </div>

            </div>

          </div>

        </div>
      </div>

    </section>
  );
}
