"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Sparkles,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Share2,
  Check,
  Filter,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { GalleryItem } from "@/types";
import { siteConfig } from "@/lib/config";

interface GalleryViewProps {
  items: GalleryItem[];
  initialCategory?: string;
  showFilters?: boolean;
  limit?: number;
  enableLightbox?: boolean;
}

export function GalleryView({
  items,
  initialCategory = "All",
  showFilters = true,
  limit,
  enableLightbox = true,
}: GalleryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  // Derive unique categories with counts
  const categories = [
    { name: "All", count: items.length },
    ...Array.from(new Set(items.map((i) => i.category))).map((cat) => ({
      name: cat,
      count: items.filter((i) => i.category === cat).length,
    })),
  ];

  // Filter items
  const filteredItems =
    selectedCategory === "All"
      ? items
      : items.filter((i) => i.category === selectedCategory);

  const displayItems = limit ? filteredItems.slice(0, limit) : filteredItems;

  // Lightbox handlers
  const openLightbox = (index: number) => {
    if (!enableLightbox) return;
    setLightboxIndex(index);
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
    document.body.style.overflow = "unset";
  }, []);

  const nextImage = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev! + 1) % displayItems.length);
  }, [lightboxIndex, displayItems.length]);

  const prevImage = useCallback(() => {
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (prev) => (prev! - 1 + displayItems.length) % displayItems.length
    );
  }, [lightboxIndex, displayItems.length]);

  // Keyboard navigation for lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, closeLightbox, nextImage, prevImage]);

  const activeItem = lightboxIndex !== null ? displayItems[lightboxIndex] : null;

  const handleShare = async (item: GalleryItem) => {
    const shareUrl = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.title,
          text: `${item.title} - Agasthiyar Nadi Astrology Archives`,
          url: shareUrl,
        });
      } catch {
        // Fallback
      }
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${item.title} - ${shareUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="w-full">
      {/* Category Filter Tabs */}
      {showFilters && (
        <div className="mb-10 sm:mb-14">
          <div className="flex items-center justify-center gap-2 mb-4 text-xs uppercase tracking-wider text-[#B38840] font-semibold">
            <Filter className="w-3.5 h-3.5" />
            <span>Filter Archives By Sacred Category</span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  onClick={() => setSelectedCategory(cat.name)}
                  className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 flex items-center gap-2 shadow-sm ${
                    isActive
                      ? "bg-gradient-to-r from-[#D9AD67] to-[#B38840] text-[#1A151E] font-semibold shadow-md shadow-[#D9AD67]/30 scale-105"
                      : "bg-white text-[#241D29]/80 hover:text-[#241D29] hover:bg-[#FAF6EE] border border-[#D9AD67]/30"
                  }`}
                >
                  <span>{cat.name}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? "bg-[#1A151E]/20 text-[#1A151E]"
                        : "bg-[#D9AD67]/15 text-[#B38840]"
                    }`}
                  >
                    {cat.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Modern Fluid Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {displayItems.map((item, index) => {
          // Dynamic aspect ratios and featured card spans for fluid bento look
          const isWide = item.aspect === "wide" && (index === 0 || index === 1);

          return (
            <div
              key={item.id}
              onClick={() => openLightbox(index)}
              className={`group relative rounded-2xl sm:rounded-3xl overflow-hidden cursor-pointer bg-[#1A151E] border border-[#D9AD67]/30 hover:border-[#D9AD67] transition-all duration-500 hover:shadow-2xl hover:shadow-[#D9AD67]/20 flex flex-col justify-between ${
                isWide ? "md:col-span-2 lg:col-span-2" : "col-span-1"
              }`}
            >
              {/* Image Container */}
              <div
                className={`relative w-full overflow-hidden bg-[#241D29] ${
                  isWide
                    ? "aspect-[16/9] sm:aspect-[21/10]"
                    : item.aspect === "tall"
                    ? "aspect-[4/5] sm:aspect-[3/4]"
                    : "aspect-[4/3] sm:aspect-[16/11]"
                }`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 768px) 100vw, 80vw"
                      : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  }
                  className="object-cover object-center group-hover:scale-108 transition-transform duration-700 ease-out"
                />

                {/* Subtle Multi-gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A151E] via-[#1A151E]/30 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-300" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />

                {/* Top Badges Bar */}
                <div className="absolute top-3 sm:top-4 left-3 sm:left-4 right-3 sm:right-4 flex items-center justify-between gap-2 z-10 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-[#1A151E]/85 backdrop-blur-md text-[#D9AD67] border border-[#D9AD67]/40 shadow-sm">
                    <Sparkles className="w-3 h-3 text-[#D9AD67]" />
                    <span>{item.category}</span>
                  </span>

                  {item.year && (
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/15 backdrop-blur-md text-white/95 border border-white/20 shadow-sm">
                      {item.year}
                    </span>
                  )}
                </div>
              </div>

              {/* Information Drawer */}
              <div className="p-5 sm:p-6 bg-gradient-to-b from-[#1A151E] to-[#241D29] border-t border-[#D9AD67]/20 flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-[11px] sm:text-xs text-[#D9AD67] font-medium tracking-wide mb-1 font-serif">
                    {item.tamilTitle}
                  </p>
                  <h3 className="font-serif text-base sm:text-lg font-bold text-white group-hover:text-[#D9AD67] transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-[#ECE3D4]/75 line-clamp-2 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-[#ECE3D4]/60">
                  <span className="text-[11px] text-[#D9AD67] font-medium">
                    Vaitheeswaran Koil Archives
                  </span>
                  <span className="text-[11px] text-white/40">Sacred Vault</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Immersive Lightbox Modal */}
      {lightboxIndex !== null && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-8 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Lightbox Content Container */}
          <div
            className="relative w-full max-w-5xl max-h-[92vh] bg-[#1A151E] border border-[#D9AD67]/50 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar for Mobile & Close Button */}
            <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleShare(activeItem)}
                className="w-10 h-10 rounded-full bg-black/70 hover:bg-[#D9AD67] hover:text-[#1A151E] text-white/90 border border-white/20 hover:border-[#D9AD67] transition-all flex items-center justify-center shadow-lg"
                title="Share or copy archive link"
                aria-label="Share"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                className="w-10 h-10 rounded-full bg-black/70 hover:bg-[#D9AD67] hover:text-[#1A151E] text-white/90 border border-white/20 hover:border-[#D9AD67] transition-all flex items-center justify-center shadow-lg"
                title="Close Lightbox (Esc)"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Left / Top: High-Res Image Display Area */}
            <div className="relative flex-1 bg-black flex items-center justify-center min-h-[320px] sm:min-h-[460px] lg:min-h-[580px] overflow-hidden">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 65vw"
                className="object-contain"
              />

              {/* Prev & Next Floating Buttons */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevImage();
                }}
                className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-[#D9AD67] hover:text-[#1A151E] text-white border border-[#D9AD67]/40 transition-all flex items-center justify-center shadow-lg backdrop-blur-sm"
                aria-label="Previous Image"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextImage();
                }}
                className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-[#D9AD67] hover:text-[#1A151E] text-white border border-[#D9AD67]/40 transition-all flex items-center justify-center shadow-lg backdrop-blur-sm"
                aria-label="Next Image"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              {/* Bottom Image Count Badge */}
              <div className="absolute bottom-4 left-4 z-10 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md text-white/80 text-xs font-mono border border-white/20">
                {lightboxIndex + 1} / {displayItems.length}
              </div>
            </div>

            {/* Right / Bottom: Detailed Info & Action Sidebar */}
            <div className="w-full lg:w-96 p-6 sm:p-8 bg-gradient-to-b from-[#1A151E] to-[#241D29] border-t lg:border-t-0 lg:border-l border-[#D9AD67]/30 flex flex-col justify-between overflow-y-auto max-h-[40vh] lg:max-h-none">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40">
                    {activeItem.category}
                  </span>
                  {activeItem.year && (
                    <span className="px-2.5 py-0.5 rounded-full text-xs text-white/60 bg-white/5 border border-white/10">
                      {activeItem.year}
                    </span>
                  )}
                </div>

                <div>
                  <p className="text-xs sm:text-sm text-[#D9AD67] font-serif font-medium">
                    {activeItem.tamilTitle}
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1 leading-snug">
                    {activeItem.title}
                  </h3>
                </div>

                <div className="h-px w-full bg-gradient-to-r from-[#D9AD67]/50 via-white/10 to-transparent my-3" />

                <p className="text-xs sm:text-sm text-[#ECE3D4]/85 leading-relaxed">
                  {activeItem.description}
                </p>

                <div className="bg-[#241D29]/70 rounded-xl p-3.5 border border-[#D9AD67]/20 space-y-2 text-xs text-[#ECE3D4]/70">
                  <div className="flex items-center justify-between">
                    <span className="text-white/50">Origin:</span>
                    <span className="text-[#D9AD67] font-medium">
                      Vaitheeswaran Koil & Tamil Nadu
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/50">Manuscript Type:</span>
                    <span className="text-white/90">
                      Grantha & Archaic Sen-Thamizh
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/50">Preservation:</span>
                    <span className="text-white/90">
                      Herbal Oil & Teak Vault
                    </span>
                  </div>
                </div>
              </div>

              {/* Consultation CTAs */}
              <div className="pt-6 mt-6 border-t border-white/10 space-y-3">
                <Link
                  href="/book-consultation"
                  onClick={closeLightbox}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#1A151E] bg-gradient-to-r from-[#D9AD67] to-[#B38840] hover:from-[#EED49F] hover:to-[#D9AD67] transition-all shadow-lg shadow-[#D9AD67]/20"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Consultation With This Lineage</span>
                </Link>

                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                    `Namaste. I am viewing the sacred gallery photo: "${activeItem.title}" and would like to inquire about palm-leaf consultation.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-white bg-[#1B342A] hover:bg-[#25D366] hover:text-white border border-[#D9AD67]/40 transition-all"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>Ask Us on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
