"use client";

import React from "react";
import { Phone, Mail } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { siteConfig } from "@/lib/config";

// Official Vector Icons matching user's design reference

function InstagramIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="white" aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function FacebookIcon({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="white" aria-hidden="true">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function YouTubeIcon({ className = "w-7 h-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 20" className={className} fill="none" aria-hidden="true">
      <rect width="28" height="20" rx="5" fill="white" />
      <polygon points="11,5 19,10 11,15" fill="#FF0000" />
    </svg>
  );
}

export function WhatsAppFloating() {
  const whatsappMessage = encodeURIComponent(
    "Namaste. I am visiting Agasthiyar Nadi Online and would like to inquire about a palm-leaf astrology consultation."
  );
  const whatsappUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${whatsappMessage}`;

  const buttons = [
    {
      id: "whatsapp",
      label: "WhatsApp Consultation",
      detail: "+91 93602 59699",
      href: whatsappUrl,
      bgClass: "bg-[#25D366] hover:bg-[#20BA56]",
      style: { backgroundColor: "#25D366" },
      icon: <WhatsAppIcon className="w-6 h-6 text-white" fill="white" />,
      target: "_blank",
    },
    {
      id: "phone",
      label: "Call Consultation Desk",
      detail: siteConfig.contact.phoneDisplay,
      href: `tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`,
      bgClass: "",
      style: {
        background: "linear-gradient(135deg, #FFA726 0%, #FB8C00 50%, #F57C00 100%)",
      },
      icon: <Phone className="w-6 h-6 text-white fill-white -rotate-12" />,
      target: undefined,
    },
    {
      id: "instagram",
      label: "Instagram",
      detail: "@agasthiyarnadionline",
      href: siteConfig.social.instagram,
      bgClass: "",
      style: {
        background:
          "radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%, #d6249f 60%, #285AEB 90%)",
      },
      icon: <InstagramIcon className="w-6 h-6" />,
      target: "_blank",
    },
    {
      id: "facebook",
      label: "Facebook Page",
      detail: "@agsthiyar.nadi",
      href: siteConfig.social.facebook,
      bgClass: "bg-[#1877F2] hover:bg-[#166FE5]",
      style: { backgroundColor: "#1877F2" },
      icon: <FacebookIcon className="w-6 h-6" />,
      target: "_blank",
    },
    {
      id: "youtube",
      label: "YouTube Channel",
      detail: "@agasthiyarnadionline",
      href: siteConfig.social.youtube,
      bgClass: "bg-[#FF0000] hover:bg-[#E60000]",
      style: { backgroundColor: "#FF0000" },
      icon: <YouTubeIcon className="w-7 h-5" />,
      target: "_blank",
    },
    {
      id: "gmail",
      label: "Email Support",
      detail: siteConfig.social.gmail,
      href: `mailto:${siteConfig.social.gmail}`,
      bgClass: "bg-[#EA4335] hover:bg-[#D93025]",
      style: { backgroundColor: "#EA4335" },
      icon: <Mail className="w-6 h-6 text-white" />,
      target: undefined,
    },
  ];

  return (
    <aside
      className="fixed right-3.5 sm:right-5 bottom-6 sm:top-1/2 sm:-translate-y-1/2 sm:bottom-auto z-50 flex flex-col items-center gap-2.5 sm:gap-3"
      aria-label="Floating Social & Consultation Channels"
    >
      {buttons.map((btn) => (
        <a
          key={btn.id}
          href={btn.href}
          target={btn.target}
          rel={btn.target ? "noopener noreferrer" : undefined}
          style={btn.style}
          className="relative group w-12 h-12 sm:w-13 sm:h-13 rounded-full flex items-center justify-center shadow-lg hover:shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#D9AD67]"
          aria-label={`${btn.label} - ${btn.detail}`}
          title={`${btn.label} (${btn.detail})`}
        >
          {/* Channel Icon */}
          <span className="flex items-center justify-center transform group-hover:scale-105 transition-transform">
            {btn.icon}
          </span>

          {/* Sleek Left Hover Tooltip */}
          <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1A151E]/95 text-white text-xs font-medium border border-[#D9AD67]/40 shadow-2xl whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <span className="font-semibold text-[#D9AD67]">{btn.label}</span>
            <span className="text-white/60">•</span>
            <span className="text-white/80">{btn.detail}</span>
          </div>
        </a>
      ))}
    </aside>
  );
}
