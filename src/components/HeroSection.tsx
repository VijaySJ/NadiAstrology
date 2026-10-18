import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, Calendar, ArrowRight, ShieldCheck, ScrollText } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative w-full min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#1A151E]">
      {/* Background Hero Image with Next/Image and Priority */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-temple.jpg"
          alt="Ancient South Indian Temple Gopuram in Tamil Nadu"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center scale-105 animate-in fade-in duration-1000"
        />
        {/* Layered cinematic overlays: gradient from deep plum to ensure high contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A151E] via-[#241D29]/75 to-[#1A151E]/60" />
        <div className="absolute inset-0 bg-[#241D29]/40 backdrop-brightness-95" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 text-center text-white">
        {/* Eyebrow heritage badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase bg-[#241D29]/80 text-[#D9AD67] border border-[#D9AD67]/50 shadow-lg backdrop-blur-md mb-6 sm:mb-8 animate-in fade-in slide-in-from-bottom-2 duration-500">
          <Sparkles className="w-3.5 h-3.5 text-[#D9AD67]" />
          <span>Vaitheeswaran Koil • Tamil Palm-Leaf Heritage</span>
        </div>

        {/* Primary Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight sm:leading-[1.15] drop-shadow-md animate-in fade-in slide-in-from-bottom-3 duration-700">
          Discover the Ancient Tradition of{" "}
          <span className="text-[#D9AD67] italic font-serif">Nadi Astrology</span>
        </h1>

        {/* Supporting Text */}
        <p className="mt-6 text-base sm:text-lg lg:text-xl text-[#ECE3D4] max-w-3xl mx-auto font-normal leading-relaxed drop-shadow animate-in fade-in slide-in-from-bottom-4 duration-800">
          Explore the heritage of Tamil palm-leaf astrology and learn about our
          consultation process through Agasthiyar Nadi Online.
        </p>

        {/* Key Heritage Highlights Pills */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-[#D9AD67] font-medium">
          <span className="flex items-center gap-1.5 bg-[#241D29]/60 px-3 py-1 rounded-full border border-white/10">
            <ScrollText className="w-3.5 h-3.5 text-[#D9AD67]" />
            <span>Preserved Olaichuvadi Lineage</span>
          </span>
          <span className="flex items-center gap-1.5 bg-[#241D29]/60 px-3 py-1 rounded-full border border-white/10">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D9AD67]" />
            <span>Confidential Yes/No Protocol</span>
          </span>
          <span className="flex items-center gap-1.5 bg-[#241D29]/60 px-3 py-1 rounded-full border border-white/10">
            <Sparkles className="w-3.5 h-3.5 text-[#D9AD67]" />
            <span>Bilingual Live Sessions</span>
          </span>
        </div>

        {/* Dual Call-to-Actions */}
        <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-5 duration-900">
          <Link
            href="/book-consultation"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm sm:text-base font-semibold tracking-wide text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-xl hover:shadow-2xl hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#D9AD67]"
          >
            <Calendar className="w-4 h-4" />
            <span>Book a Consultation</span>
          </Link>

          <Link
            href="/nadi-astrology"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white/95 hover:text-white bg-white/10 hover:bg-white/20 border border-white/30 hover:border-[#D9AD67] transition-all backdrop-blur-sm"
          >
            <span>Explore Nadi Astrology</span>
            <ArrowRight className="w-4 h-4 text-[#D9AD67]" />
          </Link>
        </div>

        {/* Non-dogmatic disclaimer snippet */}
        <p className="mt-8 text-[11px] sm:text-xs text-white/60 max-w-xl mx-auto">
          Offered as traditional cultural and contemplative spiritual guidance. Outcomes
          are belief-based and not scientifically guaranteed.
        </p>
      </div>
    </section>
  );
}
