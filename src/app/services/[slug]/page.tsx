import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  Sparkles,
  CheckCircle2,
  ShieldCheck,
  Video,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingForm } from "@/components/BookingForm";
import { ServiceJsonLd } from "@/components/JsonLd";
import { servicesData } from "@/content/services";
import { siteConfig } from "@/lib/config";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  return {
    title: `${service.title} — ${service.kandamNumber || "Agasthiyar Nadi"}`,
    description: service.shortDescription,
    alternates: {
      canonical: `${siteConfig.url}/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Agasthiyar Nadi Online`,
      description: service.shortDescription,
      url: `${siteConfig.url}/services/${service.slug}`,
      images: [
        {
          url: `${siteConfig.url}/images/hero-temple.jpg`,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },
  };
}

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const service = servicesData.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  const breadcrumbs = [
    { label: "Our Services", href: "/services" },
    { label: service.title },
  ];

  return (
    <div className="w-full">
      <ServiceJsonLd service={service} />
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero Header */}
      <section className="bg-[#241D29] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{service.kandamNumber || "Sacred Reading"}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            {service.title}
          </h1>

          {service.tamilTitle && (
            <p className="text-sm sm:text-base font-serif text-[#D9AD67] mt-2">
              {service.tamilTitle}
            </p>
          )}

          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#ECE3D4] max-w-3xl mx-auto leading-relaxed">
            {service.shortDescription}
          </p>
        </div>
      </section>

      {/* Detailed Description & Highlights */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#B38840] font-semibold">
                  About This Consultation
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#241D29] mt-1">
                  Traditional Context & Philosophical Scope
                </h2>
                <p className="mt-4 text-sm sm:text-base text-[#302B2B]/85 leading-relaxed">
                  {service.fullDescription}
                </p>
              </div>

              {/* Traditional Significance Box */}
              <div className="bg-[#FAF6EE] rounded-2xl p-6 border border-[#D9AD67]/30">
                <h3 className="font-serif text-base font-bold text-[#241D29] flex items-center gap-2 mb-2">
                  <ShieldCheck className="w-5 h-5 text-[#B38840]" />
                  <span>Traditional Significance in Tamil Heritage</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#302B2B]/80 leading-relaxed">
                  {service.traditionalSignificance}
                </p>
              </div>

              {/* Key Highlights */}
              <div>
                <h3 className="font-serif text-xl font-bold text-[#241D29] mb-4">
                  What This Consultation Includes
                </h3>
                <ul className="space-y-3">
                  {service.keyHighlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-[#D9AD67]/20 shadow-sm"
                    >
                      <CheckCircle2 className="w-5 h-5 text-[#274A3B] flex-shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#302B2B]/90 font-medium">
                        {highlight}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Chapters / Kandams Covered */}
              <div>
                <h3 className="font-serif text-xl font-bold text-[#241D29] mb-4">
                  Chapters & Domains Covered
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {service.chaptersCovered.map((chapter, idx) => (
                    <div
                      key={idx}
                      className="bg-[#ECE3D4]/50 p-3 rounded-lg border border-[#D9AD67]/30 text-xs sm:text-sm font-semibold text-[#241D29]"
                    >
                      • {chapter}
                    </div>
                  ))}
                </div>
              </div>

              {/* Consultation Format Options */}
              <div>
                <h3 className="font-serif text-xl font-bold text-[#241D29] mb-4">
                  Available Formats
                </h3>
                <div className="space-y-2">
                  {service.consultationFormat.map((fmt, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2.5 text-xs sm:text-sm text-[#302B2B] bg-white p-3 rounded-lg border border-[#D9AD67]/20"
                    >
                      <Video className="w-4 h-4 text-[#D9AD67] flex-shrink-0" />
                      <span>{fmt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dedicated FAQs for this service */}
              {service.faqs && service.faqs.length > 0 && (
                <div className="pt-4 border-t border-[#D9AD67]/20">
                  <h3 className="font-serif text-xl font-bold text-[#241D29] mb-4">
                    Service-Specific Questions
                  </h3>
                  <div className="space-y-3">
                    {service.faqs.map((faq, idx) => (
                      <div
                        key={idx}
                        className="bg-white p-4 rounded-xl border border-[#D9AD67]/20 space-y-1.5"
                      >
                        <h4 className="font-serif text-sm font-bold text-[#241D29]">
                          {faq.question}
                        </h4>
                        <p className="text-xs text-[#302B2B]/80 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Booking Sticky Column */}
            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <BookingForm initialServiceSlug={service.slug} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
