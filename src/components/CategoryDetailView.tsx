"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { 
  CategoryInfo, 
  ProductItem, 
  CategoryGalleryItem
} from "@/data/products";
import { 
  ArrowLeft, 
  ArrowRight, 
  Maximize2, 
  X, 
  MessageSquare,
  Send
} from "lucide-react";

interface CategoryDetailViewProps {
  category: CategoryInfo;
  products: ProductItem[];
  allCategories: CategoryInfo[];
  onSelectCategory: (categoryId: string) => void;
  onOpenRfq: (product?: ProductItem) => void;
  onBackToAll: () => void;
}

export default function CategoryDetailView({
  category,
  products,
  allCategories,
  onSelectCategory,
  onOpenRfq,
  onBackToAll
}: CategoryDetailViewProps) {
  const [lightboxImage, setLightboxImage] = useState<CategoryGalleryItem | null>(null);

  // Close lightbox on Escape key and lock background scrolling
  useEffect(() => {
    if (!lightboxImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxImage(null);
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxImage]);

  // Current category index and prev/next categories
  const currentIndex = allCategories.findIndex(c => c.id === category.id);
  const prevCategory = currentIndex > 0 ? allCategories[currentIndex - 1] : allCategories[allCategories.length - 1];
  const nextCategory = currentIndex < allCategories.length - 1 ? allCategories[currentIndex + 1] : allCategories[0];

  const { gallery } = category;
  const [activeMain, setActiveMain] = useState<CategoryGalleryItem>(gallery.main);
  const [secondaryImage, setSecondaryImage] = useState<CategoryGalleryItem | null>(gallery.secondary || null);
  const [tertiaryImage, setTertiaryImage] = useState<CategoryGalleryItem | null>(gallery.tertiary || null);

  useEffect(() => {
    setActiveMain(gallery.main);
    setSecondaryImage(gallery.secondary || null);
    setTertiaryImage(gallery.tertiary || null);
  }, [category.id]);

  const handleSwap = (which: "secondary" | "tertiary") => {
    if (which === "secondary" && secondaryImage) {
      const temp = activeMain;
      setActiveMain(secondaryImage);
      setSecondaryImage(temp);
    } else if (which === "tertiary" && tertiaryImage) {
      const temp = activeMain;
      setActiveMain(tertiaryImage);
      setTertiaryImage(temp);
    }
  };

  // Split products into 2 balanced columns for desktop
  const midpoint = Math.ceil(products.length / 2);
  const leftColProducts = products.slice(0, midpoint);
  const rightColProducts = products.slice(midpoint);

  return (
    <div className="space-y-16 max-w-7xl mx-auto">
      
      {/* 1. Minimal, subtle Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 font-medium">
        <Link href="/" className="hover:text-blue-900 transition-colors">
          Home
        </Link>
        <span className="text-slate-300">/</span>
        <button 
          onClick={onBackToAll}
          className="hover:text-blue-900 transition-colors font-medium"
        >
          Products &amp; Catalogue
        </button>
        <span className="text-slate-300">/</span>
        <span className="text-slate-800 font-semibold">{category.name}</span>
      </nav>

      {/* 2. Premium Category Header */}
      <div className="pt-2 pb-4">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span className="text-xs font-semibold text-slate-600 bg-slate-100/90 border border-slate-200/80 px-3 py-1 rounded-full">
            {products.length} products
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
          {category.name}
        </h1>

        <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-3xl">
          {category.description}
        </p>
      </div>

      {/* 3. Visual Category Gallery (Classic 1 Large + 2 Stacked Supporting Panels with Full Image Visibility) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        
        {/* Main Panel (Approx 60–65% width on desktop) - 100% FULLY VISIBLE, UN-CROPPED */}
        <div className="lg:col-span-7 xl:col-span-8">
          <div 
            onClick={() => setLightboxImage(activeMain)}
            className="group relative h-[380px] sm:h-[480px] lg:h-[510px] w-full rounded-3xl bg-slate-900 border border-slate-800 shadow-md overflow-hidden cursor-pointer flex items-center justify-center p-3 sm:p-5 hover:border-blue-700/60 transition-all"
          >
            {/* Ambient Blurred Background Glow */}
            <div 
              className="absolute inset-0 bg-cover bg-center blur-2xl opacity-20 scale-110 pointer-events-none" 
              style={{ backgroundImage: `url(${activeMain.url})` }} 
            />

            {/* Complete, Uncropped Main Image */}
            <img
              src={activeMain.url}
              alt={activeMain.alt}
              className="relative z-10 max-h-full max-w-full object-contain rounded-xl select-none transition-transform duration-300 group-hover:scale-[1.01]"
              loading="eager"
            />
            
            {/* Fullscreen HD Expand Prompt */}
            <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 hover:bg-white text-slate-900 text-xs font-bold backdrop-blur-md shadow-lg transition-all group-hover:scale-105">
              <Maximize2 className="w-3.5 h-3.5 text-blue-900" />
              <span>Click to Enlarge HD</span>
            </div>

            {/* Image Caption Pill */}
            {activeMain.caption && (
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto z-20 px-3.5 py-1.5 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-white text-xs font-medium max-w-md line-clamp-1 shadow-md">
                {activeMain.caption}
              </div>
            )}
          </div>
        </div>

        {/* Supporting Panels (Approx 35–40% width on desktop, 2 stacked) */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-5 justify-between">
          
          {secondaryImage && (
            <div 
              onClick={() => handleSwap("secondary")}
              className="group relative h-[180px] sm:h-[230px] lg:h-[242px] w-full rounded-2xl sm:rounded-3xl bg-slate-900 border border-slate-800 shadow-xs overflow-hidden cursor-pointer p-2.5 sm:p-3 flex items-center justify-center hover:border-blue-600/60 transition-all"
              title="Click to swap with main view"
            >
              <img
                src={secondaryImage.url}
                alt={secondaryImage.alt}
                className="max-h-full max-w-full object-contain rounded-lg"
                loading="lazy"
              />

              {/* Hover Badge */}
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold opacity-80 group-hover:opacity-100 flex items-center gap-1 transition-all">
                <Maximize2 className="w-3 h-3 text-blue-400" />
                <span>Click to View Large</span>
              </div>

              {secondaryImage.caption && (
                <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md text-slate-300 text-[11px] line-clamp-1">
                  {secondaryImage.caption}
                </div>
              )}
            </div>
          )}

          {tertiaryImage && (
            <div 
              onClick={() => handleSwap("tertiary")}
              className="group relative h-[180px] sm:h-[230px] lg:h-[242px] w-full rounded-2xl sm:rounded-3xl bg-slate-900 border border-slate-800 shadow-xs overflow-hidden cursor-pointer p-2.5 sm:p-3 flex items-center justify-center hover:border-blue-600/60 transition-all"
              title="Click to swap with main view"
            >
              <img
                src={tertiaryImage.url}
                alt={tertiaryImage.alt}
                className="max-h-full max-w-full object-contain rounded-lg"
                loading="lazy"
              />

              {/* Hover Badge */}
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold opacity-80 group-hover:opacity-100 flex items-center gap-1 transition-all">
                <Maximize2 className="w-3 h-3 text-blue-400" />
                <span>Click to View Large</span>
              </div>

              {tertiaryImage.caption && (
                <div className="absolute bottom-2 left-2 right-2 px-2.5 py-1 rounded-lg bg-black/75 backdrop-blur-md text-slate-300 text-[11px] line-clamp-1">
                  {tertiaryImage.caption}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

      {/* 4. Products Section — Extremely Clean Catalogue Rows */}
      <div className="pt-4">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8 tracking-tight">
          Products
        </h2>

        {/* Two-column layout on desktop, single-column on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-0">
          
          {/* Left Column */}
          <div className="divide-y divide-slate-200/80 border-t border-slate-200/80">
            {leftColProducts.map((product, idx) => {
              const itemNumber = (idx + 1).toString().padStart(2, "0");
              return (
                <div
                  key={product.id}
                  onClick={() => onOpenRfq(product)}
                  className="group flex items-center justify-between py-4 px-2 hover:bg-slate-100/60 rounded-xl transition-all cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 min-w-0 pr-4">
                    <span className="font-mono text-xs text-slate-400 font-semibold w-6 shrink-0 select-none">
                      {itemNumber}
                    </span>
                    <span className="font-medium text-sm sm:text-base text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                      {product.name}
                    </span>
                  </div>

                  <div className="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-blue-900 group-hover:translate-x-1 transition-all opacity-70 group-hover:opacity-100">
                    <span>Enquire</span>
                    <span className="text-sm">→</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column */}
          <div className="divide-y divide-slate-200/80 border-t border-slate-200/80 lg:border-t">
            {rightColProducts.map((product, idx) => {
              const itemNumber = (midpoint + idx + 1).toString().padStart(2, "0");
              return (
                <div
                  key={product.id}
                  onClick={() => onOpenRfq(product)}
                  className="group flex items-center justify-between py-4 px-2 hover:bg-slate-100/60 rounded-xl transition-all cursor-pointer"
                >
                  <div className="flex items-baseline gap-4 min-w-0 pr-4">
                    <span className="font-mono text-xs text-slate-400 font-semibold w-6 shrink-0 select-none">
                      {itemNumber}
                    </span>
                    <span className="font-medium text-sm sm:text-base text-slate-900 group-hover:text-blue-900 transition-colors leading-snug">
                      {product.name}
                    </span>
                  </div>

                  <div className="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-blue-900 group-hover:translate-x-1 transition-all opacity-70 group-hover:opacity-100">
                    <span>Enquire</span>
                    <span className="text-sm">→</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>

      {/* 5. Category Enquiry CTA */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center max-w-3xl mx-auto shadow-lg relative overflow-hidden border border-slate-800">
        <h3 className="text-2xl sm:text-3xl font-bold mb-3 tracking-tight">
          Need help selecting the right products?
        </h3>
        <p className="text-slate-300 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
          Talk to our team about your industrial requirements, volume supply, and technical specifications.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => onOpenRfq()}
            className="px-6 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            <span>Request an Enquiry</span>
          </button>
          
          <a
            href={`https://wa.me/919408556985?text=${encodeURIComponent(`Hello Varenyam, I am enquiring about products under the category: ${category.name}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold text-sm transition-all flex items-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp Us</span>
          </a>
        </div>
      </div>

      {/* 6. Clean Category Navigation */}
      <div className="flex items-center justify-between pt-8 border-t border-slate-200 text-xs sm:text-sm font-semibold">
        <button
          onClick={() => onSelectCategory(prevCategory.id)}
          className="text-slate-600 hover:text-blue-900 transition-colors flex items-center gap-2 group py-2"
        >
          <span className="group-hover:-translate-x-1 transition-transform">←</span>
          <span>{prevCategory.name}</span>
        </button>

        <button
          onClick={onBackToAll}
          className="text-slate-500 hover:text-blue-900 transition-colors uppercase tracking-wider text-xs py-2 px-3 rounded-lg hover:bg-slate-100"
        >
          All Categories
        </button>

        <button
          onClick={() => onSelectCategory(nextCategory.id)}
          className="text-slate-600 hover:text-blue-900 transition-colors flex items-center gap-2 group py-2"
        >
          <span>{nextCategory.name}</span>
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </button>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[99999] bg-slate-950/95 backdrop-blur-md p-3 sm:p-6 md:p-8 flex items-center justify-center overflow-hidden"
          >
            {/* Top-Right Floating Close Button */}
            <button
              onClick={() => setLightboxImage(null)}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 z-[100000] w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all border border-white/20 shadow-xl cursor-pointer"
              aria-label="Close image viewer"
            >
              <X className="w-5 h-5" />
            </button>

            <div 
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full max-h-[92vh] bg-slate-900 rounded-2xl sm:rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col"
            >
              {/* Inner Close Button on Card */}
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all border border-white/20"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex-1 overflow-hidden flex items-center justify-center bg-black/50 p-3 sm:p-5">
                <img
                  src={lightboxImage.url}
                  alt={lightboxImage.alt}
                  className="max-w-full max-h-[78vh] w-auto h-auto object-contain rounded-xl select-none shadow-2xl"
                />
              </div>

              {lightboxImage.caption && (
                <div className="py-3 px-6 bg-slate-900/90 border-t border-slate-800 text-center">
                  <p className="text-xs sm:text-sm font-semibold text-slate-200">
                    {lightboxImage.caption}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
