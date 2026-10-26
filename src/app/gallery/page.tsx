import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  Scroll,
  ShieldCheck,
  Calendar,
  Compass,
  BookOpen,
  Building,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { GalleryView } from "@/components/GalleryView";
import { galleryData } from "@/content/gallery";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title:
    "Sacred Gallery & Palm-Leaf Archives | Agasthiyar Nadi Astrology Vaitheeswaran Koil",
  description:
    "Explore authentic photographs of ancient Tamil palm-leaf manuscripts (Olaichuvadi), sacred Aadheenam lineage pontiffs, Vaitheeswaran Koil temple sanctuaries, and traditional consultation sessions.",
  keywords: [
    "Nadi astrology gallery",
    "olaichuvadi photos",
    "ancient palm leaves pictures",
    "Vaitheeswaran Koil temple images",
    "Sage Agasthiyar manuscripts",
    "Tamil palm leaf reading gallery",
    "Shaivite Aadheenam blessings",
    "Nadi consultation room photos",
  ],
  alternates: {
    canonical: `${siteConfig.url}/gallery`,
  },
  openGraph: {
    title:
      "Sacred Gallery & Palm-Leaf Archives | Agasthiyar Nadi Astrology",
    description:
      "High-resolution visual archives of ancient Tamil palm leaves (Olaichuvadi), traditional reading chambers, and sacred Vaitheeswaran Koil heritage.",
    url: `${siteConfig.url}/gallery`,
    siteName: siteConfig.name,
    images: [
      {
        url: `${siteConfig.url}/images/gallery/agasthiyar-sacred-sunset-consultation.jpg`,
        width: 1200,
        height: 675,
        alt: "Sacred Palm-Leaf Reading and Vaitheeswaran Koil Gallery",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function GalleryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: "Agasthiyar Nadi Astrology Sacred Heritage Gallery",
    description:
      "Visual repository documenting authentic Tamil palm-leaf manuscripts (Olaichuvadi), Shaivite monastic traditions, Vaitheeswaran Koil temple tanks, and ethical consultation chambers.",
    url: `${siteConfig.url}/gallery`,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/agasthiyar-munivar.png`,
    },
    image: galleryData.map((item) => ({
      "@type": "ImageObject",
      contentUrl: `${siteConfig.url}${item.image}`,
      name: item.title,
      description: item.description,
      caption: item.tamilTitle,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex flex-col w-full bg-[#FAF6EE] min-h-screen">
        {/* Breadcrumbs Navigation */}
        <div className="bg-[#FAF6EE] border-b border-[#D9AD67]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Sacred Heritage Gallery", href: "/gallery" },
              ]}
            />
          </div>
        </div>

        {/* Hero Section */}
        <section className="relative py-16 sm:py-24 bg-gradient-to-b from-[#1A151E] via-[#241D29] to-[#1A151E] text-white overflow-hidden border-b-2 border-[#D9AD67]/30">
          {/* Subtle Ambient Background */}
          <div className="absolute inset-0 opacity-15 pointer-events-none">
            <Image
              src="/images/gallery/agasthiyar-sacred-sunset-consultation.jpg"
              alt="Sacred Background"
              fill
              className="object-cover blur-sm"
              priority
            />
          </div>
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#D9AD67]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-[#D9AD67]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-6 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#D9AD67]" />
              <span>Authentic Visual Archives • Vaitheeswaran Koil</span>
            </div>

            {/* Tamil Sacred Subtitle */}
            <p className="font-serif text-sm sm:text-base text-[#D9AD67] mb-2 tracking-wide">
              தொன்மை வாய்ந்த ஓலைச்சுவடிகள் மற்றும் புண்ணியத் திருத்தலப் பதிவுகள்
            </p>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white max-w-4xl mx-auto leading-tight">
              Sacred Heritage & Palm-Leaf Archives Gallery
            </h1>

            {/* Descriptive Intro */}
            <p className="mt-5 text-sm sm:text-base lg:text-lg text-[#ECE3D4]/85 max-w-3xl mx-auto leading-relaxed">
              Step inside the sanctum of timeless Tamil wisdom. Explore our photographic
              collection of centuries-old palm-leaf manuscripts (Olaichuvadi), revered
              Shaivite Aadheenam pontiffs, the curative temple precincts of Vaitheeswaran
              Koil, and genuine seeker consultation sessions.
            </p>

            {/* Quick Stat Badges */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl mx-auto">
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#D9AD67]">
                  100%
                </p>
                <p className="text-[11px] text-[#ECE3D4]/70 mt-0.5">Authentic Leaves</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#D9AD67]">
                  16
                </p>
                <p className="text-[11px] text-[#ECE3D4]/70 mt-0.5">Kandams Preserved</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#D9AD67]">
                  Grantha
                </p>
                <p className="text-[11px] text-[#ECE3D4]/70 mt-0.5">Poetic Inscriptions</p>
              </div>
              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#D9AD67]">
                  Global
                </p>
                <p className="text-[11px] text-[#ECE3D4]/70 mt-0.5">Online Consultations</p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Fluid Gallery Section */}
        <section className="py-16 sm:py-24 bg-[#FAF6EE]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <GalleryView items={galleryData} initialCategory="All" showFilters={true} />
          </div>
        </section>

        {/* Archival Heritage & Lineage Insights */}
        <section className="py-20 bg-[#F7F0E5] border-t border-[#D9AD67]/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-14">
              <span className="text-xs uppercase tracking-widest text-[#B38840] font-semibold">
                Sacred Tradition & Preservation
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#241D29] mt-2">
                The Science of Palm-Leaf Preservation (Olaichuvadi)
              </h2>
              <p className="text-xs sm:text-sm text-[#302B2B]/80 mt-3 leading-relaxed">
                Nadi Astrology is not merely divination; it is an invaluable cultural and
                literary treasure inscribed on seasoned palmyra leaves using ancient botanical
                preservatives.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9AD67]/30 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#FAF6EE] text-[#B38840] border border-[#D9AD67]/40 flex items-center justify-center mb-5">
                  <Scroll className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#241D29]">
                  Botanical Curing & Stylus Inscription
                </h3>
                <p className="text-xs sm:text-sm text-[#302B2B]/75 leading-relaxed mt-2.5">
                  Each leaf is extracted from wild palmyra trees, boiled in medicinal herbs, dried
                  in seasonal shade, and hand-inscribed with a sharp brass or iron stylus
                  (Ezhuthani). Natural lamp soot and peacock oil are rubbed across the grooves to
                  render the poetic Tamil verses legible for centuries.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9AD67]/30 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#FAF6EE] text-[#B38840] border border-[#D9AD67]/40 flex items-center justify-center mb-5">
                  <Building className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#241D29]">
                  Aadheenam Monastic Sanctuaries
                </h3>
                <p className="text-xs sm:text-sm text-[#302B2B]/75 leading-relaxed mt-2.5">
                  Historical Saivite Aadheenams in Tamil Nadu served as the primary monastic
                  custodians of South India’s palm-leaf libraries during centuries of foreign
                  invasions, carefully preserving spiritual treatises, Siddha medicine, and
                  predictive Nadi kandams in dry teakwood vaults.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9AD67]/30 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="w-12 h-12 rounded-xl bg-[#FAF6EE] text-[#B38840] border border-[#D9AD67]/40 flex items-center justify-center mb-5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="font-serif text-lg font-bold text-[#241D29]">
                  Strict Ethical Reading Protocol
                </h3>
                <p className="text-xs sm:text-sm text-[#302B2B]/75 leading-relaxed mt-2.5">
                  Our hereditary readers in Vaitheeswaran Koil follow the sacred leaf-matching
                  protocol where the seeker confirms only with &quot;Yes&quot; or &quot;No&quot;. If a matching leaf
                  is not destined to be uncovered during a consultation, we state it transparently
                  without guessing or substituting false readings.
                </p>
              </div>
            </div>

            {/* Callout box */}
            <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#B38840] shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1">
                <h4 className="font-serif text-base sm:text-lg font-bold text-[#241D29]">
                  Explore the 16 Life Chapters (Kandams)
                </h4>
                <p className="text-xs sm:text-sm text-[#302B2B]/80">
                  Read complete detailed breakdowns of every Kandam, including Marriage, Profession,
                  Wealth, Family Karma, and Shanti Remedial Homams.
                </p>
              </div>
              <Link
                href="/chapters"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#1A151E] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
              >
                <BookOpen className="w-4 h-4" />
                <span>View 16 Kandams</span>
              </Link>
            </div>
          </div>
        </section>

        {/* Booking Consultation CTA */}
        <section className="py-16 sm:py-20 bg-[#241D29] text-white text-center border-t border-[#D9AD67]/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
            <span className="text-xs uppercase tracking-widest text-[#D9AD67] font-semibold">
              Live & Video Consultations Worldwide
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold">
              Uncover What Your Destined Palm Leaf Reveals
            </h2>
            <p className="text-xs sm:text-sm text-[#ECE3D4]/80 max-w-xl mx-auto leading-relaxed">
              Experience an authentic consultation guided by hereditary readers from
              Vaitheeswaran Koil. Available in person and via high-definition video session for
              seekers worldwide.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-consultation"
                className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation</span>
              </Link>
              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                  "Namaste Guruji. I explored your sacred gallery and would like to find my palm-leaf manuscript."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#1B342A] hover:bg-[#25D366] hover:text-white border border-[#D9AD67]/40 transition-all shadow-md"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
