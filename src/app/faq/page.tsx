import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle } from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FaqPageJsonLd } from "@/components/JsonLd";
import { faqsData } from "@/content/faqs";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Frequently Asked Questions (FAQ) — Process, Leaf Matching & Online Readings",
  description:
    "Find answers to common questions about Nadi Astrology consultations, leaf search protocols, thumb impressions, online video sessions, privacy, and traditional remedies.",
  alternates: {
    canonical: `${siteConfig.url}/faq`,
  },
};

export default function FaqPage() {
  const breadcrumbs = [{ label: "FAQ", href: "/faq" }];

  return (
    <div className="w-full">
      <FaqPageJsonLd faqs={faqsData} />
      <Breadcrumbs items={breadcrumbs} />

      {/* Header Banner */}
      <section className="bg-[#241D29] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Clarity & Guidance</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Frequently Asked Questions
          </h1>

          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#ECE3D4] max-w-2xl mx-auto leading-relaxed">
            Clear, honest answers regarding the palm-leaf search process, identity
            verification, online appointments, and ethical commitments.
          </p>
        </div>
      </section>

      {/* Main Accordion Section */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FaqAccordion faqs={faqsData} showCategoryFilter={true} />
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-16 bg-[#FAF6EE] border-t border-[#D9AD67]/20 text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="font-serif text-2xl font-bold text-[#241D29]">
            Have a Question Not Answered Here?
          </h2>
          <p className="text-xs sm:text-sm text-[#302B2B]/80 max-w-lg mx-auto">
            Our consultation desk is available to assist you with personalized inquiries
            regarding appointments or travel to Vaitheeswaran Koil.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
            >
              <span>Contact Inquiries Desk</span>
            </Link>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#274A3B] hover:bg-[#1B342A] transition-all"
            >
              <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
