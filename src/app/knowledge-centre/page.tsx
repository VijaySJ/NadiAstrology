import React from "react";
import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { ArticleCard } from "@/components/ArticleCard";
import { articlesData } from "@/content/articles";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Knowledge Centre — Educational Articles on Tamil Nadi Astrology",
  description:
    "Explore educational guides on Nadi Astrology: manuscript history, palm leaf preservation, the 16 Kandams, thumbprint matching, and traditional karmic philosophy.",
  alternates: {
    canonical: `${siteConfig.url}/knowledge-centre`,
  },
};

export default function KnowledgeCentrePage() {
  const breadcrumbs = [
    { label: "Knowledge Centre", href: "/knowledge-centre" },
  ];

  return (
    <div className="w-full">
      <Breadcrumbs items={breadcrumbs} />

      {/* Header Banner */}
      <section className="bg-[#241D29] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Scholarship & Tradition</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Knowledge Centre
          </h1>

          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#ECE3D4] max-w-2xl mx-auto leading-relaxed">
            Thoughtful, fact-grounded educational resources demystifying ancient Tamil
            palm-leaf manuscripts, archival science, and consultation guidelines.
          </p>
        </div>
      </section>

      {/* Articles Listing */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Published Studies"
            title="Educational Articles & Guides"
            tamilSubtitle="ஆராய்ச்சி மற்றும் விளக்கக் கட்டுரைகள்"
            description="Explore our in-depth guides covering manuscript history, the 16 Kandams, thumbprint classification, and ethical philosophy."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articlesData.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Research Ethics Banner */}
      <section className="py-12 bg-[#FAF6EE] border-t border-[#D9AD67]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs sm:text-sm text-[#302B2B]/75 leading-relaxed">
          <p className="font-semibold text-[#241D29] mb-1">
            Editorial & Research Standard:
          </p>
          <p>
            Our articles are authored by traditional scholars dedicated to preserving Tamil
            manuscript heritage. We present cultural and spiritual traditions with accuracy
            while distinguishing traditional beliefs from modern empirical science.
          </p>
        </div>
      </section>
    </div>
  );
}
