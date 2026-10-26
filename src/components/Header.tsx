"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Phone,
  Mail,
  Calendar,
  Clock,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/lib/config";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Nadi" },
  { href: "/chapters", label: "16 Chapters" },
  { href: "/vaitheeswaran-koil", label: "Vaitheeswaran Koil" },
  { href: "/gallery", label: "Gallery" },
  { href: "/services", label: "Services" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/knowledge-centre", label: "Knowledge" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Slim Contact Bar */}
      <div className="bg-[#1A151E] text-[#ECE3D4] text-xs py-2 px-4 border-b border-[#D9AD67]/20">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-xs font-medium">
            <span className="flex items-center gap-1.5 text-[#D9AD67]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Authentic Vaitheeswaran Koil Heritage</span>
            </span>
            <span className="hidden md:inline-block text-white/30">•</span>
            <span className="hidden md:flex items-center gap-1.5 text-white/80">
              <Clock className="w-3.5 h-3.5 text-[#D9AD67]" />
              <span>{siteConfig.contact.businessHours}</span>
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            <a
              href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-1.5 hover:text-[#D9AD67] transition-colors"
              title="Call Consultation Desk"
            >
              <Phone className="w-3.5 h-3.5 text-[#D9AD67]" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
            <span className="text-white/30">•</span>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-1.5 hover:text-[#D9AD67] transition-colors"
              title="Email Inquiries"
            >
              <Mail className="w-3.5 h-3.5 text-[#D9AD67]" />
              <span className="hidden sm:inline">{siteConfig.contact.email}</span>
              <span className="sm:hidden">Email</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        className={`w-full transition-all duration-300 ${
          isScrolled
            ? "bg-[#241D29]/95 backdrop-blur-md shadow-lg border-b border-[#D9AD67]/30 py-3"
            : "bg-[#241D29] border-b border-[#D9AD67]/20 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo & Brand Identity */}
          <Link
            href="/"
            className="flex items-center gap-4 sm:gap-6 group relative py-1 outline-none focus:outline-none focus:ring-0 active:outline-none active:ring-0 rounded-lg -ml-1 sm:-ml-2"
            aria-label="Agasthiyar Nadi Online Home"
          >
            {/* Animated Logo Medallion Container */}
            <div className="relative flex items-center justify-center animate-divine-float my-1 flex-shrink-0">
              {/* Outer Pulsing Golden Aura Glow */}
              <div
                className="absolute -inset-2.5 sm:-inset-3 rounded-full bg-gradient-to-tr from-[#B38840] via-[#D9AD67] to-[#EED49F] opacity-60 blur-md animate-divine-aura -z-10 pointer-events-none"
                aria-hidden="true"
              />

              {/* Rotating Celestial Sunburst Halo Ring */}
              <div
                className="absolute -inset-3 sm:-inset-3.5 flex items-center justify-center pointer-events-none -z-10 animate-divine-spin group-hover:scale-105 transition-transform duration-700"
                aria-hidden="true"
              >
                <svg
                  viewBox="0 0 100 100"
                  className="w-full h-full text-[#D9AD67]/55 group-hover:text-[#D9AD67]/85 transition-colors duration-500"
                  fill="currentColor"
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="0.8"
                    strokeDasharray="2.5 3.5"
                    opacity="0.6"
                  />
                  {Array.from({ length: 16 }).map((_, i) => {
                    const angle = (i * 360) / 16;
                    return (
                      <polygon
                        key={`ray-${i}`}
                        points="48.5,3.5 51.5,3.5 50,0.5"
                        transform={`rotate(${angle} 50 50)`}
                      />
                    );
                  })}
                  {Array.from({ length: 16 }).map((_, i) => {
                    const angle = (i * 360) / 16 + 11.25;
                    return (
                      <circle
                        key={`dot-${i}`}
                        cx="50"
                        cy="4"
                        r="0.9"
                        transform={`rotate(${angle} 50 50)`}
                        opacity="0.75"
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Medallion Frame with Gold Metallic Gradient Border */}
              <div className="relative p-[2.5px] rounded-full bg-gradient-to-b from-[#EED49F] via-[#D9AD67] to-[#B38840] shadow-[0_0_16px_rgba(217,173,103,0.45)] group-hover:shadow-[0_0_24px_rgba(217,173,103,0.7)] group-hover:scale-105 transition-all duration-300">
                <div
                  className={`relative rounded-full overflow-hidden bg-[#1A151E] transition-all duration-300 ${
                    isScrolled
                      ? "w-14 h-14 sm:w-16 sm:h-16"
                      : "w-16 h-16 sm:w-20 sm:h-20 lg:w-[84px] lg:h-[84px]"
                  }`}
                >
                  <Image
                    src="/images/agasthiyar-munivar.png"
                    alt="Sage Agasthiyar Munivar Divine Emblem — Agasthiyar Nadi Online"
                    width={100}
                    height={100}
                    className="object-cover object-center w-full h-full transform group-hover:scale-110 transition-transform duration-500"
                    priority
                  />

                  {/* Divine Shimmer Light Sweep Effect */}
                  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-full">
                    <div className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent animate-divine-shimmer" />
                  </div>
                </div>
              </div>

              {/* Twinkling Divine Sparkle Badge */}
              <div
                className="absolute -top-1.5 -right-1.5 sm:-top-2 sm:-right-2 pointer-events-none text-[#EED49F] animate-divine-twinkle"
                aria-hidden="true"
              >
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 fill-[#D9AD67]/80 drop-shadow-[0_0_6px_#D9AD67]" />
              </div>
            </div>

            {/* Typography / Brand Identity with Safe Separation */}
            <div className="flex flex-col justify-center relative z-10 pl-1 sm:pl-2">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#EED49F] transition-colors duration-300 leading-tight">
                Agasthiyar Nadi
              </span>
              <span className="text-[11px] sm:text-xs uppercase tracking-widest text-[#D9AD67] font-semibold flex items-center gap-1.5 mt-0.5 whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D9AD67] animate-pulse" />
                Online Consultation
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-2 xl:px-2.5 py-1.5 text-xs xl:text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#D9AD67] bg-white/5 font-semibold"
                      : "text-white/90 hover:text-[#D9AD67] hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Consultation CTA & Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/book-consultation"
              className="hidden sm:inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#D9AD67] focus:ring-offset-2 focus:ring-offset-[#241D29]"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Consultation</span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-white hover:text-[#D9AD67] hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-[#D9AD67]"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[108px] sm:top-[96px] z-40 bg-[#1A151E]/95 backdrop-blur-md overflow-y-auto border-t border-[#D9AD67]/20 transition-all">
          <div className="px-5 py-6 space-y-4 max-w-md mx-auto">
            <div className="pb-3 border-b border-white/10">
              <span className="text-xs uppercase tracking-widest text-[#D9AD67] font-semibold">
                Navigation Menu
              </span>
            </div>
            <nav className="flex flex-col space-y-2">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`px-4 py-3 text-base font-medium rounded-lg transition-colors flex items-center justify-between ${
                      isActive
                        ? "text-[#D9AD67] bg-white/10 font-bold border-l-4 border-[#D9AD67]"
                        : "text-white hover:text-[#D9AD67] hover:bg-white/5"
                    }`}
                  >
                    <span>{link.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-white/10 space-y-3">
              <Link
                href="/book-consultation"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg text-sm font-semibold tracking-wide text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation</span>
              </Link>

              <div className="text-xs text-white/70 space-y-1.5 pt-2">
                <p className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D9AD67]" />
                  <span>{siteConfig.contact.phoneDisplay}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#D9AD67]" />
                  <span>{siteConfig.contact.email}</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
