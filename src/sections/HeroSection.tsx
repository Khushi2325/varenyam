"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { 
  ArrowUpRight, 
  ShieldCheck, 
  Gift, 
  Award,
  Truck
} from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative w-full bg-[#060B18] text-white min-h-[calc(100vh-80px)] lg:h-[calc(100vh-80px)] lg:max-h-[720px] flex items-center py-4 sm:py-6 lg:py-6 overflow-hidden border-b border-slate-800">
      
      {/* 1. Subtle Precision Blueprint Grid Background */}
      <div 
        className="absolute inset-0 opacity-15 pointer-events-none"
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
        <div className="absolute top-1/2 right-[30%] -translate-y-1/2 w-[450px] h-[450px] bg-cyan-500/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 right-[5%] -translate-y-1/2 w-[420px] h-[420px] bg-amber-500/10 rounded-full blur-[140px]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10 max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 xl:gap-10 items-center">
          
          {/* ========================================================================= */}
          {/* LEFT COLUMN: EDITORIAL STATEMENT & STACKED CTAs (5 Columns on Desktop)    */}
          {/* Sized cleanly to fit comfortably without vertical scrolling               */}
          {/* ========================================================================= */}
          <div className="lg:col-span-5 text-left py-1 lg:py-2">
            
            {/* Eyebrow Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-slate-300 text-[10px] sm:text-[11px] font-semibold tracking-[0.2em] uppercase mb-3 sm:mb-4 backdrop-blur-md shadow-xs"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              <span>ONE NAME. TWO WORLDS.</span>
            </motion.div>

            {/* Contrast Headline: Bold Sans + Editorial Luxury Italic Serif */}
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

            {/* Primary & Secondary Stacked CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col gap-2.5 max-w-xs mb-5 sm:mb-6"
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
                className="w-full inline-flex items-center justify-between px-5 py-3 sm:py-3.5 rounded-xl bg-[#070D1E] hover:bg-white/10 border border-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all transform hover:-translate-y-0.5 group backdrop-blur-md"
              >
                <span className="group-hover:text-[#E8C582] transition-colors">CORPORATE GIFTING</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>

            {/* Micro Trust Badges */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-[11px] text-slate-400 font-medium"
            >
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5">
                <ShieldCheck className="w-3 h-3 text-cyan-400" />
                <span>23 Categories</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5">
                <Gift className="w-3 h-3 text-[#E8C582]" />
                <span>Bespoke Gifting</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5">
                <Award className="w-3 h-3 text-emerald-400" />
                <span>IS/EN/ATEX</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/5">
                <Truck className="w-3 h-3 text-sky-400" />
                <span>Pan-India</span>
              </span>
            </motion.div>

          </div>

          {/* ========================================================================= */}
          {/* RIGHT COLUMN: CRYSTAL-CLEAR DUAL PORTAL STAGE (7 Columns on Desktop)      */}
          {/* Fits on the 1st screen with ZERO scrolling required. Uncropped & Crisp.   */}
          {/* ========================================================================= */}
          <div className="lg:col-span-7 relative">
            
            <div className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-4 xl:gap-5 h-[340px] sm:h-[380px] lg:h-[410px] xl:h-[440px]">
              
              {/* ------------------------------------------------------------------- */}
              {/* CARD 1: INDUSTRIAL SOLUTIONS (CRISP, UNBROKEN HIGH-RESOLUTION VIEW) */}
              {/* ------------------------------------------------------------------- */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="h-full"
              >
                <Link
                  href="/products"
                  className="group relative block h-full w-full rounded-2xl lg:rounded-3xl overflow-hidden border border-cyan-500/40 hover:border-cyan-300 shadow-xl transition-all duration-300 bg-slate-950 flex flex-col justify-between p-4 sm:p-5"
                >
                  {/* Clean Background Image */}
                  <img
                    src="/assets/images/hero_industrial_portal.jpg"
                    alt="Varenyam Industrial Safety Solutions"
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-65"
                  />
                  
                  {/* Gradient Overlay for Text Clarity */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/55 to-black/20 pointer-events-none" />

                  {/* Top Badge */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-950/85 border border-cyan-400/50 text-cyan-300 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm">
                      <ShieldCheck className="w-3 h-3 text-cyan-400" />
                      <span>01 • Industrial</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold text-cyan-300 px-2 py-0.5 rounded bg-black/60 border border-cyan-500/30 backdrop-blur-sm">
                      23 Categories
                    </span>
                  </div>

                  {/* Bottom Typography & Action */}
                  <div className="relative z-10 text-left">
                    <p className="text-[10px] font-mono tracking-widest text-cyan-400/90 uppercase mb-0.5 sm:mb-1">
                      PLANT SAFETY &amp; PPE
                    </p>
                    <h3 className="text-lg sm:text-xl xl:text-2xl font-bold text-white group-hover:text-cyan-200 transition-colors leading-tight mb-1.5 sm:mb-2">
                      Industrial Solutions
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-300/85 line-clamp-2 mb-2.5 sm:mb-3 leading-relaxed">
                      209 certified products under one roof for greenfield projects and plant maintenance.
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-cyan-300 group-hover:text-white uppercase tracking-wider transition-colors">
                      <span>Explore Catalogue</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>

              {/* ------------------------------------------------------------------- */}
              {/* CARD 2: CORPORATE GIFTING (CRISP, UNBROKEN LUXURY SHOWCASE VIEW)   */}
              {/* ------------------------------------------------------------------- */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.22 }}
                className="h-full"
              >
                <Link
                  href="/corporate-gifting"
                  className="group relative block h-full w-full rounded-2xl lg:rounded-3xl overflow-hidden border border-amber-500/40 hover:border-[#E8C582] shadow-xl transition-all duration-300 bg-stone-950 flex flex-col justify-between p-4 sm:p-5"
                >
                  {/* Clean Background Image */}
                  <img
                    src="/assets/images/varenyam_branded_gifting_box.jpg"
                    alt="Varenyam Bespoke Corporate Gifting"
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 opacity-65"
                  />
                  
                  {/* Gradient Overlay for Text Clarity */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060B18] via-[#060B18]/55 to-black/20 pointer-events-none" />

                  {/* Top Badge */}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-950/85 border border-[#E8C582]/50 text-[#E8C582] text-[10px] sm:text-[11px] font-bold uppercase tracking-wider backdrop-blur-md shadow-sm">
                      <Gift className="w-3 h-3 text-[#E8C582]" />
                      <span>02 • Gifting</span>
                    </span>
                    <span className="text-[10px] font-mono font-bold text-[#E8C582] px-2 py-0.5 rounded bg-black/60 border border-amber-500/30 backdrop-blur-sm">
                      4 Collections
                    </span>
                  </div>

                  {/* Bottom Typography & Action */}
                  <div className="relative z-10 text-left">
                    <p className="text-[10px] font-mono tracking-widest text-[#E8C582]/90 uppercase mb-0.5 sm:mb-1">
                      BESPOKE MERCHANDISE
                    </p>
                    <h3 className="text-lg sm:text-xl xl:text-2xl font-bold text-white group-hover:text-amber-200 transition-colors leading-tight mb-1.5 sm:mb-2">
                      Corporate Gifting
                    </h3>
                    <p className="text-[11px] sm:text-xs text-slate-300/85 line-clamp-2 mb-2.5 sm:mb-3 leading-relaxed">
                      Custom gold foil branding, executive hampers, onboarding kits &amp; pan-India delivery.
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold text-[#E8C582] group-hover:text-white uppercase tracking-wider transition-colors">
                      <span>Explore Gifting</span>
                      <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </Link>
              </motion.div>

              {/* Connecting Central Emblem */}
              <div className="hidden sm:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-11 h-11 lg:w-13 lg:h-13 rounded-full bg-white border-2 border-[#E8C582] shadow-2xl items-center justify-center p-2 pointer-events-none">
                <img
                  src="/assets/images/logo.png"
                  alt="Varenyam Official Logo"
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
