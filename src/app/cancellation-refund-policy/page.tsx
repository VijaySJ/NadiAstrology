import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Cancellation and Refund Policy — Transparent Terms",
  description:
    "Learn about our fair rescheduling, cancellation, and refund policies for Agasthiyar Nadi Online consultations.",
  alternates: {
    canonical: `${siteConfig.url}/cancellation-refund-policy`,
  },
};

export default function CancellationRefundPolicyPage() {
  const breadcrumbs = [
    { label: "Cancellation & Refund Policy", href: "/cancellation-refund-policy" },
  ];

  return (
    <div className="w-full">
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-[#241D29] text-white py-14 lg:py-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-3">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Customer Fair Terms</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Cancellation & Refund Policy
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#ECE3D4]/80">
            Fair, transparent guidelines regarding appointments and leaf search policies
          </p>
        </div>
      </section>

      <div className="py-16 lg:py-20 bg-[#F7F0E5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-2xl p-6 sm:p-10 border border-[#D9AD67]/30 shadow-sm space-y-8 text-xs sm:text-sm text-[#302B2B] leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              1. Our Fair Approach
            </h2>
            <p>
              At <strong>{siteConfig.name}</strong>, our primary concern is maintaining the
              integrity of the ancient manuscript tradition. We do not engage in predatory
              commercial practices. Our policies are designed to be equitable and clear.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              2. What If Your Palm Leaf Is Not Found?
            </h2>
            <p>
              In authentic Nadi Astrology, not every seeker&apos;s leaf is present in the bundles
              available at our centre. If our archival readers exhaust all indexed candidate
              bundles for your thumbprint without finding a verifiable match:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#302B2B]/90">
              <li>You are immediately and transparently notified.</li>
              <li>
                We do not substitute another reading or fabricate text under any
                circumstances.
              </li>
              <li>
                Any reading consultation fees are refunded in full or waived, subject only to
                nominal archival retrieval processing costs where explicitly agreed upon in
                advance.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              3. Rescheduling an Appointment
            </h2>
            <p>
              We understand that unforeseen personal conflicts or time-zone shifts happen. You
              may reschedule your appointment without any penalty by notifying our
              coordination team at least <strong>24 hours</strong> prior to your scheduled
              time. We will gladly arrange an alternative date and time convenient for you.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              4. Technical Interruptions during Online Sessions
            </h2>
            <p>
              In the event of an unexpected internet disconnection, power outage, or video
              conferencing disruption during your live online consultation:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#302B2B]/90">
              <li>The reader will pause the reading immediately.</li>
              <li>
                Our coordinator will re-establish the connection or reschedule the remaining
                reading at no additional charge.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              5. Completed Consultations
            </h2>
            <p>
              Once a reading has been fully verified, recited, translated, and the recording
              delivered, the service is deemed completed and fulfilled. Because the reading
              represents dedicated time, archival labor, and interpretation by experienced
              readers, completed consultations are non-refundable.
            </p>
          </section>

          <div className="pt-6 border-t border-[#D9AD67]/20 flex items-center justify-between text-xs text-[#302B2B]/70">
            <span>Need assistance with an appointment? Reach out anytime.</span>
            <Link href="/contact" className="font-semibold text-[#B38840] hover:underline">
              Contact Desk →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
