import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  ArrowRight,
  CheckCircle2,
  FileCheck,
  Users,
  Lock,
  Globe2,
  ScrollText,
  Sparkles,
  BookOpen,
  Images,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { HeroSection } from "@/components/HeroSection";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { ArticleCard } from "@/components/ArticleCard";
import { HowItWorksSteps } from "@/components/HowItWorksSteps";
import { FaqAccordion } from "@/components/FaqAccordion";
import { GalleryView } from "@/components/GalleryView";
import { servicesData } from "@/content/services";
import { articlesData } from "@/content/articles";
import { faqsData } from "@/content/faqs";
import { testimonialsData } from "@/content/testimonials";
import { galleryData } from "@/content/gallery";
import { siteConfig } from "@/lib/config";

export default function HomePage() {
  const whyChooseUsFeatures = [
    {
      title: "Clear Consultation Process",
      description:
        "Every stage—from thumb impression categorization to the final reading—is communicated transparently with no ambiguous rituals.",
      icon: FileCheck,
    },
    {
      title: "Personal Attention",
      description:
        "Individual appointments dedicated exclusively to you, with generous time for thoughtful questions and verse clarifications.",
      icon: Users,
    },
    {
      title: "Online Worldwide Accessibility",
      description:
        "Join from anywhere across North America, Europe, Asia, or Australia via high-definition video calls with fluent bilingual translators.",
      icon: Globe2,
    },
    {
      title: "Transparent Communication",
      description:
        "If a matching palm leaf is not found in the indexed bundles, we inform you honestly rather than substituting another reading.",
      icon: CheckCircle2,
    },
    {
      title: "Respect for Cultural Heritage",
      description:
        "Preserving ancient Tamil Sen-Thamizh poetic verses with deep scholarly reverence, treating the tradition as sacred literature.",
      icon: ScrollText,
    },
    {
      title: "Privacy-Conscious Handling",
      description:
        "Your personal identity, thumbprint files, and consultation audio recordings remain strictly confidential and protected.",
      icon: Lock,
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* A. Hero Section */}
      <HeroSection />

      {/* B. Heritage Introduction */}
      <section className="py-20 lg:py-28 bg-[#F7F0E5] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image Column */}
            <div className="relative group">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#D9AD67]/40 bg-[#241D29]">
                <Image
                  src="/images/palm-leaf-manuscript.jpg"
                  alt="Ancient Tamil palm-leaf manuscript (Olaichuvadi) with brass stylus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#241D29]/60 via-transparent to-transparent" />
              </div>
            </div>

            {/* Content Column */}
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/15 text-[#B38840] border border-[#D9AD67]/40">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ancient Tamil Lineage</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#241D29] leading-tight">
                The Timeless Heritage of <span className="text-[#B38840]">Nadi Astrology</span>
              </h2>

              <p className="text-sm sm:text-base text-[#302B2B]/85 leading-relaxed">
                For centuries, the sacred palm-leaf manuscripts known as <em>Olaichuvadi</em>{" "}
                have been safeguarded in the temple towns of Tamil Nadu. Composed in archaic
                poetic Tamil and attributed to Sage Agasthiyar and the revered Saptarishis,
                these manuscripts represent an extraordinary historical confluence of
                spiritual intuition, dermatoglyphic classification, and philosophical wisdom.
              </p>

              <p className="text-sm sm:text-base text-[#302B2B]/85 leading-relaxed">
                Unlike modern automated horoscopes, an authentic Nadi consultation is an
                intimate, live dialogue. Guided strictly by your thumb impression, the
                reader verifies whether an inscribed leaf exists in the archives for your life
                through rigorous yes-or-no questions. When verified, the ancient poetic verses
                are recited and interpreted to offer contemplative clarity for your life journey.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 items-center">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#241D29] hover:bg-[#322A3A] transition-colors shadow-md"
                >
                  <span>Learn Our Story</span>
                  <ArrowRight className="w-4 h-4 text-[#D9AD67]" />
                </Link>

                <Link
                  href="/nadi-astrology"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] border border-[#D9AD67] hover:bg-[#D9AD67]/10 transition-colors"
                >
                  <span>Read Manuscript History</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. How It Works Section */}
      <section className="py-20 lg:py-28 bg-[#FAF6EE] border-y border-[#D9AD67]/20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Consultation Walkthrough"
            title="How the Consultation Process Works"
            tamilSubtitle="ஏடு தேடுதல் மற்றும் வாசித்தல் படிநிலைகள்"
            description="Our consultation follows a respectful, transparent 5-step process designed to uphold the integrity of the palm-leaf manuscript tradition."
          />

          <HowItWorksSteps />
        </div>
      </section>

      {/* D. Services Overview Section */}
      <section className="py-20 lg:py-28 bg-[#F7F0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Sacred Services"
            title="Personalized Palm-Leaf Consultations"
            tamilSubtitle="அகத்தியர் நாடி ஜோதிட சேவைகள்"
            description="Explore the thematic chapters (Kandams) of the Agathiya tradition, offering contemplative perspective on career, relations, karma, and spiritual growth."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.slice(0, 6).map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
            >
              <span>Explore All 19 Dedicated Services & Lineages</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* D2. The 8 Traditional Nadi Lineages Showcase */}
      <section className="py-20 lg:py-28 bg-[#FAF6EE] border-t border-[#D9AD67]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sacred Lineages"
            title="Explore the 8 Traditional Systems of Nadi Astrology"
            tamilSubtitle="மகரிஷிகளின் திருவாக்குகளும் பாரம்பரிய நாடி வகைகளும்"
            description="Our archives preserve sacred palm-leaf manuscripts inspired by the foremost Vedic Rishis and Tamil Siddha masters."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            {[
              {
                title: "Agasthiya Nadi",
                tamil: "அகத்தியர் நாடி",
                desc: "Primary revelations by Sage Agasthiyar, father of Tamil Siddha wisdom and comprehensive life guidance.",
                href: "/services/personalized-nadi-reading",
                badge: "Primary Lineage",
              },
              {
                title: "Siva Nadi",
                tamil: "சிவ நாடி",
                desc: "Divine dialogue between Lord Shiva and Goddess Parvati on soul destiny, karma, and supreme grace.",
                href: "/services/siva-nadi-astrology",
                badge: "Divine Dialogue",
              },
              {
                title: "Brigu Nadi",
                tamil: "பிருகு நாடி",
                desc: "Cosmic astrological secrets and precise planetary karmic timing inscribed by Maharishi Bhrigu.",
                href: "/services/brigu-nadi-astrology",
                badge: "Cosmic Karma",
              },
              {
                title: "Bogar Nadi",
                tamil: "போகர் நாடி",
                desc: "Siddha alchemy, herbal health remedies, longevity insights, and spiritual rejuvenation.",
                href: "/services/bogar-nadi-astrology",
                badge: "Siddha Healing",
              },
              {
                title: "Kowshika Nadi",
                tamil: "கௌசிக நாடி",
                desc: "Incisive predictions by Maharishi Viswamitra for overcoming obstacles, rivals, and legal hurdles.",
                href: "/services/kowshika-nadi-astrology",
                badge: "Obstacle Clearing",
              },
              {
                title: "Vashista Nadi",
                tamil: "வசிஷ்ட நாடி",
                desc: "Noble royal wisdom, family lineage harmony, and dharmic peace from Brahmarishi Vashista.",
                href: "/services/vashista-nadi-astrology",
                badge: "Dharmic Lineage",
              },
              {
                title: "Thulliya Nadi",
                tamil: "துல்லிய நாடி",
                desc: "Hyper-accurate micro predictions detailing specific names, dates, ages, and milestone years.",
                href: "/services/thulliya-nadi-astrology",
                badge: "Micro Precision",
              },
              {
                title: "Sukshma Nadi",
                tamil: "சூட்சும நாடி",
                desc: "Subtle spiritual root-cause analysis revealing unseen energetic blockages and soul remedies.",
                href: "/services/sukshma-nadi-astrology",
                badge: "Subtle Wisdom",
              },
            ].map((nadi, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 border border-[#D9AD67]/30 hover:border-[#D9AD67] shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#FAF6EE] text-[#B38840] border border-[#D9AD67]/40">
                      {nadi.badge}
                    </span>
                    <Sparkles className="w-3.5 h-3.5 text-[#D9AD67] group-hover:rotate-45 transition-transform" />
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#241D29] group-hover:text-[#B38840] transition-colors">
                    {nadi.title}
                  </h3>
                  <p className="text-xs text-[#B38840] font-medium mt-0.5 mb-2.5">
                    {nadi.tamil}
                  </p>
                  <p className="text-xs text-[#302B2B]/75 leading-relaxed">
                    {nadi.desc}
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-gray-100">
                  <Link
                    href={nadi.href}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#B38840] hover:text-[#241D29] transition-colors"
                  >
                    <span>Read Full Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* 16 Kandams Callout Banner */}
          <div className="mt-14 bg-gradient-to-r from-[#241D29] via-[#1A151E] to-[#241D29] rounded-3xl p-8 sm:p-10 border border-[#D9AD67]/40 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40">
                16 Sacred Life Chapters
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-3 text-white">
                The 16 Kandams of Nadi Astrology
              </h3>
              <p className="text-xs sm:text-sm text-[#ECE3D4]/85 leading-relaxed mt-2">
                Discover how each life domain—marriage (Kalyana), career (Thozhil), wealth (Dhanam),
                family, health, foreign travel, and karmic remedies (Shanti)—is systematically mapped
                across 16 dedicated chapters in our archives.
              </p>
            </div>
            <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Link
                href="/chapters"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
              >
                <span>Browse 16 Kandams</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/vaitheeswaran-koil"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white border border-[#D9AD67]/60 hover:bg-white/10 transition-colors"
              >
                <span>Vaitheeswaran Koil Guide</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* E. Sacred Heritage & Palm-Leaf Archives Gallery */}
      <section className="py-20 lg:py-28 bg-[#FAF6EE] relative overflow-hidden border-t border-[#D9AD67]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Sacred Visual Archives"
            title="Authentic Palm-Leaf & Heritage Gallery"
            tamilSubtitle="புனித ஓலைச்சுவடிகள் மற்றும் திருக்கோயில் காட்சிக் கூடம்"
            description="Explore original photographs of centuries-old palm-leaf manuscripts (Olaichuvadi), traditional reading chambers, Shaivite Aadheenam blessings, and the holy shrine of Vaitheeswaran Koil."
          />

          <div className="mt-10">
            <GalleryView
              items={galleryData}
              limit={6}
              showFilters={false}
              enableLightbox={true}
            />
          </div>

          <div className="mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-[#1A151E] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
            >
              <Images className="w-4 h-4" />
              <span>Explore All 12 Sacred Archives in Gallery</span>
            </Link>
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-white hover:bg-[#FAF6EE] border border-[#D9AD67]/40 transition-all shadow-sm"
            >
              <Calendar className="w-4 h-4 text-[#B38840]" />
              <span>Book In-Person or Video Reading</span>
            </Link>
          </div>
        </div>
      </section>

      {/* F. Why Choose Us Section */}
      <section className="py-20 lg:py-28 bg-[#241D29] text-white relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Integrity & Dedication"
            title="Why Consult Agasthiyar Nadi Online"
            tamilSubtitle="நம்பகத்தன்மை மற்றும் அர்ப்பணிப்பு"
            description="We stand apart by offering honest, respectful, and transparent consultations devoid of commercial pressure or unverified guarantees."
            dark
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUsFeatures.map((feature, idx) => {
              const IconComp = feature.icon;
              return (
                <div
                  key={idx}
                  className="bg-[#1A151E]/80 rounded-2xl p-6 sm:p-8 border border-[#D9AD67]/20 hover:border-[#D9AD67] transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-[#274A3B] text-[#D9AD67] flex items-center justify-center mb-5 border border-[#D9AD67]/30">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <h3 className="font-serif text-lg sm:text-xl font-bold text-white mb-2.5">
                      {feature.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#ECE3D4]/80 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* F. Heritage Feature Banner */}
      <section className="relative py-28 lg:py-36 bg-[#1A151E] overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/temple-tank.jpg"
            alt="Historical South Indian Temple Sacred Water Tank in Tamil Nadu"
            fill
            sizes="100vw"
            className="object-cover object-center brightness-60"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1A151E]/95 via-[#241D29]/75 to-[#1A151E]/90" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-widest bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Sacred Geography</span>
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Ancient Traditions, A Personal Journey
          </h2>

          <p className="mt-6 text-sm sm:text-base lg:text-lg text-[#ECE3D4] leading-relaxed max-w-2xl mx-auto">
            Rooted in the sacred temple soil of Vaitheeswaran Koil and preserved through
            disciplined generational dedication, our mission is to present Tamil Nadi
            astrology with scholarly reverence, compassionate guidance, and universal dignity.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/nadi-astrology"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-lg"
            >
              <span>Explore the Manuscript Tradition</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* G. Consultation Call to Action */}
      <section className="py-16 bg-[#274A3B] text-white border-y-2 border-[#D9AD67]/30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8 text-center lg:text-left">
            <div className="space-y-2 max-w-xl">
              <span className="text-xs uppercase tracking-widest text-[#EED49F] font-semibold">
                Online & In-Person Sessions
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Begin Your Consultation Journey
              </h3>
              <p className="text-xs sm:text-sm text-[#ECE3D4]/90 leading-relaxed">
                Connect with our coordination desk to discuss leaf search availability,
                receive thumbprint guidelines, or schedule your live session.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/book-consultation"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-lg"
              >
                <Calendar className="w-4 h-4" />
                <span>Book a Consultation</span>
              </Link>

              <a
                href={`https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
                  "Namaste. I am visiting Agasthiyar Nadi Online and would like to arrange a consultation."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#1B342A] hover:bg-[#241D29] border border-[#D9AD67]/40 transition-all shadow-md"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366]" />
                <span>Contact Us on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* H. Testimonials / Consultation Experience Section */}
      <section className="py-20 lg:py-28 bg-[#FAF6EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Seeker Reflections"
            title="The Consultation Experience"
            tamilSubtitle="ஆலோசனை அனுபவங்களும் பதிவுகளும்"
            description="Authentic reflections from seekers who engaged with our readers through online video sessions and in-person visits to Vaitheeswaran Koil."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9AD67]/30 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="text-[#D9AD67] text-3xl font-serif mb-3">“</div>
                  <p className="text-xs sm:text-sm text-[#302B2B]/90 italic leading-relaxed">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#D9AD67]/20">
                  <p className="font-serif font-bold text-sm text-[#241D29]">
                    {item.author}
                  </p>
                  <p className="text-xs text-[#B38840] font-medium">{item.location}</p>
                  <p className="text-[11px] text-[#302B2B]/60 mt-0.5">
                    {item.consultationType} ({item.year})
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-xs text-[#302B2B]/60 max-w-xl mx-auto">
              <em>Note:</em> We publish only genuine feedback with participant permission.
              Astrology readings are personal spiritual experiences and results vary for each
              individual.
            </p>
          </div>
        </div>
      </section>

      {/* I. Knowledge Centre Preview */}
      <section className="py-20 lg:py-28 bg-[#F7F0E5] border-t border-[#D9AD67]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Educational Insights"
            title="From the Knowledge Centre"
            tamilSubtitle="அறிவுக்களஞ்சியம் மற்றும் கட்டுரைகள்"
            description="Deepen your understanding of palm-leaf manuscript history, the 16 Kandams, thumbprint classifications, and traditional Siddha karma philosophy."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articlesData.slice(0, 3).map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/knowledge-centre"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
            >
              <BookOpen className="w-4 h-4" />
              <span>Browse All Articles in Knowledge Centre</span>
            </Link>
          </div>
        </div>
      </section>

      {/* J. FAQ Section */}
      <section className="py-20 lg:py-28 bg-[#FAF6EE] border-t border-[#D9AD67]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Clarity & Answers"
            title="Frequently Asked Questions"
            tamilSubtitle="அடிக்கடி கேட்கப்படும் கேள்விகள்"
            description="Honest, straightforward answers addressing the consultation process, leaf matching protocol, online appointments, and ethical commitments."
          />

          <FaqAccordion faqs={faqsData.slice(0, 7)} showCategoryFilter={false} />

          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#241D29] hover:text-[#B38840] transition-colors"
            >
              <span>View the complete FAQ repository</span>
              <ArrowRight className="w-4 h-4 text-[#D9AD67]" />
            </Link>
          </div>
        </div>
      </section>

      {/* K. Welcoming Final CTA */}
      <section className="py-16 bg-[#241D29] text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs uppercase tracking-widest text-[#D9AD67] font-semibold">
            Ancient Wisdom • A Timeless Journey
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold">
            Experience the Heritage of Agasthiyar Nadi Online
          </h2>
          <p className="text-xs sm:text-sm text-[#ECE3D4]/80 max-w-xl mx-auto leading-relaxed">
            Whether you reside in India or overseas, our experienced readers and bilingual
            translators look forward to welcoming you with cultural warmth and complete
            integrity.
          </p>
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/book-consultation"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Your Consultation</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs sm:text-sm font-semibold text-white/90 hover:text-white border border-white/20 hover:border-[#D9AD67] transition-all"
            >
              <span>Contact Consultation Desk</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
