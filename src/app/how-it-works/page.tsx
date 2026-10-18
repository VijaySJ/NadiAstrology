import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  CheckCircle2,
  Calendar,
  AlertTriangle,
  Clock,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { consultationSteps } from "@/content/steps";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "How It Works — Step-by-Step Palm-Leaf Consultation Process",
  description:
    "Learn the exact 5-step process of consulting Agasthiyar Nadi Online: from thumbprint capture to archival leaf search and the live verification reading.",
  alternates: {
    canonical: `${siteConfig.url}/how-it-works`,
  },
};

export default function HowItWorksPage() {
  const breadcrumbs = [{ label: "How It Works", href: "/how-it-works" }];

  const dosAndDonts = {
    dos: [
      "Use a standard ink pad (blue or black) to take a firm, non-smudged thumbprint.",
      "Gentlemen provide Right Thumb; Ladies provide Left Thumb.",
      "Answer strictly with 'Yes', 'No', or 'Not Sure' during leaf verification.",
      "Take time to reflect and ask questions during the final reading.",
    ],
    donts: [
      "Do NOT disclose your parents' names or personal life story before the reading.",
      "Do NOT guess or fabricate answers if you are uncertain of a fact.",
      "Do NOT accept readings if key parental names do not match completely.",
      "Do NOT worry if a leaf is not traced; honesty is the foundation of our service.",
    ],
  };

  return (
    <div className="w-full">
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero Header */}
      <section className="bg-[#241D29] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-4">
            <Clock className="w-3.5 h-3.5" />
            <span>Consultation Protocol</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            The Consultation Journey Explained
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#ECE3D4] max-w-3xl mx-auto leading-relaxed">
            From the initial thumb impression to the live recitation of ancient verses,
            here is how we ensure an authentic, transparent, and respectful consultation.
          </p>
        </div>
      </section>

      {/* Step by Step Comprehensive Section */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {consultationSteps.map((step, idx) => (
            <div
              key={step.stepNumber}
              className="bg-white rounded-2xl p-6 sm:p-8 lg:p-10 border border-[#D9AD67]/30 shadow-md hover:border-[#D9AD67] transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-2 text-center lg:text-left">
                <span className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#241D29] text-[#D9AD67] font-serif text-2xl font-bold border-2 border-[#D9AD67] shadow-lg">
                  0{step.stepNumber}
                </span>
                {step.duration && (
                  <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-[#B38840]">
                    {step.duration}
                  </p>
                )}
              </div>

              <div className="lg:col-span-7 space-y-3">
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#241D29]">
                  {step.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#302B2B]/85 leading-relaxed">
                  {step.description}
                </p>
                <div className="pt-2 flex items-center gap-2 text-xs text-[#274A3B] font-semibold">
                  <CheckCircle2 className="w-4 h-4 text-[#274A3B]" />
                  <span>Action: {step.actionRequired}</span>
                </div>
              </div>

              <div className="lg:col-span-3 bg-[#FAF6EE] p-4 rounded-xl border border-[#D9AD67]/20 text-center">
                <p className="text-xs font-semibold text-[#241D29] mb-1">
                  Step Highlights
                </p>
                <p className="text-[11px] text-[#302B2B]/70">
                  {idx === 0 && "Inquiry submission & language preference"}
                  {idx === 1 && "General Chapter or thematic selection"}
                  {idx === 2 && "Clear digital photo of ink impression"}
                  {idx === 3 && "Vaitheeswaran Koil archival search"}
                  {idx === 4 && "Live yes/no video or in-person reading"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Crucial Instructions: Dos & Don'ts */}
      <section className="py-16 lg:py-24 bg-[#FAF6EE] border-y border-[#D9AD67]/20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Integrity Guidelines"
            title="Important Guidelines for Seekers"
            tamilSubtitle="ஆலோசனை நெறிமுறைகள்"
            description="To preserve the total authenticity of the verification process, please follow these guidelines."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {/* DOs */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-green-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-green-700 font-serif font-bold text-lg">
                <CheckCircle2 className="w-5 h-5 text-green-700" />
                <span>What You SHOULD Do</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-[#302B2B]/85">
                {dosAndDonts.dos.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-green-600 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* DONTs */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-red-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-red-700 font-serif font-bold text-lg">
                <AlertTriangle className="w-5 h-5 text-red-700" />
                <span>What You Should AVOID</span>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-[#302B2B]/85">
                {dosAndDonts.donts.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-red-500 font-bold">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Begin Step 1: Submit Inquiry</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
