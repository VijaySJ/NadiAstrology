import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  ShieldCheck,
  ScrollText,
  Building,
  HeartHandshake,
  Calendar,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "About Agasthiyar Nadi Online — Our Heritage, Lineage & Principles",
  description:
    "Learn about Agasthiyar Nadi Online, our roots in Vaitheeswaran Koil, our commitment to authentic palm-leaf preservation, and our ethical, non-dogmatic consultation approach.",
  alternates: {
    canonical: `${siteConfig.url}/about`,
  },
};

export default function AboutPage() {
  const breadcrumbs = [{ label: "About Agasthiyar Nadi" }];

  const coreValues = [
    {
      title: "Cultural & Manuscript Reverence",
      desc: "Treating ancient Tamil palm leaves not as commercial merchandise, but as sacred historical and spiritual literature.",
      icon: ScrollText,
    },
    {
      title: "Truthful Leaf Verification",
      desc: "Strict adherence to the objective yes/no protocol. If a seeker's leaf is not found in our archives, we state so openly.",
      icon: ShieldCheck,
    },
    {
      title: "Global Inclusivity",
      desc: "Welcoming seekers of all nations, backgrounds, and languages through bilingual translation and secure video consultations.",
      icon: HeartHandshake,
    },
    {
      title: "Ethical Remedial Guidance",
      desc: "Promoting selfless charity (Annadhanam), temple prayers, and mindful living over high-cost rituals or talismans.",
      icon: Sparkles,
    },
  ];

  return (
    <div className="w-full">
      <Breadcrumbs items={breadcrumbs} />

      {/* Hero Header */}
      <section className="bg-[#241D29] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Lineage & Purpose</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            About Agasthiyar Nadi Online
          </h1>
          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#ECE3D4] max-w-2xl mx-auto leading-relaxed">
            Bridging the sacred palm-leaf heritage of Vaitheeswaran Koil with modern digital
            convenience, guided by ethics, transparency, and deep cultural reverence.
          </p>
        </div>
      </section>

      {/* Main Narrative Section */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Guruji Heritage Image */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#D9AD67]/40 bg-[#1A151E] group">
              <Image
                src="/images/guruji-reading-palm-leaf.jpg"
                alt="Chief Hereditary Nadi Astrologer Guruji deciphering ancient palm leaves at Vaitheeswaran Koil"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-[#D9AD67] text-[#1A151E] shadow-sm">
                  Guruji Silambarasan • Chief Hereditary Astrologer
                </span>
                <p className="font-serif text-sm font-bold mt-1.5 text-white">
                  Sacred Palm-Leaf Recitation at Vaitheeswaran Koil Sanctum
                </p>
              </div>
            </div>

            {/* Narrative Text */}
            <div className="space-y-6">
              <span className="text-xs uppercase tracking-widest text-[#B38840] font-semibold">
                Our Foundation & Stewardship
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#241D29]">
                Ancient Palm Leaves Preserved with Integrity
              </h2>
              <p className="text-sm sm:text-base text-[#302B2B]/85 leading-relaxed">
                Led by revered hereditary Nadi astrologer <strong>Guruji Silambarasan</strong>,
                Agasthiyar Nadi Online was established with a singular vision: to present
                authentic Tamil Nadi Astrology to seekers worldwide with the highest
                standards of spiritual reverence, scriptural accuracy, and personal honesty.
              </p>
              <p className="text-sm sm:text-base text-[#302B2B]/85 leading-relaxed">
                The town of Vaitheeswaran Koil in Mayiladuthurai district, Tamil Nadu, has
                for generations been the epicenter of palm-leaf manuscript preservation.
                Our archival team and traditional readers trace their lineage to families
                entrusted with safeguarding these venerable collections.
              </p>
              <p className="text-sm sm:text-base text-[#302B2B]/85 leading-relaxed">
                We reject sensationalized claims, fatalistic superstition, and coercive
                upselling. Instead, we uphold the sacred consultation as an opportunity
                for philosophical self-reflection, understanding karmic lessons, and
                harmonizing one&apos;s path with Dharma.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles */}
      <section className="py-16 lg:py-24 bg-[#FAF6EE] border-y border-[#D9AD67]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Commitments"
            title="Guiding Principles of Our Service"
            tamilSubtitle="எங்களின் நற்பண்புகளும் நெறிமுறைகளும்"
            description="Our service is rooted in four non-negotiable principles that protect seekers and honor the heritage."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((val, idx) => {
              const Icon = val.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 border border-[#D9AD67]/30 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-[#241D29] text-[#D9AD67] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#241D29] mb-2">
                      {val.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#302B2B]/80 leading-relaxed">
                      {val.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Vaitheeswaran Koil Heritage Connection */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="w-12 h-12 rounded-full bg-[#274A3B] text-[#D9AD67] flex items-center justify-center mx-auto shadow-md">
            <Building className="w-6 h-6" />
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#241D29]">
            The Sacred Center of Vaitheeswaran Koil
          </h2>
          <p className="text-sm sm:text-base text-[#302B2B]/85 leading-relaxed max-w-3xl mx-auto">
            Vaitheeswaran Koil is renowned in Tamil Nadu as the abode of Lord Shiva as
            Vaidyanatha Swamy—the Divine Healer. It is here that traditional astrological
            families have safeguarded the Saptarishi and Agathiya palm leaves for generations.
            Whether you connect with us online from across the globe or visit our centre in
            person, every reading is conducted with the sanctity and discipline inherent to this
            holy soil.
          </p>

          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Schedule a Consultation</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] border border-[#D9AD67] hover:bg-[#D9AD67]/10 transition-colors"
            >
              <span>Visit or Contact Us</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
