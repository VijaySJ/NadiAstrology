import React from "react";
import type { Metadata } from "next";
import { Scale } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Terms and Conditions — Consultation Agreement & Policies",
  description:
    "Review the terms and conditions governing consultations, appointments, and services at Agasthiyar Nadi Online.",
  alternates: {
    canonical: `${siteConfig.url}/terms-and-conditions`,
  },
};

export default function TermsAndConditionsPage() {
  const breadcrumbs = [
    { label: "Terms and Conditions", href: "/terms-and-conditions" },
  ];

  return (
    <div className="w-full">
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-[#241D29] text-white py-14 lg:py-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-3">
            <Scale className="w-3.5 h-3.5" />
            <span>Service Agreement</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#ECE3D4]/80">
            Governing the use of services provided by Agasthiyar Nadi Online
          </p>
        </div>
      </section>

      <div className="py-16 lg:py-20 bg-[#F7F0E5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-2xl p-6 sm:p-10 border border-[#D9AD67]/30 shadow-sm space-y-8 text-xs sm:text-sm text-[#302B2B] leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing the website of <strong>{siteConfig.name}</strong>, submitting a
              consultation inquiry, or participating in a reading session, you agree to be
              bound by these Terms and Conditions and our accompanying policies. If you do not
              agree, you should refrain from using our services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              2. Nature of Traditional Consultation
            </h2>
            <p>
              Nadi Astrology is an ancient cultural, philosophical, and spiritual tradition
              originating in Tamil Nadu. Consultations consist of interpreting archaic poetic
              verses recorded on preserved palm leaves. You understand and acknowledge that:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#302B2B]/90">
              <li>
                The consultation is provided for spiritual contemplation, personal insight,
                and cultural appreciation.
              </li>
              <li>
                Astrological interpretations are rooted in faith and tradition; they do NOT
                constitute medical, legal, financial, or mental health advice.
              </li>
              <li>
                No outcome, life event, or future circumstance is guaranteed or fatalistically
                predetermined. Seekers maintain full autonomy and free will.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              3. Verification & Conduct Protocol
            </h2>
            <p>
              The leaf-matching process relies on strict honesty. During verification questions,
              seekers agree to answer strictly with &lsquo;Yes&rsquo;, &lsquo;No&rsquo;, or &lsquo;Not Sure&rsquo;. Mutual respect
              is expected between seekers, readers, and translators. We reserve the right to
              terminate sessions if abusive or dishonest behavior occurs.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              4. Intellectual Property & Personal Use
            </h2>
            <p>
              All website content, text, translations, branding, and images are protected by
              applicable intellectual property laws. Audio recordings and written summaries
              provided to you following your session are intended solely for your personal,
              private reflection and may not be commercially broadcast or resold without
              express consent.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              5. Limitation of Liability
            </h2>
            <p>
              Under no circumstances shall Agasthiyar Nadi Online or its readers be liable for
              any personal, professional, or financial decisions made by the seeker based upon
              the spiritual interpretations shared during a reading.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              6. Governing Law & Jurisdiction
            </h2>
            <p>
              These Terms and Conditions shall be governed by and construed in accordance with
              the laws of the Republic of India. Any disputes arising in connection with our
              services shall be subject to the exclusive jurisdiction of the competent courts
              in Mayiladuthurai / Chennai, Tamil Nadu.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
