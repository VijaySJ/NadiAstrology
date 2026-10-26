"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Sparkles,
  Shield,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { siteConfig } from "@/lib/config";
import { servicesData } from "@/content/services";

export function Footer() {
  const currentYear = 2025;

  return (
    <footer className="w-full bg-[#1A151E] text-[#ECE3D4] border-t-2 border-[#D9AD67]/30">
      {/* Top Banner Accent */}
      <div className="bg-[#241D29] py-8 border-b border-[#D9AD67]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#D9AD67] p-1 flex-shrink-0 bg-[#1A151E] hidden sm:block overflow-hidden shadow-lg shadow-[#D9AD67]/20">
              <Image
                src="/images/agasthiyar-munivar.png"
                alt="Sage Agasthiyar Munivar Emblem"
                width={80}
                height={80}
                className="rounded-full object-cover object-center w-full h-full"
              />
            </div>
            <div>
              <h3 className="font-serif text-lg md:text-xl font-bold text-white flex items-center justify-center md:justify-start gap-2">
                <span>{siteConfig.name}</span>
                <Sparkles className="w-4 h-4 text-[#D9AD67]" />
              </h3>
              <p className="text-xs md:text-sm text-[#D9AD67] font-medium mt-0.5">
                {siteConfig.tagline} • Authentic Palm-Leaf Tradition
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
            >
              <span>Schedule Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium text-white/90 hover:text-white border border-white/20 hover:border-[#D9AD67] hover:bg-white/5 transition-all"
            >
              <span>How Process Works</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Information */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Heritage Summary */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#D9AD67] shadow-md shadow-[#D9AD67]/20 flex-shrink-0 bg-[#1A151E]">
                <Image
                  src="/images/agasthiyar-munivar.png"
                  alt="Sage Agasthiyar Munivar Logo"
                  width={56}
                  height={56}
                  className="object-cover object-center w-full h-full"
                />
              </div>
              <span className="font-serif text-lg font-bold text-white">
                Agasthiyar Nadi
              </span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-white/75">
              Preserving and deciphering sacred Tamil palm-leaf manuscripts (Olaichuvadi)
              inspired by the ancient lineage of Sage Agasthiyar. Dedicated to ethical,
              respectful, and confidential spiritual consultations worldwide.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium bg-[#274A3B] text-[#EED49F] border border-[#274A3B]">
                <Shield className="w-3 h-3" />
                <span>Confidential & Authentic Protocol</span>
              </span>
            </div>

            {/* Official Social Media Channels */}
            <div className="pt-2">
              <p className="text-[11px] font-semibold tracking-wider uppercase text-[#D9AD67] mb-2.5">
                Official Channels
              </p>
              <div className="flex items-center gap-2">
                <a
                  href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Namaste.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#25D366] text-white/80 hover:text-white border border-white/10 flex items-center justify-center transition-all shadow-sm"
                  title="WhatsApp Coordination Desk"
                  aria-label="WhatsApp"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                </a>
                <a
                  href={siteConfig.social.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#FF0000] text-white/80 hover:text-white border border-white/10 flex items-center justify-center transition-all shadow-sm"
                  title="Official YouTube Channel"
                  aria-label="YouTube"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#DD2A7B] text-white/80 hover:text-white border border-white/10 flex items-center justify-center transition-all shadow-sm"
                  title="Instagram @agasthiyarnadionline"
                  aria-label="Instagram"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a
                  href={siteConfig.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#1877F2] text-white/80 hover:text-white border border-white/10 flex items-center justify-center transition-all shadow-sm"
                  title="Facebook Page @agsthiyar.nadi"
                  aria-label="Facebook"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a
                  href={`mailto:${siteConfig.social.gmail}`}
                  className="w-8 h-8 rounded-full bg-white/5 hover:bg-[#EA4335] text-white/80 hover:text-white border border-white/10 flex items-center justify-center transition-all shadow-sm"
                  title={`Email ${siteConfig.social.gmail}`}
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#D9AD67]">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link
                  href="/"
                  className="text-white/80 hover:text-[#D9AD67] transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-white/80 hover:text-[#D9AD67] transition-colors"
                >
                  About Agasthiyar Nadi
                </Link>
              </li>
              <li>
                <Link
                  href="/nadi-astrology"
                  className="text-white/80 hover:text-[#D9AD67] transition-colors"
                >
                  Tradition & Manuscript History
                </Link>
              </li>
              <li>
                <Link
                  href="/chapters"
                  className="text-white/80 hover:text-[#D9AD67] transition-colors"
                >
                  16 Chapters (Kandams)
                </Link>
              </li>
              <li>
                <Link
                  href="/vaitheeswaran-koil"
                  className="text-white/80 hover:text-[#D9AD67] transition-colors"
                >
                  Vaitheeswaran Koil Heritage
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-white/80 hover:text-[#D9AD67] transition-colors"
                >
                  Sacred Heritage Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-white/80 hover:text-[#D9AD67] transition-colors"
                >
                  5-Step Consultation Process
                </Link>
              </li>
              <li>
                <Link
                  href="/knowledge-centre"
                  className="text-white/80 hover:text-[#D9AD67] transition-colors"
                >
                  Knowledge Centre & Articles
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-white/80 hover:text-[#D9AD67] transition-colors"
                >
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/80 hover:text-[#D9AD67] transition-colors"
                >
                  Contact & Location
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Dedicated Services */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#D9AD67]">
              Consultation Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {servicesData.slice(0, 8).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-white/80 hover:text-[#D9AD67] transition-colors flex items-center justify-between group"
                  >
                    <span className="truncate">{service.title}</span>
                    <span className="text-[10px] text-[#D9AD67] opacity-0 group-hover:opacity-100 transition-opacity">
                      →
                    </span>
                  </Link>
                </li>
              ))}
              <li className="pt-1.5">
                <Link
                  href="/services"
                  className="text-[#D9AD67] hover:text-[#EED49F] font-semibold text-xs flex items-center gap-1"
                >
                  <span>Explore All Services & Nadi Lineages</span>
                  <span>→</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Heritage Centre */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm font-semibold tracking-wider uppercase text-[#D9AD67]">
              Consultation Desk
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-white/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D9AD67] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white">{siteConfig.contact.location}</p>
                  <p className="text-white/60 text-xs mt-0.5">
                    {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D9AD67] flex-shrink-0" />
                <span>{siteConfig.contact.businessHours}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D9AD67] flex-shrink-0" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#D9AD67] transition-colors"
                >
                  {siteConfig.contact.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D9AD67] flex-shrink-0" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-[#D9AD67] transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            <div className="pt-2">
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=Namaste.%20I%20would%20like%20to%20inquire%20about%20an%20Agasthiyar%20Nadi%20consultation.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-[#274A3B] hover:bg-[#366350] text-white border border-[#D9AD67]/40 transition-colors"
              >
                <span>WhatsApp Coordination Desk</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#D9AD67]" />
              </a>
            </div>
          </div>
        </div>

        {/* Ethical Disclaimer Notice */}
        <div className="mt-12 pt-8 border-t border-white/10 text-xs text-white/60 leading-relaxed bg-[#241D29]/40 p-4 rounded-xl border border-white/5">
          <p className="font-semibold text-[#D9AD67] mb-1">
            Traditional Astrological & Cultural Guidance Notice:
          </p>
          <p>
            Nadi Astrology is an ancient Tamil palm-leaf manuscript tradition rooted in
            spiritual faith, philosophical reflection, and historical cultural practices. It
            is not an exact or scientifically proven predictive science. Readings are
            provided solely for contemplative, educational, and personal spiritual
            enlightenment. We do not claim 100% supernatural certainty or guarantee specific
            events. Seekers are encouraged to exercise personal discernment and free will
            in all life decisions.
          </p>
        </div>

        {/* Legal Links & Copyright */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <div className="text-center md:text-left">
            <p>
              © {currentYear} {siteConfig.name}. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              href="/privacy-policy"
              className="hover:text-[#D9AD67] transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-white/20">•</span>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[#D9AD67] transition-colors"
            >
              Terms & Conditions
            </Link>
            <span className="text-white/20">•</span>
            <Link
              href="/cancellation-refund-policy"
              className="hover:text-[#D9AD67] transition-colors"
            >
              Cancellation & Refund Policy
            </Link>
            <span className="text-white/20">•</span>
            <Link
              href="/disclaimer"
              className="hover:text-[#D9AD67] transition-colors"
            >
              Disclaimer
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
