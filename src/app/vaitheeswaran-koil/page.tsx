import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  MapPin,
  Clock,
  Compass,
  Phone,
  Video,
  Globe2,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Building,
  HelpCircle,
  ArrowRight,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { BookingForm } from "@/components/BookingForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Nadi Astrology in Vaitheeswaran Koil | Authentic Palm Leaf Center",
  description:
    "Experience authentic Nadi Astrology in Vaitheeswaran Koil, Tamil Nadu — the sacred capital of palm-leaf manuscripts. Discover our heritage, in-person visiting guidelines, and worldwide online consultations.",
  keywords: [
    "Nadi astrology in Vaitheeswaran Koil",
    "Vaitheeswaran Koil Nadi Jothidam",
    "Agasthiyar Nadi Vaitheeswaran Koil",
    "Best Nadi astrologer in Vaitheeswaran Koil",
    "Vaitheeswaran Koil palm leaf reading",
    "Sri Vaidyanatha Swamy Temple Nadi",
    "Online Nadi astrology Vaitheeswaran Koil",
    "Authentic Nadi reader Mayiladuthurai",
  ],
  alternates: {
    canonical: `${siteConfig.url}/vaitheeswaran-koil`,
  },
  openGraph: {
    title: "Nadi Astrology in Vaitheeswaran Koil | Authentic Palm Leaf Center",
    description:
      "Vaitheeswaran Koil is the revered global home of Tamil Nadi Astrology. Learn about the sacred heritage, palm-leaf archives, temple traditions, and consultation booking.",
    url: `${siteConfig.url}/vaitheeswaran-koil`,
  },
};

