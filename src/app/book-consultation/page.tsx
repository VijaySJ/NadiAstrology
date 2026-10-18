import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Calendar, ShieldCheck } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BookingForm } from "@/components/BookingForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Book a Consultation — Online Video & In-Person Nadi Readings",
  description:
    "Schedule your authentic Agasthiyar Nadi consultation. Select your chapter, indicate your time zone, and begin the traditional palm-leaf matching process.",
  alternates: {
    canonical: `${siteConfig.url}/book-consultation`,
  },
};

export default function BookConsultationPage() {
  const breadcrumbs = [
    { label: "Book Consultation", href: "/book-consultation" },
  ];

  return (
    <div className="w-full">
      <Breadcrumbs items={breadcrumbs} />

      {/* Header Banner */}
      <section className="bg-[#241D29] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-4">
            <Calendar className="w-3.5 h-3.5" />
            <span>Consultation Scheduling</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Schedule Your Nadi Consultation
          </h1>

          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#ECE3D4] max-w-2xl mx-auto leading-relaxed">
            Begin the journey by submitting your inquiry. Our archival coordination team
            will review your preferences and guide you on the next steps.
          </p>
        </div>
      </section>

      {/* Main Form Section */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="bg-white p-8 rounded-2xl text-center text-sm text-[#302B2B]">
                Loading booking portal...
              </div>
            }
          >
            <BookingForm />
          </Suspense>

          {/* Transparent Process Notice */}
          <div className="mt-12 bg-[#FAF6EE] rounded-2xl p-6 sm:p-8 border border-[#D9AD67]/30 text-xs sm:text-sm text-[#302B2B]/85 space-y-3">
            <div className="flex items-center gap-2 font-serif font-bold text-sm text-[#241D29]">
              <ShieldCheck className="w-4 h-4 text-[#274A3B]" />
              <span>Transparent Consultation Commitment</span>
            </div>
            <p className="leading-relaxed">
              We believe in honest spiritual service. We do not charge advance fees for
              hypothetical promises. Once our archival team confirms that prospective leaves
              exist for your thumbprint, our coordinators will explain the schedule,
              preparation, and reading terms clearly.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
