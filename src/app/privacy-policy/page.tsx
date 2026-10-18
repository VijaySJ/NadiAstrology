import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Lock } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Privacy Policy — Confidentiality & Data Protection",
  description:
    "Read how Agasthiyar Nadi Online protects your personal details, thumbprint images, and consultation recordings with strict confidentiality.",
  alternates: {
    canonical: `${siteConfig.url}/privacy-policy`,
  },
};

export default function PrivacyPolicyPage() {
  const breadcrumbs = [
    { label: "Privacy Policy", href: "/privacy-policy" },
  ];

  return (
    <div className="w-full">
      <Breadcrumbs items={breadcrumbs} />

      <section className="bg-[#241D29] text-white py-14 lg:py-16 relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-3">
            <Lock className="w-3.5 h-3.5" />
            <span>Data Protection Standards</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-[#ECE3D4]/80">
            Last Updated: January 2025 • Subject to Continuous Governance
          </p>
        </div>
      </section>

      <div className="py-16 lg:py-20 bg-[#F7F0E5]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-2xl p-6 sm:p-10 border border-[#D9AD67]/30 shadow-sm space-y-8 text-xs sm:text-sm text-[#302B2B] leading-relaxed">
          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              1. Our Privacy Commitment
            </h2>
            <p>
              At <strong>{siteConfig.name}</strong>, we recognize the deeply personal and
              sacred nature of an astrological consultation. We treat all personal information,
              thumbprint images, and consultation discussions with the highest standards of
              confidentiality, integrity, and security.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              2. Information We Collect
            </h2>
            <p>To facilitate consultation services, we may collect the following details:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#302B2B]/90">
              <li>
                <strong>Contact Information:</strong> Full name, email address, telephone
                number, preferred communication channel (WhatsApp/Phone), and city or time zone.
              </li>
              <li>
                <strong>Thumbprint Imagery:</strong> Photographs or scans of your thumb
                impression (right thumb for males, left thumb for females) solely for the
                purpose of classifying dermatoglyphic patterns and locating corresponding palm
                leaves.
              </li>
              <li>
                <strong>Consultation Notes:</strong> Audio recordings of the live reading
                generated exclusively for your personal records and provided directly to you.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              3. Purpose of Processing
            </h2>
            <p>We process your data strictly to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-[#302B2B]/90">
              <li>Search and retrieve matching palm-leaf manuscript bundles in our archives.</li>
              <li>Coordinate appointment dates and time zones for live reading sessions.</li>
              <li>Deliver your consultation summary and audio recording securely.</li>
              <li>Respond to direct inquiries submitted via our contact forms.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              4. Strict Non-Disclosure & Zero Data Selling
            </h2>
            <p>
              We <strong>NEVER</strong> sell, rent, lease, trade, or disclose your personal
              information or thumbprints to commercial brokers, marketing agencies, or any
              unrelated third parties. Your data is accessed only by authorized archival readers
              and translation coordinators directly assigned to your consultation.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              5. Data Retention & Your Rights
            </h2>
            <p>
              You retain full control over your personal records. At any time after your
              consultation is concluded, you may request the deletion of your submitted
              thumbprint images or contact records from our active correspondence channels by
              contacting us at{" "}
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="text-[#B38840] font-semibold underline"
              >
                {siteConfig.contact.email}
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-xl font-bold text-[#241D29]">
              6. Security Measures
            </h2>
            <p>
              All online submissions and messaging interactions are protected using industry-standard
              SSL/TLS encryption protocols during transit. While no digital system is
              guaranteed 100% impenetrable, we enforce rigorous access controls to prevent
              unauthorized access or misuse.
            </p>
          </section>

          <div className="pt-6 border-t border-[#D9AD67]/20 flex items-center justify-between text-xs text-[#302B2B]/70">
            <span>Questions regarding privacy? Contact our coordination desk.</span>
            <Link href="/contact" className="font-semibold text-[#B38840] hover:underline">
              Contact Us →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