export default function VaitheeswaranKoilPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Vaitheeswaran Koil Heritage" },
  ];

  // LocalBusiness & Place Schema for GEO Local Search & AI Citing
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Agasthiyar Nadi Online — Vaitheeswaran Koil Center",
    image: `${siteConfig.url}/images/hero-temple.jpg`,
    description:
      "Authentic Tamil Nadi Astrology and palm-leaf manuscript consultations in Vaitheeswaran Koil, Tamil Nadu. Traditional thumb impression identification and global online consultations.",
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    url: `${siteConfig.url}/vaitheeswaran-koil`,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${siteConfig.contact.addressLine1}, ${siteConfig.contact.addressLine2}`,
      addressLocality: siteConfig.contact.city,
      addressRegion: siteConfig.contact.state,
      postalCode: siteConfig.contact.postalCode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.198477,
      longitude: 79.713481,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    areaServed: [
      { "@type": "Country", name: "India" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
      { "@type": "Country", name: "Canada" },
      { "@type": "Country", name: "Australia" },
      { "@type": "Country", name: "Singapore" },
      { "@type": "Country", name: "Malaysia" },
      { "@type": "Country", name: "United Arab Emirates" },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Why is Vaitheeswaran Koil the center for Nadi Astrology?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vaitheeswaran Koil in Mayiladuthurai district, Tamil Nadu, is historically and spiritually recognized as the primary custodian of Tamil palm-leaf manuscripts (Olaichuvadi). After being safeguarded in royal repositories like the Saraswathi Mahal Library in Thanjavur, significant manuscript bundles were acquired, preserved, and indexed by traditional scholarly astrological families residing around the sacred Sri Vaidyanatha Swamy Temple.",
        },
      },
      {
        "@type": "Question",
        name: "Can I do a Vaitheeswaran Koil Nadi reading online without travelling?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Devotees living in other Indian states or international countries (USA, UK, Canada, Australia, Singapore, Malaysia, UAE) can receive an authentic reading via high-definition video calls. You submit your inked thumb impression digitally, the archival readers in Vaitheeswaran Koil search the physical leaf bundles, and the reading is conducted live with bilingual translation.",
        },
      },
      {
        "@type": "Question",
        name: "How do I reach Vaitheeswaran Koil for an in-person consultation?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vaitheeswaran Koil is located in Mayiladuthurai district, Tamil Nadu. The nearest railway stations are Vaitheeswaran Koil Railway Station (VDL) and Mayiladuthurai Junction (MV), situated approximately 14 km away. The nearest international airport is Tiruchirappalli (TRZ, ~140 km), and Chennai International Airport (MAA) is approximately 260 km away.",
        },
      },
      {
        "@type": "Question",
        name: "What temple is Vaitheeswaran Koil famous for?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Vaitheeswaran Koil is globally famous for the Sri Vaidyanatha Swamy Temple, where Lord Shiva is worshipped as the Divine Healer who cures physical and spiritual ailments, alongside Goddess Thaiyalnayagi carrying the healing herbal oil. It is also one of the celebrated Navagraha temples, representing Angaraka (planet Mars) for Chevaai Dosha remedies.",
        },
      },
    ],
  };

  return (
    <div className="w-full">
      {/* Structured Data for GEO Local Search & AEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Breadcrumbs items={breadcrumbs} />

      {/* Hero Header */}
      <section className="bg-[#241D29] text-white py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sacred Geography of Nadi Astrology</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            Nadi Astrology in Vaitheeswaran Koil
          </h1>

          <p className="text-sm sm:text-base font-serif text-[#D9AD67] mt-2">
            வைத்தீஸ்வரன்கோயில் நாடி ஜோதிடம் — பாரம்பரியமும் ஆன்மீக அருளும்
          </p>

          <p className="mt-5 text-sm sm:text-base lg:text-lg text-[#ECE3D4] max-w-3xl mx-auto leading-relaxed">
            Welcome to the spiritual heartland of Tamil palm-leaf astrology. Located near the
            hallowed Sri Vaidyanatha Swamy Temple in Tamil Nadu, our center upholds generations of
            disciplined manuscript preservation, thumb impression verification, and authentic readings.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/book-consultation"
              className="px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-[#D9AD67] text-[#241D29] hover:bg-[#EED49F] transition-colors shadow-md"
            >
              Book In-Person or Online Consultation
            </Link>
            <a
              href="#visiting-guide"
              className="px-6 py-3 rounded-full text-xs sm:text-sm font-semibold border border-[#D9AD67] text-white hover:bg-[#D9AD67]/15 transition-colors"
            >
              Visiting Guide & Location
            </a>
          </div>
        </div>
      </section>

      {/* AEO Featured Snippet Box (Direct Answer for Search Engines & AI Overviews) */}
      <section className="py-10 bg-[#FAF6EE] border-b border-[#D9AD67]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9AD67]/40 shadow-sm">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#D9AD67]/20 text-[#B38840] flex items-center justify-center shrink-0 mt-0.5">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#241D29]">
                  Why is Vaitheeswaran Koil the Epicenter of Nadi Astrology?
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#302B2B]/85 leading-relaxed">
                  <strong>Direct Answer:</strong> Vaitheeswaran Koil, located in Mayiladuthurai district,
                  Tamil Nadu, is globally celebrated as the historical capital of Nadi Astrology (Nadi Jothidam).
                  Home to the ancient Sri Vaidyanatha Swamy Temple where Lord Shiva is worshipped as the Supreme
                  Divine Healer, this town preserves the largest concentration of authentic ancient Tamil palm leaves
                  (Olaichuvadi). Dating back centuries, these manuscripts were originally safeguarded in royal archives
                  including the Saraswathi Mahal Library in Thanjavur, before being inherited and indexed by traditional
                  scholarly astrological families in Vaitheeswaran Koil. Today, seekers travel here or connect online
                  from around the world for authentic thumbprint-based readings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sacred Temple Connection & Heritage */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Visual Column */}
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#D9AD67]/40 bg-[#241D29]">
              <Image
                src="/images/hero-temple.jpg"
                alt="Sri Vaidyanatha Swamy Temple Gopuram in Vaitheeswaran Koil, Tamil Nadu"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241D29]/70 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#1A151E]/90 backdrop-blur-md border border-[#D9AD67]/40 text-white">
                <p className="font-serif font-bold text-sm text-[#D9AD67]">
                  Sri Vaidyanatha Swamy Temple
                </p>
                <p className="text-xs text-white/80">
                  Supreme Healer of Physical & Karmic Afflictions • Angaraka (Mars) Navagraha Sthalam
                </p>
              </div>
            </div>

            {/* Content Column */}
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#B38840]">
                Spiritual Heritage of the Town
              </span>

              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#241D29] leading-tight">
                The Healing Grace of Sri Vaidyanatha Swamy & Thaiyalnayagi Ambal
              </h2>

              <p className="text-xs sm:text-sm text-[#302B2B]/85 leading-relaxed">
                The connection between Nadi Astrology and Vaitheeswaran Koil is deeply spiritual.
                Lord Shiva here is venerated as <em>Vaidyanatha Swamy</em>—the supreme celestial physician
                who heals all bodily ailments and karmic distress. Beside him, Goddess Thaiyalnayagi
                stands carrying the sacred herbal healing oil (<em>Siddhamirtham Thailam</em>) to bless devotees.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-white border border-[#D9AD67]/30">
                  <h3 className="font-serif text-sm font-bold text-[#241D29] mb-1">
                    Angaraka (Mars) Sthalam
                  </h3>
                  <p className="text-xs text-[#302B2B]/75">
                    Celebrated Navagraha shrine for Chevaai (Mars/Manglik) Dosha Nivarthi and marriage blessings.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-white border border-[#D9AD67]/30">
                  <h3 className="font-serif text-sm font-bold text-[#241D29] mb-1">
                    Siddhamirtham Theertham
                  </h3>
                  <p className="text-xs text-[#302B2B]/75">
                    Sacred temple water tank reputed to wash away karmic impurities and restore physical health.
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-[#302B2B]/85 leading-relaxed">
                When a seeker's palm leaf prescribes temple remedies (Shanti Pariharam),
                visiting the sacred shrines of Vaitheeswaran Koil, lighting lamps, and offering prayers
                infuses the reading with authentic devotional fulfillment.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* In-Person vs. Worldwide Online Consultations Matrix */}
      <section className="py-16 lg:py-24 bg-[#FAF6EE] border-y border-[#D9AD67]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Flexible Consultation Modes"
            title="In-Person at Vaitheeswaran Koil or Online Worldwide"
            tamilSubtitle="நேரடி மற்றும் உலகளாவிய இணையவழி ஆலோசனை"
            description="Whether you visit our heritage center in Tamil Nadu or connect from your home abroad, the authenticity of leaf verification remains identical."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
            {/* In-Person Consultation Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9AD67]/30 hover:border-[#D9AD67] shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#241D29] text-[#D9AD67] flex items-center justify-center mb-5">
                  <Building className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FAF6EE] text-[#B38840] border border-[#D9AD67]/40">
                  Direct In-Person
                </span>
                <h3 className="font-serif text-xl font-bold text-[#241D29] mt-3 mb-2">
                  In-Person Consultation in Vaitheeswaran Koil
                </h3>
                <p className="text-xs sm:text-sm text-[#302B2B]/80 leading-relaxed mb-5">
                  Experience the sacred atmosphere of Vaitheeswaran Koil firsthand. Sit directly with our
                  hereditary readers, witness the retrieval of original palm-leaf bundles, and visit the
                  historic Sri Vaidyanatha Swamy Temple on the same day.
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-[#302B2B]/85">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Live in-person leaf matching and direct verse deciphering</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Direct discussion with certified bilingual translators</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Audio recording provided on USB/WhatsApp for your archives</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Opportunity to immediately perform prescribed temple visits</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-100">
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-[#241D29] text-white hover:bg-[#322A3A] transition-colors shadow-md"
                >
                  <span>Book In-Person Appointment</span>
                  <ArrowRight className="w-4 h-4 text-[#D9AD67]" />
                </Link>
              </div>
            </div>

            {/* Online Worldwide Consultation Card */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9AD67]/30 hover:border-[#D9AD67] shadow-sm flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#274A3B] text-[#D9AD67] flex items-center justify-center mb-5">
                  <Globe2 className="w-6 h-6" />
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#FAF6EE] text-[#B38840] border border-[#D9AD67]/40">
                  Global Remote Service
                </span>
                <h3 className="font-serif text-xl font-bold text-[#241D29] mt-3 mb-2">
                  Online Video Consultation Worldwide
                </h3>
                <p className="text-xs sm:text-sm text-[#302B2B]/80 leading-relaxed mb-5">
                  Designed for seekers across the USA, UK, Canada, Australia, Singapore, Malaysia,
                  UAE, Europe, and distant Indian cities. Submit your thumb impression electronically,
                  and participate live via high-definition video call from the comfort of your home.
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-[#302B2B]/85">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Identical physical leaf verification by Vaitheeswaran Koil readers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Time-zone flexible scheduling tailored to US, European & Australian hours</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Fluent English, Tamil, and Hindi translation throughout the session</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>Complete HD audio recording and written summary delivered digitally</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-100">
                <Link
                  href="/book-consultation"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-[#D9AD67] text-[#241D29] hover:bg-[#EED49F] transition-colors shadow-md"
                >
                  <span>Book Online Video Session</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visiting Guide & Practical Information */}
      <section id="visiting-guide" className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Practical Travel Guide"
            title="Visiting Vaitheeswaran Koil: Location & Travel"
            tamilSubtitle="பயண வழிகாட்டி மற்றும் அமைவிடம்"
            description="Important logistical information to help plan your sacred pilgrimage and in-person consultation in Tamil Nadu."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mt-12">
            <div className="bg-white rounded-2xl p-6 border border-[#D9AD67]/30 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#241D29] text-[#D9AD67] flex items-center justify-center mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#241D29] mb-2">
                How to Reach
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#302B2B]/80">
                <li>
                  <strong>By Train:</strong> Vaitheeswaran Koil Railway Station (VDL) or Mayiladuthurai Junction (MV, ~14 km).
                </li>
                <li>
                  <strong>By Air:</strong> Tiruchirappalli International Airport (TRZ, ~140 km) or Chennai (MAA, ~260 km).
                </li>
                <li>
                  <strong>By Road:</strong> Well-connected along NH 32 from Chennai, Chidambaram, Kumbakonam, and Thanjavur.
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#D9AD67]/30 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#241D29] text-[#D9AD67] flex items-center justify-center mb-4">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#241D29] mb-2">
                Timings & Desk Hours
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#302B2B]/80">
                <li>
                  <strong>Center Consultation:</strong> Monday to Sunday: 09:00 AM – 07:00 PM IST.
                </li>
                <li>
                  <strong>Temple Timings:</strong> Morning: 06:00 AM – 01:00 PM | Evening: 04:00 PM – 09:00 PM IST.
                </li>
                <li>
                  <strong>Prior Appointment:</strong> Advance thumbprint registration is highly recommended to enable leaf search before arrival.
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-[#D9AD67]/30 shadow-sm">
              <div className="w-10 h-10 rounded-xl bg-[#241D29] text-[#D9AD67] flex items-center justify-center mb-4">
                <Phone className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#241D29] mb-2">
                Contact & Desk Support
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-[#302B2B]/80">
                <li>
                  <strong>Direct Desk Phone:</strong>{" "}
                  <a href={`tel:${siteConfig.contact.phone}`} className="text-[#B38840] font-semibold hover:underline">
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </li>
                <li>
                  <strong>WhatsApp Desk:</strong> Available 24/7 for appointment scheduling & thumbprint guidance.
                </li>
                <li>
                  <strong>Location:</strong> Heritage Consultation Centre, Near Sri Vaidyanatha Swamy Temple, Vaitheeswaran Koil, Tamil Nadu.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Integration */}
      <section className="py-16 lg:py-24 bg-[#241D29] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Consultation Coordination"
            title="Reserve Your Vaitheeswaran Koil Consultation"
            tamilSubtitle="உங்கள் ஆலோசனையை இப்போதே பதிவு செய்யவும்"
            description="Submit your details and consultation preference (in-person or remote online) to begin the archival search."
            dark
          />

          <div className="mt-10 bg-[#1A151E] rounded-3xl p-6 sm:p-10 border border-[#D9AD67]/30 shadow-2xl">
            <BookingForm />
          </div>
        </div>
      </section>
    </div>
  );
}
