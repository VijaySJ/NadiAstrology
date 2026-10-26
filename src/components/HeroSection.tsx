"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  Phone,
  Scroll,
  Globe2,
  MapPin,
  Award,
  Video,
  ShieldCheck,
  CheckCircle2,
  Calendar,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { siteConfig } from "@/lib/config";

export function HeroSection() {
  const trustFeatures = [
    {
      title: "Hereditary",
      subtitle: "Nadi Astrologer",
      icon: Award,
    },
    {
      title: "Traditional",
      subtitle: "Palm Leaf Reading",
      icon: Scroll,
    },
    {
      title: "Online consultations",
      subtitle: "worldwide",
      icon: Globe2,
    },
    {
      title: "In-Person Reading in",
      subtitle: "Tamil Nadu",
      icon: MapPin,
    },
  ];

  const bottomRibbon = [
    {
      title: "Online Consultation",
      subtitle: "Available Worldwide in Multiple Languages",
      icon: Video,
    },
    {
      title: "Call, Video Call",
      subtitle: "& In-Person Reading at Vaitheeswaran Koil",
      icon: Phone,
    },
    {
      title: "Simple Remedies",
      subtitle: "For a Better Life & Karmic Peace",
      icon: ShieldCheck,
    },
    {
      title: "Serving Devotees",
      subtitle: "Generations of Sacred Heritage",
      icon: CheckCircle2,
    },
  ];

  // GEO & AEO Structured Data Schema
  const geoAeoSchema = {
    "@context": "https://schema.org",
    "@type": ["AstrologyBusiness", "ProfessionalService", "LocalBusiness"],
    name: "Sri Agasthiya Nadi Astrology Center Vaitheeswaran Koil",
    alternateName: "Agasthiyar Nadi Online",
    description:
      "Authentic hereditary Nadi Astrology and Tamil palm leaf reading (Olaichuvadi) center located at Vaitheeswaran Koil, Tamil Nadu, guided by Chief Hereditary Astrologer Guruji Silambarasan. Offering in-person consultations and worldwide online video readings based on traditional thumbprint identification.",
    founder: {
      "@type": "Person",
      name: "Guruji Silambarasan",
      jobTitle: "Chief Hereditary Nadi Astrologer",
      image: `${siteConfig.url}/images/guruji-hero-panoramic-4k.jpg`,
    },
    url: siteConfig.url,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    image: `${siteConfig.url}/images/guruji-hero-panoramic-4k.jpg`,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.addressLine1,
      addressLocality: "Vaitheeswaran Koil, Sirkazhi Taluk",
      addressRegion: "Tamil Nadu",
      postalCode: "609117",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "11.2037",
      longitude: "79.7107",
    },
    areaServed: [
      { "@type": "Place", name: "Vaitheeswaran Koil" },
      { "@type": "AdministrativeArea", name: "Tamil Nadu" },
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "Singapore" },
      { "@type": "Country", name: "Malaysia" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Nadi Astrology Chapters & Lineages",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Traditional Palm Leaf Search & Verification",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "General Chapter (Podhu Kandam) Reading",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Worldwide Online Video Consultation with Bilingual Translation",
          },
        },
      ],
    },
  };

  return (
    <section
      aria-label="Vaitheeswaran Koil Nadi Astrology Center"
      className="relative w-full bg-white text-[#241D29] overflow-hidden border-b border-gray-200"
    >
      {/* Inject Rich GEO & AEO JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(geoAeoSchema) }}
      />

      {/* 
        ========================================================================
        RESPONSIVE SPLIT-HERO ARCHITECTURE (100% Text Clarity & Flawless UX)
        - Desktop: 2-column split (Left 50% solid white, Right 50% wide 4K photo)
        - Tablet & Mobile: Clean stacked layout with 100% readable text & zero overlap
        ========================================================================
      */}
      <div className="relative w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[580px] lg:min-h-[640px] xl:min-h-[700px] items-stretch">
          {/* 
            LEFT COLUMN (Col-span 7 on lg, Col-span 6 on xl)
            100% Solid White Background - Zero collision with background photo!
          */}
          <div className="lg:col-span-7 xl:col-span-6 z-20 flex flex-col justify-center px-4 sm:px-6 md:px-10 lg:pl-12 lg:pr-6 xl:pl-16 xl:pr-8 py-10 lg:py-16 bg-white">
            <div className="max-w-xl xl:max-w-2xl space-y-5 sm:space-y-6">
              {/* Top Golden Eyebrow Badge (Exact Competitor Style) */}
              <div>
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#9E6B15] border border-[#D9AD67]/70 bg-[#FAF6EE] shadow-sm">
                  <span className="text-[#9E6B15] text-xs">✦</span>
                  <span>TRADITIONAL AGASTHIYA NADI ASTROLOGY</span>
                </span>
              </div>

              {/* Tamil Sacred Line (High Contrast, Crisp & Authoritative) */}
              <p className="font-serif text-xs sm:text-sm text-[#9E6B15] font-semibold tracking-wide">
                வைத்தீஸ்வரன்கோயில் தலைமை பாரம்பரிய ஜோதிடர் குருஜி சிலம்பரசன் • அகில உலக இணையவழி ஆலோசனை
              </p>

              {/* Main Headline (H1) - Deep Temple Forest Green Title Case */}
              <h1 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-[2.6rem] xl:text-[3.1rem] font-bold text-[#143D2B] leading-[1.18] tracking-tight">
                Vaitheeswaran koil Nadi Astrology -{" "}
                <span className="text-[#143D2B] block sm:inline">
                  Sri Agasthiya Nadi Astrology Center
                </span>
              </h1>

              {/* Subtitle Paragraph (Slate 700 with optimal readability) */}
              <p className="text-xs sm:text-sm text-[#334155] leading-relaxed font-normal">
                Discover traditional Nadi Astrology and palm leaf reading in{" "}
                <strong className="text-[#0F172A]">Vaitheeswaran Koil, Tamil Nadu, India</strong>, with our{" "}
                <strong className="text-[#0F172A]">revered hereditary Nadi astrologer Guruji Silambarasan</strong>. Our consultations follow
                a traditional thumb impression-based palm leaf identification process. We offer personal
                readings at our Vaitheeswaran Koil center and online Nadi Astrology consultations for seekers
                across India and worldwide. Readings are explained in simple, understandable language.
              </p>

              {/* 4 Trust Feature Icons with Text Below (Exact Competitor Layout) */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-1">
                {trustFeatures.map((feat, idx) => {
                  const IconComponent = feat.icon;
                  return (
                    <div
                      key={idx}
                      className="flex flex-col items-center text-center p-2 rounded-xl bg-[#FAF9F5] border border-[#EBE5D8] hover:border-[#D9AD67] transition-all"
                    >
                      <div className="w-10 h-10 rounded-full bg-white text-[#9E6B15] border border-[#D9AD67]/50 flex items-center justify-center mb-1.5 shadow-sm">
                        <IconComponent className="w-5 h-5 text-[#9E6B15]" />
                      </div>
                      <p className="text-[11px] sm:text-xs font-bold text-[#143D2B] leading-tight">
                        {feat.title}
                      </p>
                      <p className="text-[10px] text-[#475569] leading-tight mt-0.5">
                        {feat.subtitle}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons: Direct Call, WhatsApp Guruji, Book Appointment */}
              <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
                {/* Call Button (Solid Dark Green Pill) */}
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full text-xs sm:text-sm font-bold text-white bg-[#143D2B] hover:bg-[#0E2C1F] transition-all shadow-md hover:shadow-lg"
                  title="Call our consultation desk"
                >
                  <Phone className="w-4 h-4 text-white" />
                  <span>{siteConfig.contact.phone}</span>
                </a>

                {/* WhatsApp Button (White Pill with Green Border & WhatsApp Icon) */}
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                    "Namaste Guruji. I would like to book a Nadi Astrology consultation and check my palm leaf."
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 sm:px-7 py-3 rounded-full text-xs sm:text-sm font-bold text-[#143D2B] bg-white hover:bg-gray-50 border-2 border-[#143D2B] transition-all shadow-sm hover:shadow-md"
                  title="Chat directly on WhatsApp"
                >
                  <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                  <span>WHATSAPP US</span>
                </a>

                {/* Book Online Option */}
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#9E6B15] hover:text-[#143D2B] hover:bg-[#FAF6EE] transition-all"
                >
                  <Calendar className="w-4 h-4 text-[#9E6B15]" />
                  <span>Book Appointment</span>
                </Link>
              </div>
            </div>
          </div>

          {/* 
            RIGHT COLUMN (Col-span 5 on lg, Col-span 6 on xl)
            Expansive 4K Panoramic Image with Seamless Blend & Floating Credential Badge
          */}
          <div className="lg:col-span-5 xl:col-span-6 relative w-full h-[360px] sm:h-[460px] lg:h-auto min-h-[380px] lg:min-h-full overflow-hidden bg-[#FAF6EE]">
            <Image
              src="/images/guruji-hero-panoramic-4k.jpg"
              alt="Chief Hereditary Nadi Astrologer Guruji reading palm leaf at consultation desk in Vaitheeswaran Koil"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[72%_center] lg:object-[68%_center]"
            />

            {/* Seamless Soft Edge Fade on Desktop Left Side */}
            <div className="hidden lg:block absolute inset-y-0 left-0 w-24 xl:w-32 bg-gradient-to-r from-white via-white/60 to-transparent pointer-events-none z-10" />

            {/* Subtle Gradient at Bottom for Mobile Stack */}
            <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

            {/* Floating Guruji Credential Badge (Competitor-matched positioning) */}
            <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 flex flex-wrap items-center justify-end gap-2 sm:gap-3">
              {/* Guruji Credential Pill */}
              <div className="px-3.5 py-2 sm:px-4 sm:py-2.5 rounded-full bg-[#143D2B]/95 backdrop-blur-md text-white border border-[#D9AD67]/50 shadow-xl flex items-center gap-2.5">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#B38840] text-[#143D2B] flex items-center justify-center font-bold text-xs sm:text-sm shadow">
                  ॐ
                </div>
                <div className="text-left pr-1">
                  <p className="font-serif text-xs sm:text-sm font-bold text-white leading-tight">
                    Guruji Silambarasan
                  </p>
                  <p className="text-[9px] sm:text-[10px] text-[#EED49F]">
                    Hereditary Nadi Astrologer
                  </p>
                </div>
              </div>

              {/* Direct Call Button in Gold Pill */}
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-[#143D2B] bg-[#B38840] hover:bg-[#D9AD67] transition-all shadow-lg"
                title="Call Guruji Silambarasan directly"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>{siteConfig.contact.phone}</span>
              </a>

              {/* Direct WhatsApp Button in Green Pill */}
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                  "Namaste Guruji Silambarasan. I would like to consult with you regarding my Nadi palm-leaf reading."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold text-white bg-[#25D366] hover:bg-[#20ba59] transition-all shadow-lg"
                title="WhatsApp Guruji Silambarasan directly"
              >
                <WhatsAppIcon className="w-3.5 h-3.5 text-white" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 
        ========================================================================
        BOTTOM FLOATING TRUST RIBBON (100% Responsive 4-Column Bar)
        ========================================================================
      */}
      <div className="relative z-20 -mt-2 lg:-mt-5 mb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="rounded-2xl bg-white border border-gray-200 shadow-xl p-4 sm:p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 divide-y sm:divide-y-0 sm:divide-x divide-gray-100">
            {bottomRibbon.map((item, idx) => {
              const IconComp = item.icon;
              return (
                <div
                  key={idx}
                  className={`flex items-center gap-3.5 ${
                    idx !== 0 ? "pt-3 sm:pt-0 sm:pl-5" : ""
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-[#FAF6EE] text-[#9E6B15] border border-[#D9AD67]/40 flex items-center justify-center flex-shrink-0 shadow-sm">
                    <IconComp className="w-5 h-5 text-[#9E6B15]" />
                  </div>
                  <div className="min-w-0">
                    <h2 className="text-xs sm:text-sm font-serif font-bold text-[#143D2B] leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-[11px] text-[#475569] truncate mt-0.5">
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
