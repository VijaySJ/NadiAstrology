import React from "react";
import type { Metadata } from "next";
import { Shield, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Astrology & Service Disclaimer — Cultural & Spiritual Notice",
  description:
    "Read the official spiritual and cultural guidance disclaimer for Agasthiyar Nadi Online consultations.",
  alternates: {
    canonical: `${siteConfig.url}/disclaimer`,
  },
};

export default function DisclaimerPage() {
  const breadcrumbs = [{ label: "Disclaimer", href: "/disclaimer" }];

  return (
    <div className="w-full">
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-[#241D29] text-white py-14 lg:py-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-3">
            <Info className="w-3.5 h-3.5" />
            <span>Ethical Clarity</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Astrology & Guidance Disclaimer
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#ECE3D4]/80">
            Important cultural, philosophical, and legal notice for all seekers
          </p>
        </div>
      </section>

      <div className="py-16 lg:py-20 bg-[#F7F0E5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-2xl p-6 sm:p-10 border border-[#D9AD67]/30 shadow-sm space-y-8 text-xs sm:text-sm text-[#302B2B] leading-relaxed">
          <div className="bg-[#274A3B]/10 p-5 rounded-xl border border-[#274A3B]/30 flex items-start gap-3">
            <Shield className="w-5 h-5 text-[#274A3B] flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-serif font-bold text-sm text-[#1B342A]">
                Belief-Based Cultural Tradition Notice
              </p>
              <p className="text-xs text-[#302B2B]/85 mt-1 leading-relaxed">
                Nadi Astrology is an ancient Indian cultural and spiritual tradition rooted in
                the religious, philosophical, and literary heritage of Tamil Nadu. It is
                offered purely for contemplative, philosophical, and personal spiritual
                reflection.
              </p>
            </div>
          </div>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              1. Not an Exact or Empirical Predictive Science
            </h2>
            <p>
              Nadi Astrology does not operate as an empirical, scientifically proven, or
              deterministic predictive science. Verse interpretations reflect the historical
              and poetic worldview of ancient Tamil sages (Siddhas). Human life is dynamic,
              and outcomes cannot be guaranteed with 100% certainty.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              2. Not Professional Legal, Medical, or Financial Advice
            </h2>
            <p>
              Consultations provided by <strong>{siteConfig.name}</strong> do not constitute,
              nor should they ever be relied upon as, a substitute for professional counsel:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#302B2B]/90">
              <li>
                <strong>Medical & Health:</strong> For any physical ailments or psychological
                distress, you must consult qualified healthcare practitioners.
              </li>
              <li>
                <strong>Legal Matters:</strong> For litigation, disputes, or legal contracts,
                consult a licensed legal attorney.
              </li>
              <li>
                <strong>Financial & Investment:</strong> For commercial investments or asset
                decisions, seek advice from certified financial planners.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              3. Primacy of Free Will & Self-Responsibility
            </h2>
            <p>
              Classical Hindu and Tamil Siddha philosophy firmly emphasizes the principle of{" "}
              <em>Purushartha</em> (conscious human effort and free will). Readings are
              intended to illuminate karmic patterns and provoke thoughtful introspection, not
              to dictate decisions. Every seeker assumes full personal responsibility for
              their own choices, relationships, and actions.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              4. Nature of Traditional Remedies (Pariharams)
            </h2>
            <p>
              Prescribed traditional remedies—such as feeding the underprivileged (Annadhanam),
              visiting historic temples in Tamil Nadu, or reciting sacred verses—are voluntary
              acts of spiritual alignment and self-cleansing. We make no supernatural
              promises of miraculous cures or instant fortune through these actions.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
