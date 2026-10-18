import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ScrollText,
  Calendar,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Nadi Astrology — History, Manuscript Tradition & Thumbprint Science",
  description:
    "Discover the ancient Tamil tradition of Nadi Astrology, the legacy of Sage Agasthiyar, the preparation of Olaichuvadi palm leaves, and how thumb impression classification works.",
  alternates: {
    canonical: `${siteConfig.url}/nadi-astrology`,
  },
};

export default function NadiAstrologyPage() {
  const breadcrumbs = [
    { label: "Tradition & History", href: "/nadi-astrology" },
  ];

  const manuscriptStages = [
    {
      stage: "01. Harvesting & Curing",
      desc: "Leaves from the Palmyra palm (Borassus flabellifer) were gathered, seasoned in shade, boiled in herbal decoctions to deter woodworms, and polished using smooth river quartz.",
    },
    {
      stage: "02. Inscription with Stylus",
      desc: "Scribes etched verses in archaic Sen-Thamizh and Grantha script using a sharp iron stylus (ezhuthani), taking care not to pierce the delicate fibers of the dried leaf.",
    },
    {
      stage: "03. Inking & Preservation",
      desc: "A natural mixture of herbal oil (thylam) and charred botanical soot was rubbed across the engravings, darkening the script while imparting natural insect resistance.",
    },
    {
      stage: "04. Archival Bundling (Kattu)",
      desc: "The leaves were bound between protective teakwood planks, threaded with sacred cord, and organized into bundles based on specific dermatoglyphic thumb patterns.",
    },
  ];

  const thumbprintTypes = [
    {
      name: "Chakram (Circle / Whirlpool)",
      significance: "Concentric circular ridges representing focus, resilience, and executive determination.",
    },
    {
      name: "Sankham (Conch)",
      significance: "Spiral patterns curving gracefully, traditionally associated with wisdom, creativity, and communication.",
    },
    {
      name: "Mandala (Complex Whorl)",
      significance: "Multi-layered geometric ridges reflecting deep philosophical inquiry and multi-faceted life endeavors.",
    },
    {
      name: "Rekha & Valli Variants",
      significance: "Distinctive loops and arches classified into sub-families that direct the reader to specific bundle indexes.",
    },
  ];

  return (
    <div className="w-full">
      <Breadcrumbs items={breadcrumbs} />

      {/* Header Banner */}
      <section className="bg-[#241D29] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-4">
            <ScrollText className="w-3.5 h-3.5" />
            <span>Manuscript Tradition</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            The Ancient Science of Nadi Astrology
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#ECE3D4] max-w-3xl mx-auto leading-relaxed">
            An exploration into the poetic verses of Sage Agasthiyar, the physical craft of
            Olaichuvadi manuscripts, and the classical dermatoglyphic methods of leaf matching.
          </p>
        </div>
      </section>

      {/* Origin & Lineage */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#B38840] font-semibold">
                Tamil Siddha Heritage
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#241D29]">
                Sage Agasthiyar & the 18 Siddhas
              </h2>
              <p className="text-sm sm:text-base text-[#302B2B]/85 leading-relaxed">
                In Tamil cultural history, Maharishi Agasthiyar is revered not only as a
                spiritual master but as the father of classical Tamil grammar, Siddha medicine,
                and sacred astronomy. Alongside the Saptarishis (the seven celestial sages),
                Agasthiyar is believed to have recorded profound verses detailing the karmic
                paths of souls seeking enlightenment.
              </p>
              <p className="text-sm sm:text-base text-[#302B2B]/85 leading-relaxed">
                These records are referred to as <em>Nadi</em>, a Tamil word meaning &ldquo;in
                search of&rdquo; or denoting the pulse and life essence. A seeker does not merely
                consult an astrologer; they arrive to search whether a leaf bearing their
                spiritual record has been safeguarded through the ages.
              </p>
              <div className="p-4 rounded-xl bg-[#ECE3D4] border-l-4 border-[#D9AD67] text-xs sm:text-sm text-[#241D29]">
                <p className="font-semibold mb-1">Traditional Distinction:</p>
                <p className="text-[#302B2B]/80">
                  We distinguish between ancient cultural belief and modern science. Nadi
                  astrology is an indigenous cultural tradition of spiritual contemplation,
                  not an empirical science with guaranteed outcomes.
                </p>
              </div>
            </div>

            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#D9AD67]/40 bg-[#241D29]">
              <Image
                src="/images/palm-leaf-manuscript.jpg"
                alt="Palm leaf manuscript with Tamil script"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* The Physical Craft of Olaichuvadi */}
      <section className="py-16 lg:py-24 bg-[#FAF6EE] border-y border-[#D9AD67]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Archival Botany"
            title="How the Palm Leaves Were Prepared"
            tamilSubtitle="ஓலைச்சுவடி பதப்படுத்துதல் மற்றும் பாதுகாத்தல் முறை"
            description="The remarkable craftsmanship that allowed palm leaves to endure tropical weather for hundreds of years."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {manuscriptStages.map((stage, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-[#D9AD67]/30 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <h3 className="font-serif text-base font-bold text-[#241D29] mb-2 text-[#B38840]">
                    {stage.stage}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#302B2B]/80 leading-relaxed">
                    {stage.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Thumbprint Categorization */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Dermatoglyphics"
            title="The Thumbprint Matching Protocol"
            tamilSubtitle="பெருவிரல் ரேகை வகைப்பாடுகள்"
            description="How ancient classification of thumb ridge patterns guides readers directly to the corresponding palm leaf bundle."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {thumbprintTypes.map((type, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-[#D9AD67]/30 shadow-sm"
              >
                <div className="w-10 h-10 rounded-full bg-[#274A3B] text-[#D9AD67] flex items-center justify-center font-serif font-bold text-sm mb-4">
                  0{idx + 1}
                </div>
                <h3 className="font-serif text-base font-bold text-[#241D29] mb-2">
                  {type.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#302B2B]/80 leading-relaxed">
                  {type.significance}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#241D29] text-white rounded-2xl p-8 lg:p-10 border border-[#D9AD67]/30">
            <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="space-y-2">
                <h3 className="font-serif text-2xl font-bold text-white">
                  Ready to Search for Your Palm Leaf?
                </h3>
                <p className="text-xs sm:text-sm text-[#ECE3D4]/80 max-w-xl">
                  Our readers in Vaitheeswaran Koil are available to search our archives
                  and arrange your personalized reading via online video or in-person session.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Submit Thumbprint Inquiry</span>
                </Link>
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-semibold text-white/90 hover:text-white border border-white/20 hover:border-[#D9AD67] transition-all"
                >
                  <span>View 5-Step Process</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
