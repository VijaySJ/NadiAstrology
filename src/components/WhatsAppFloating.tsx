"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Phone,
  Mail,
  X,
  Sparkles,
  ArrowUpRight,
  Minimize2,
  Maximize2,
  MessageCircle,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { siteConfig } from "@/lib/config";

// Official brand vector icons
function InstagramIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="white" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441 1.44s-.645 1.44-1.441 1.44c-.795 0-1.439-.645-1.439-1.44s.644-1.44 1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="white" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function YouTubeIcon({ className = "w-5 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" className={className} fill="none" aria-hidden="true">
      <rect width="28" height="20" rx="5" fill="white" />
      <polygon points="11,5 19,10 11,15" fill="#FF0000" />
    </svg>
  );
}

export function WhatsAppFloating() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [showPillPrompt, setShowPillPrompt] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  const whatsappMessage = encodeURIComponent(
    "Namaste Guruji Silambarasan. I am visiting Agasthiyar Nadi Online and would like to inquire about a palm-leaf astrology consultation."
  );
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${whatsappMessage}`;

  // Consultation channels (Direct & Instant)
  const primaryChannels = [
    {
      id: "whatsapp",
      label: "WhatsApp Consultation",
      detail: "+91 93602 59699",
      subtext: "Direct desk of Guruji Silambarasan",
      badge: "Instant Reply",
      badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
      href: whatsappUrl,
      bgStyle: { backgroundColor: "#25D366" },
      icon: <WhatsAppIcon className="w-5 h-5 text-white" fill="white" />,
      target: "_blank",
    },
    {
      id: "phone",
      label: "Call Consultation Desk",
      detail: siteConfig.contact.phoneDisplay,
      subtext: "Speak directly with our heritage desk",
      badge: "Direct Call",
      badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/30",
      href: `tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`,
      bgStyle: {
        background: "linear-gradient(135deg, #FFA726 0%, #FB8C00 50%, #F57C00 100%)",
      },
      icon: <Phone className="w-4.5 h-4.5 text-white fill-white -rotate-12" />,
      target: undefined,
    },
  ];

  // Social Media Channels
  const socialChannels = [
    {
      id: "instagram",
      label: "Instagram",
      detail: "@agasthiyarnadionline",
      subtext: "Reels & updates",
      href: siteConfig.social.instagram,
      bgStyle: {
        background:
          "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
      },
      icon: <InstagramIcon className="w-4.5 h-4.5" />,
      target: "_blank",
    },
    {
      id: "youtube",
      label: "YouTube",
      detail: "@agasthiyarnadionline",
      subtext: "Videos & updates",
      href: siteConfig.social.youtube,
      bgStyle: { backgroundColor: "#FF0000" },
      icon: <YouTubeIcon className="w-5 h-4" />,
      target: "_blank",
    },
    {
      id: "facebook",
      label: "Facebook",
      detail: "@agsthiyar.nadi",
      subtext: "Official page",
      href: siteConfig.social.facebook,
      bgStyle: { backgroundColor: "#1877F2" },
      icon: <FacebookIcon className="w-4.5 h-4.5" />,
      target: "_blank",
    },
    {
      id: "gmail",
      label: "Email Support",
      detail: siteConfig.social.gmail,
      subtext: "Formal consultation inquiries",
      href: `mailto:${siteConfig.social.gmail}`,
      bgStyle: { backgroundColor: "#EA4335" },
      icon: <Mail className="w-4.5 h-4.5 text-white" />,
      target: undefined,
    },
  ];

  // Auto-dismiss pill prompt after 8 seconds on initial load, or when interacted
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPillPrompt(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleOpen = () => {
    setIsOpen((prev) => !prev);
    setShowPillPrompt(false);
  };

  const handleMinimize = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMinimized(true);
    setIsOpen(false);
  };

  const handleRestore = () => {
    setIsMinimized(false);
    setIsOpen(true);
  };

  // State 1: Ultra-compact edge tab when user explicitly minimizes
  if (isMinimized) {
    return (
      <aside
        className="fixed right-0 bottom-24 sm:bottom-28 z-50 flex items-center shadow-2xl animate-fade-in"
        aria-label="Restore Contact Menu"
      >
        <button
          onClick={handleRestore}
          className="flex items-center gap-1.5 px-3 py-2 rounded-l-full bg-[#1A151E]/95 text-[#D9AD67] border-y border-l border-[#D9AD67]/50 shadow-xl hover:bg-[#241D29] hover:text-[#EED49F] transition-all duration-200 cursor-pointer group"
          title="Expand Quick Connect Menu"
          aria-label="Expand Quick Connect Menu"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <MessageCircle className="w-4 h-4 text-emerald-400" />
          <span className="text-xs font-semibold tracking-wide pr-1">Connect</span>
          <Maximize2 className="w-3.5 h-3.5 text-white/60 group-hover:text-white transition-colors" />
        </button>
      </aside>
    );
  }

  return (
    <>
      {/* Mobile Backdrop Overlay: Tapping outside smoothly collapses the menu */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/45 backdrop-blur-xs z-40 sm:hidden transition-opacity duration-300"
          aria-hidden="true"
        />
      )}

      <aside
        ref={containerRef}
        className="fixed right-3.5 sm:right-6 bottom-4 sm:bottom-6 z-50 flex flex-col items-end select-none"
        aria-label="Direct Consultation & Social Channels"
      >
        {/* EXPANDABLE MENU CARD */}
        {isOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Quick Consultation Channels"
            className="mb-3 w-[calc(100vw-1.75rem)] sm:w-[360px] max-w-[380px] bg-[#1A151E]/95 backdrop-blur-xl border border-[#D9AD67]/50 rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.65)] overflow-hidden transition-all duration-300 animate-in fade-in zoom-in-95"
          >
            {/* Card Header with Shrink / Close Controls */}
            <div className="relative px-4 sm:px-5 py-3.5 bg-gradient-to-r from-[#241D29] via-[#1A151E] to-[#241D29] border-b border-[#D9AD67]/25 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-[#D9AD67]/15 border border-[#D9AD67]/40 flex items-center justify-center text-[#D9AD67]">
                  <Sparkles className="w-4 h-4 animate-divine-twinkle" />
                </div>
                <div>
                  <h3 className="font-serif text-sm sm:text-base font-bold text-white tracking-wide">
                    Agasthiyar Nadi Connect
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-[#D9AD67]/90 font-medium">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    <span>Desk Active • 9 AM – 7 PM IST</span>
                  </div>
                </div>
              </div>

              {/* Header Action Buttons (Minimize / Close) */}
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handleMinimize}
                  className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Minimize to edge tab"
                  aria-label="Minimize contact dock to screen edge"
                >
                  <Minimize2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  title="Close menu"
                  aria-label="Close contact menu"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Channels Body */}
            <div className="p-3 sm:p-4 space-y-3 max-h-[calc(100vh-160px)] sm:max-h-[500px] overflow-y-auto">
              {/* PRIMARY CONSULTATION CHANNELS */}
              <div>
                <p className="px-1 mb-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#D9AD67]">
                  Instant Consultation
                </p>
                <div className="space-y-2">
                  {primaryChannels.map((ch) => (
                    <a
                      key={ch.id}
                      href={ch.href}
                      target={ch.target}
                      rel={ch.target ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between p-2.5 sm:p-3 rounded-xl sm:rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-[#D9AD67]/50 transition-all duration-200"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          style={ch.bgStyle}
                          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 shadow-md group-hover:scale-105 transition-transform"
                        >
                          {ch.icon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-semibold text-white group-hover:text-[#D9AD67] transition-colors">
                              {ch.label}
                            </span>
                            <span
                              className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full border ${ch.badgeColor}`}
                            >
                              {ch.badge}
                            </span>
                          </div>
                          <p className="text-[11px] sm:text-xs text-white/70 font-mono">
                            {ch.detail}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-white/40 group-hover:text-[#D9AD67] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </a>
                  ))}
                </div>
              </div>

              {/* SOCIAL MEDIA CHANNELS */}
              <div>
                <p className="px-1 mb-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#D9AD67]">
                  Follow Us on Social Media
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {socialChannels.map((ch) => (
                    <a
                      key={ch.id}
                      href={ch.href}
                      target={ch.target}
                      rel={ch.target ? "noopener noreferrer" : undefined}
                      className="group flex items-center gap-2.5 p-2 sm:p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 hover:border-[#D9AD67]/40 transition-all duration-200"
                    >
                      <div
                        style={ch.bgStyle}
                        className="w-8 h-8 sm:w-8.5 sm:h-8.5 rounded-full flex items-center justify-center shrink-0 shadow-sm group-hover:scale-110 transition-transform"
                      >
                        {ch.icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-white truncate group-hover:text-[#D9AD67] transition-colors">
                          {ch.label}
                        </p>
                        <p className="text-[10px] text-white/60 truncate">
                          {ch.detail}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Card Footer: Trust Indicator */}
            <div className="px-4 py-2 bg-black/40 border-t border-white/10 flex items-center justify-center text-[11px] text-white/60">
              <span className="flex items-center gap-1.5 text-white/70">
                <span>🔒 Confidential & Direct Consultations</span>
              </span>
            </div>
          </div>
        )}

        {/* FLOATING ACTION TRIGGER BAR (Notable, Compact, Expand/Shrink controller) */}
        <div className="flex items-center gap-2">
          {/* Subtle Attention Pill (Notices visitor without disturbing content) */}
          {!isOpen && showPillPrompt && (
            <div
              onClick={toggleOpen}
              className="hidden xs:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1A151E]/95 text-white text-xs font-medium border border-[#D9AD67]/50 shadow-xl cursor-pointer hover:border-[#D9AD67] transition-all duration-200 animate-in fade-in slide-in-from-right-3"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D9AD67] animate-divine-twinkle" />
              <span className="text-[#D9AD67] font-semibold">Consult Online</span>
              <span className="text-white/50">•</span>
              <span className="text-white/80">WhatsApp & Call</span>
            </div>
          )}

          {/* MAIN FLOATING ACTION BUTTON (FAB) */}
          <button
            type="button"
            onClick={toggleOpen}
            aria-expanded={isOpen}
            aria-label={
              isOpen
                ? "Close consultation menu"
                : "Expand consultation and social channels"
            }
            className={`relative group w-13 h-13 sm:w-14 sm:h-14 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D9AD67] ${
              isOpen
                ? "bg-[#241D29] text-white border-2 border-[#D9AD67] shadow-xl hover:bg-[#1A151E] scale-100"
                : "bg-gradient-to-br from-[#1A151E] via-[#2A2033] to-[#1A151E] text-white border-2 border-[#D9AD67]/80 shadow-[0_8px_30px_rgba(217,173,103,0.35)] hover:shadow-[0_12px_40px_rgba(217,173,103,0.55)] hover:scale-105 active:scale-95"
            }`}
          >
            {/* Glowing Golden Pulse Ring when collapsed (makes it notably visible) */}
            {!isOpen && (
              <span className="absolute -inset-1 rounded-full bg-[#D9AD67]/25 blur-sm animate-pulse pointer-events-none" />
            )}

            {/* Live Status Beacon dot */}
            {!isOpen && (
              <span className="absolute top-0 right-0 flex h-3.5 w-3.5 -mt-0.5 -mr-0.5 z-10">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500 border-2 border-[#1A151E]"></span>
              </span>
            )}

            {/* Icon Transition: Morph between Expand (WhatsApp/Contact) and Shrink (X) */}
            <div className="relative z-10 flex items-center justify-center transition-transform duration-300">
              {isOpen ? (
                <div className="flex items-center justify-center rotate-0 transition-transform duration-300">
                  <X className="w-6 h-6 text-[#D9AD67]" />
                </div>
              ) : (
                <div className="flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
                  <div className="relative">
                    <WhatsAppIcon className="w-7 h-7 text-[#25D366]" fill="#25D366" />
                    <span className="absolute -bottom-1 -right-1 bg-[#FFA726] rounded-full p-0.5 border border-[#1A151E]">
                      <Phone className="w-2.5 h-2.5 text-white fill-white" />
                    </span>
                  </div>
                </div>
              )}
            </div>

            {/* Sleek Tooltip on Desktop */}
            {!isOpen && (
              <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1A151E]/95 text-white text-xs font-medium border border-[#D9AD67]/40 shadow-2xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                <span className="font-semibold text-[#D9AD67]">Connect with Us</span>
                <span className="text-white/60">•</span>
                <span className="text-white/80">WhatsApp, Call & Social</span>
              </div>
            )}
          </button>
        </div>
      </aside>
    </>
  );
}

export default WhatsAppFloating;
