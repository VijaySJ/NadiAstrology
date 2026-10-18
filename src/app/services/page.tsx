import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Calendar } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ServiceCard } from "@/components/ServiceCard";
import { servicesData } from "@/content/services";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Our Services — Personalized Nadi Astrology Consultations",
  description:
    "Explore the complete range of traditional Tamil palm-leaf consultations: Personalized Nadi Readings, Life Guidance, Karma Insights, Traditional Remedies, Spiritual Direction, and Online Sessions.",
  alternates: {
    canonical: `${siteConfig.url}/services`,
  },
};

export default function ServicesPage() {
  const breadcrumbs = [{ label: "Our Services", href: "/services" }];

  return (
    <div className="w-full">
      <Breadcrumbs items={breadcrumbs} />

      {/* Header Banner */}
      <section className="bg-[#241D29] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Consultation Offerings</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Sacred Palm-Leaf Consultations
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#ECE3D4] max-w-3xl mx-auto leading-relaxed">
            Delve into the thematic chapters (Kandams) of Sage Agasthiyar, offering
            philosophical clarity for life decisions, karmic reflection, and spiritual harmony.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Thematic Kandams"
            title="Choose Your Reading Category"
            tamilSubtitle="காண்டங்களின் பட்டியல் மற்றும் விபரம்"
            description="All first-time seekers begin with the foundational General Chapter (Podhu Kandam). Subsequent thematic chapters can be explored based on your personal journey."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Booking CTA Banner */}
      <section className="py-16 bg-[#274A3B] text-white border-t border-[#D9AD67]/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold">
            Unsure Which Chapter to Begin With?
          </h2>
          <p className="text-xs sm:text-sm text-[#ECE3D4]/90 max-w-xl mx-auto leading-relaxed">
            Our coordinators will guide you through the initial General Chapter (Podhu
            Kandam) leaf search to establish your identity before deciding on specialized
            chapters.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule Initial Reading</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white border border-white/30 hover:bg-white/10 transition-colors"
            >
              <span>Ask Our Coordinators</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
