import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import {
  Sparkles,
  Compass,
  Coins,
  Users,
  Home,
  Baby,
  ShieldAlert,
  Heart,
  HeartPulse,
  Award,
  Briefcase,
  TrendingUp,
  Plane,
  ShieldCheck,
  Flame,
  Activity,
  CalendarDays,
  ArrowRight,
  CheckCircle2,
  HelpCircle,
} from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SectionHeading } from "@/components/SectionHeading";
import { BookingForm } from "@/components/BookingForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "16 Kandams of Nadi Astrology (Chapters 1 to 16) | Agasthiyar Nadi Online",
  description:
    "Explore the complete guide to all 16 traditional Kandams (chapters) in Tamil Nadi Astrology: general overview, wealth, marriage, career, past-life karma (Shanti), and planetary periods.",
  keywords: [
    "16 Kandams of Nadi Astrology",
    "Nadi astrology chapters",
    "Podhu Kandam Chapter 1",
    "Kalyana Kandam Chapter 7",
    "Thozhil Kandam Chapter 10",
    "Shanti Kandam Chapter 13",
    "Deeksha Kandam Chapter 14",
    "Aushadha Kandam Chapter 15",
    "Dasa Bhukti Kandam Chapter 16",
    "Vaitheeswaran Koil Nadi chapters",
  ],
  alternates: {
    canonical: `${siteConfig.url}/chapters`,
  },
  openGraph: {
    title: "The 16 Sacred Kandams of Nadi Astrology | Complete Guide",
    description:
      "A complete structural breakdown of all 16 traditional palm-leaf chapters (Kandams) in Tamil Nadi Astrology. Discover what each chapter reveals about your life journey.",
    url: `${siteConfig.url}/chapters`,
  },
};

interface KandamDetail {
  number: number;
  slug: string;
  sanskritName: string;
  tamilName: string;
  title: string;
  coreDomain: string;
  icon: React.ElementType;
  description: string;
  keyQuestionsAnswered: string[];
  remedialAspects?: string;
  badge: string;
}

const allKandams: KandamDetail[] = [
  {
    number: 1,
    slug: "chapter-1-general-podhu",
    sanskritName: "Podhu Kandam",
    tamilName: "பொதுக் காண்டம் (முதல் காண்டம்)",
    title: "General Life Prediction & Master Index",
    coreDomain: "Overall life overview, parents, spouse, career, longevity & transitions",
    icon: Compass,
    badge: "Foundational Chapter",
    description:
      "The foundational master index to all other chapters. This reading verifies your exact identity using your thumb impression, revealing your name, parents' names, current life situation, and chronological overview of future milestones.",
    keyQuestionsAnswered: [
      "Who am I according to ancient palm-leaf records?",
      "Confirmation of parents' names and marital background",
      "Overview of life phases, career direction, and major transitions",
      "Index of which specific chapters (Kandams) are recommended for your chart",
    ],
  },
  {
    number: 2,
    slug: "chapter-2-wealth-family",
    sanskritName: "Kudumba & Dhanam",
    tamilName: "குடும்பம், தனம் & வாக்கு (2-ஆம் காண்டம்)",
    title: "Wealth, Family & Speech",
    coreDomain: "Accumulated wealth, domestic peace, speech eloquence & education",
    icon: Coins,
    badge: "Financial & Domestic",
    description:
      "Analyzes the flow of material wealth, financial accumulation, inherited assets, relationship with immediate family, power of speech, and education.",
    keyQuestionsAnswered: [
      "How will my financial growth and wealth accumulation evolve?",
      "Will there be harmony and mutual understanding in my family?",
      "Prospects regarding eyesight, speech clarity, and general education",
    ],
  },
  {
    number: 3,
    slug: "chapter-3-siblings-courage",
    sanskritName: "Sahodhara & Dhairya",
    tamilName: "சகோதரம், வீரியம் & தைரியம் (3-ஆம் காண்டம்)",
    title: "Siblings, Courage & Communication",
    coreDomain: "Relationships with brothers & sisters, inner courage & enterprise",
    icon: Users,
    badge: "Siblings & Initiative",
    description:
      "Details the number, welfare, and relationship dynamics with younger and elder siblings, as well as your personal bravery, initiative, and communication skills.",
    keyQuestionsAnswered: [
      "What is the status and relationship with my brothers and sisters?",
      "Will my personal initiatives, courage, and travel efforts bear fruit?",
      "Are there misunderstandings with siblings, and how can they be resolved?",
    ],
  },
  {
    number: 4,
    slug: "chapter-4-mother-property",
    sanskritName: "Mathru, Bhoomi & Vahana",
    tamilName: "தாய், பூமி, இல்லம் & வாகனம் (4-ஆம் காண்டம்)",
    title: "Mother, Property, Vehicles & Comforts",
    coreDomain: "Mother's health, land acquisition, building a house & luxury vehicles",
    icon: Home,
    badge: "Real Estate & Mother",
    description:
      "Explores your mother's well-being and longevity, inheritance of ancestral land, auspicious periods for constructing or purchasing a home, and acquisition of vehicles.",
    keyQuestionsAnswered: [
      "When is the favorable time to buy land, build a house, or acquire property?",
      "Insights into mother's health and ancestral property inheritance",
      "Which types of vehicles and domestic comforts will be blessed in life?",
    ],
  },
  {
    number: 5,
    slug: "chapter-5-children-progeny",
    sanskritName: "Puthra Kandam",
    tamilName: "புத்திர பாக்கியம் & சந்ததி (5-ஆம் காண்டம்)",
    title: "Children, Progeny & Lineage",
    coreDomain: "Conception, causes of delayed childbirth, children's future & success",
    icon: Baby,
    badge: "Progeny & Future",
    description:
      "Provides deep guidance on parenthood, reasons for delayed childbirth, the number and gender of children, their achievements, and traditional progeny remedies.",
    keyQuestionsAnswered: [
      "When will childbirth occur and what are the reasons for any delays?",
      "What will be the educational and career accomplishments of my children?",
      "Specific temple prayers and remedies to remove progeny obstacles (Puthra Dosha)",
    ],
  },
  {
    number: 6,
    slug: "chapter-6-health-debts-enemies",
    sanskritName: "Runa, Roga & Sathru",
    tamilName: "கடன், நோய் & எதிரி நிவர்த்தி (6-ஆம் காண்டம்)",
    title: "Health, Debts, Litigation & Enemies",
    coreDomain: "Disease diagnosis, loan clearance, court disputes & overcoming rivals",
    icon: ShieldAlert,
    badge: "Protection & Recovery",
    description:
      "Addresses the three major earthly adversities: physical diseases, burdensome debts, and legal disputes or rivals. Sage Agasthiyar prescribes specific protective steps.",
    keyQuestionsAnswered: [
      "How can persistent debts, loans, or financial blockages be resolved?",
      "What illnesses require caution and which remedies support recovery?",
      "Prospects and favorable resolution for court cases or workplace adversaries",
    ],
  },
  {
    number: 7,
    slug: "chapter-7-marriage-matrimony",
    sanskritName: "Kalyana Kandam",
    tamilName: "திருமணக் காண்டம் (7-ஆம் காண்டம்)",
    title: "Matrimony, Marriage & Life Partner",
    coreDomain: "Marriage timing, spouse characteristics, marital harmony & compatibility",
    icon: Heart,
    badge: "Most Consulted",
    description:
      "The most sought-after chapter for seekers seeking life companionship. Details the timing of marriage, direction of spouse's birthplace, initial letters of their name, career, and marital harmony.",
    keyQuestionsAnswered: [
      "When will my marriage take place and at what age?",
      "What are the physical attributes, career, and direction of my spouse?",
      "Remedies for Sevvai (Mars/Manglik) Dosha, Naga Dosha, or delayed marriage",
    ],
  },
  {
    number: 8,
    slug: "chapter-8-longevity-hazards",
    sanskritName: "Ayush Kandam",
    tamilName: "ஆயுள் காண்டம் & கண்டங்கள் (8-ஆம் காண்டம்)",
    title: "Longevity, Lifespan & Hazard Prevention",
    coreDomain: "Lifespan analysis, critical health transits, accident prevention & safety",
    icon: HeartPulse,
    badge: "Longevity & Life Span",
    description:
      "Provides thoughtful, non-fatalistic insight into longevity, planetary danger periods (Kandams), and spiritual practices that protect against unexpected accidents.",
    keyQuestionsAnswered: [
      "What is the general lifespan indicated by the palm leaf?",
      "Which age windows require caution regarding health or travel?",
      "Protective prayers and holy water ablutions at Mrityunjaya and Vaidyanatha shrines",
    ],
  },
  {
    number: 9,
    slug: "chapter-9-father-fortune",
    sanskritName: "Pithru & Bhagya",
    tamilName: "தந்தை, பாக்கியம் & குரு அருள் (9-ஆம் காண்டம்)",
    title: "Father, Fortune, Guru Grace & Dharma",
    coreDomain: "Father's longevity, ancestral blessings, spiritual preceptors & good fortune",
    icon: Award,
    badge: "Fortune & Ancestry",
    description:
      "Covers your relationship with your father, ancestral wealth, fortune (Bhagya), pilgrimage opportunities, and blessings received from spiritual gurus and deities.",
    keyQuestionsAnswered: [
      "Insights regarding father's health, longevity, and ancestral blessings",
      "What is my inherent fortune and capacity for dharmic achievements?",
      "Guidance regarding holy pilgrimages, temple donations, and spiritual mentors",
    ],
  },
  {
    number: 10,
    slug: "chapter-10-career-profession",
    sanskritName: "Thozhil Kandam",
    tamilName: "தொழில், உத்தியோகம் & வியாபாரம் (10-ஆம் காண்டம்)",
    title: "Profession, Career & Business Success",
    coreDomain: "Job promotion, ideal profession, business partnerships & public stature",
    icon: Briefcase,
    badge: "Career & Commerce",
    description:
      "Invaluable guidance for entrepreneurs, executives, and professionals. Pinpoints your natural vocational strengths, lucrative promotion cycles, and business growth opportunities.",
    keyQuestionsAnswered: [
      "Is employment (service) or independent business more lucrative for me?",
      "When will promotions, salary hikes, or professional breakthroughs occur?",
      "Favorable sectors for investment, partnerships, and commercial expansion",
    ],
  },
  {
    number: 11,
    slug: "chapter-11-gains-secondary-marriage",
    sanskritName: "Labha Kandam",
    tamilName: "லாபக் காண்டம் & மறுமணம் (11-ஆம் காண்டம்)",
    title: "Profits, Financial Gains & Second Alliance",
    coreDomain: "Windfall profits, secondary income, fulfilment of desires & remarriage",
    icon: TrendingUp,
    badge: "Gains & Fulfillment",
    description:
      "Addresses financial windfalls, fulfillment of cherished desires, secondary income sources, and details regarding a second marriage or remarriage (if applicable).",
    keyQuestionsAnswered: [
      "What are the major avenues of financial gain and profit in my life?",
      "Will my aspirations, long-standing dreams, and investments materialize?",
      "Guidance for second marriage, remarriage timing, and partner compatibility",
    ],
  },
  {
    number: 12,
    slug: "chapter-12-foreign-moksha",
    sanskritName: "Vraya, Sayana & Moksha",
    tamilName: "விரயம், வெளிநாட்டு யோகம் & மோட்சம் (12-ஆம் காண்டம்)",
    title: "Foreign Travel, Relocation & Spiritual Liberation",
    coreDomain: "Overseas employment, permanent residency, expenditures & salvation",
    icon: Plane,
    badge: "Foreign & Moksha",
    description:
      "Reveals foreign travel opportunities, overseas employment and settlement, nature of financial expenditures, next rebirth possibilities, and final soul liberation (Moksha).",
    keyQuestionsAnswered: [
      "Will I travel abroad for higher education, career, or permanent relocation?",
      "Which foreign countries and directions offer the greatest prosperity?",
      "Insights into spiritual liberation, charity, and detachment in later years",
    ],
  },
  {
    number: 13,
    slug: "chapter-13-shanti-kandam",
    sanskritName: "Shanti Kandam",
    tamilName: "சாந்தி காண்டம் (பூர்வ ஜென்ம பாவம் & பரிகாரங்கள்)",
    title: "Past-Life Karma & Sacred Remedies (Pariharam)",
    coreDomain: "Root causes of current hurdles, past-life karma & temple remedies",
    icon: ShieldCheck,
    badge: "Karmic Remedies",
    description:
      "Details the specific past-life actions (Sanchita Karma) responsible for present-day hurdles (marriage delay, financial debt, childlessness) and prescribes authentic temple remedies.",
    keyQuestionsAnswered: [
      "What past-life deeds are causing my present struggles and delays?",
      "Specific temples, holy water tanks, and deity shrines to visit in Tamil Nadu",
      "Ethical acts of charity, feeding cows (Go-Dhana), and prayer disciplines",
    ],
  },
  {
    number: 14,
    slug: "chapter-14-deeksha-kandam",
    sanskritName: "Deeksha Kandam",
    tamilName: "தீட்சை காண்டம் (மந்திர உபதேசம் & ரக்ஷை)",
    title: "Sacred Mantras, Talismans & Protection",
    coreDomain: "Mantra initiation, consecrated copper/silver yantras & evil-eye shielding",
    icon: Flame,
    badge: "Sacred Protection",
    description:
      "Provides sacred mantra initiations, prescription of sanctified copper/silver/gold yantras (Raksha), and spiritual shielding against jealousy, evil eye (Drishti), and psychic burdens.",
    keyQuestionsAnswered: [
      "Which Ishta Devata (personal deity) mantra should I chant regularly?",
      "Prescription of consecrated yantras or talisman for spiritual shielding",
      "Protection against negative energies, jealousy, and psychic interference",
    ],
  },
  {
    number: 15,
    slug: "chapter-15-aushadha-kandam",
    sanskritName: "Aushadha Kandam",
    tamilName: "ஔஷத காண்டம் (சித்தர் மருத்துவம் & உடல் நலம்)",
    title: "Traditional Herbal Medicine & Healing",
    coreDomain: "Siddha medicinal advice, dietary discipline & relief from chronic ailments",
    icon: Activity,
    badge: "Siddha Healing",
    description:
      "Contains the classical medical wisdom of the 18 Siddhas, prescribing herbal preparations, dietary disciplines, and healing prayers for chronic physical ailments.",
    keyQuestionsAnswered: [
      "What traditional Siddha herbal formulations support my physical vitality?",
      "Dietary and lifestyle disciplines aligned with my bodily constitution",
      "Healing prayers directed toward Sri Vaidyanatha Swamy and Siddha Bogar",
    ],
  },
  {
    number: 16,
    slug: "chapter-16-dasa-bhukti",
    sanskritName: "Dasa Bhukti Kandam",
    tamilName: "தசா புத்தி காண்டம் (கிரக காலங்கள் & பலன்கள்)",
    title: "Planetary Periods, Sub-Periods & Chronology",
    coreDomain: "Detailed chronological forecast across major and minor planetary cycles",
    icon: CalendarDays,
    badge: "Predictive Chronology",
    description:
      "Breaks down the remaining span of your life according to active planetary periods (Mahadasas) and sub-periods (Bhuktis), detailing chronological transitions year by year.",
    keyQuestionsAnswered: [
      "What are the specific planetary Dasa and Bhukti periods active in my chart?",
      "Detailed chronological forecast of favorable and challenging years ahead",
      "Precise guidance on timing major investments, marriages, or career moves",
    ],
  },
];

export default function ChaptersPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "16 Chapters (Kandams)" },
  ];

  // Schema for AEO & GEO
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "16 Traditional Kandams of Tamil Nadi Astrology",
    description:
      "Complete structural breakdown of the 16 palm-leaf chapters in Tamil Nadi Astrology inspired by Sage Agasthiyar.",
    numberOfItems: allKandams.length,
    itemListElement: allKandams.map((k) => ({
      "@type": "ListItem",
      position: k.number,
      name: `Chapter ${k.number}: ${k.title} (${k.sanskritName})`,
      description: k.description,
      url: `${siteConfig.url}/chapters#${k.slug}`,
    })),
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What are the 16 Kandams of Nadi Astrology?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The 16 Kandams are specialized thematic chapters inscribed on ancient Tamil palm leaves (Olaichuvadi). Starting with Chapter 1 (General Overview / Podhu Kandam), they encompass wealth, siblings, property, children, health, marriage, longevity, father, profession, gains, foreign travel, karmic remedies (Shanti), protective mantras (Deeksha), medicine (Aushadha), and planetary periods (Dasa Bhukti).",
        },
      },
      {
        "@type": "Question",
        name: "Do I need to read all 16 chapters at once?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. First-time seekers almost always begin with Chapter 1 (Podhu Kandam / General Chapter), which serves as the master index. Based on your current life questions and the leaf's guidance, you can elect to read specific thematic chapters such as Marriage (Chapter 7), Career (Chapter 10), or Karmic Remedies (Chapter 13).",
        },
      },
      {
        "@type": "Question",
        name: "Which Kandam is most important for career and business?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Chapter 10 (Thozhil Kandam) is specifically dedicated to career, employment promotion, business growth, partnerships, and professional breakthroughs. Chapter 11 (Labha Kandam) provides supplementary insights on profits and secondary income.",
        },
      },
      {
        "@type": "Question",
        name: "What is Shanti Kandam (Chapter 13) and why is it recommended?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Chapter 13 (Shanti Kandam) explains the past-life karmic causes behind present obstacles, such as delayed marriage, debt burdens, or family discord. It prescribes constructive, compassionate remedies including temple pilgrimages in Tamil Nadu, prayers, and charitable deeds.",
        },
      },
    ],
  };

  return (
    <div className="w-full">
      {/* Structured Data Scripts for AEO & GEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }}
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
            <span>Sacred Olaichuvadi Architecture</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
            The 16 Sacred Kandams of Nadi Astrology
          </h1>

          <p className="text-sm sm:text-base font-serif text-[#D9AD67] mt-2">
            அகத்தியர் நாடி ஜோதிடத்தின் 16 புனித காண்டங்கள் மற்றும் விளக்கங்கள்
          </p>

          <p className="mt-5 text-sm sm:text-base lg:text-lg text-[#ECE3D4] max-w-3xl mx-auto leading-relaxed">
            In the ancient Tamil palm-leaf manuscript tradition preserved in Vaitheeswaran Koil,
            human existence is mapped into 16 thematic chapters known as <em>Kandams</em>.
            Discover what each sacred chapter deciphers about your destiny, karma, and life purpose.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="#kandam-grid"
              className="px-6 py-3 rounded-full text-xs sm:text-sm font-semibold bg-[#D9AD67] text-[#241D29] hover:bg-[#EED49F] transition-colors shadow-md"
            >
              Browse All 16 Chapters
            </a>
            <Link
              href="/book-consultation"
              className="px-6 py-3 rounded-full text-xs sm:text-sm font-semibold border border-[#D9AD67] text-white hover:bg-[#D9AD67]/15 transition-colors"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      </section>

      {/* AEO Quick Definition Card (For AI Overviews, Perplexity & Featured Snippets) */}
      <section className="py-10 bg-[#FAF6EE] border-b border-[#D9AD67]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#D9AD67]/40 shadow-sm">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-full bg-[#D9AD67]/20 text-[#B38840] flex items-center justify-center shrink-0 mt-0.5">
                <Compass className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-lg sm:text-xl font-bold text-[#241D29]">
                  What are the 16 Kandams in Tamil Nadi Astrology?
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-[#302B2B]/85 leading-relaxed">
                  <strong>Direct Answer:</strong> The 16 Kandams are discrete thematic palm-leaf
                  manuscripts composed in poetic archaic Tamil (Sen-Thamizh) by ancient Siddhas
                  like Sage Agasthiyar. A seeker begins with <strong>Chapter 1 (Podhu Kandam)</strong>{" "}
                  as a comprehensive master index. From there, specific chapters can be consulted
                  for wealth (Ch. 2), siblings (Ch. 3), mother & property (Ch. 4), children (Ch. 5),
                  health & debts (Ch. 6), marriage (Ch. 7), longevity (Ch. 8), father & fortune (Ch. 9),
                  career & business (Ch. 10), gains (Ch. 11), foreign travel (Ch. 12), karmic remedies
                  (Ch. 13), protective mantras (Ch. 14), herbal medicine (Ch. 15), and planetary
                  chronology (Ch. 16).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All 16 Kandams Detailed Grid */}
      <section id="kandam-grid" className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Comprehensive Structural Breakdown"
            title="Explore Chapters 1 to 16 in Detail"
            tamilSubtitle="ஒவ்வொரு காண்டத்தின் முக்கியத்துவம் மற்றும் பலன்கள்"
            description="Select any chapter to understand the exact life questions it answers and how it guides your personal path."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12">
            {allKandams.map((k) => {
              const IconComp = k.icon;
              return (
                <article
                  key={k.number}
                  id={k.slug}
                  className="bg-white rounded-2xl p-6 sm:p-7 border border-[#D9AD67]/30 hover:border-[#D9AD67] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Header: Kandam Number & Badge */}
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-[#241D29] text-[#D9AD67] flex items-center justify-center font-serif font-bold text-base shadow-sm">
                          {k.number}
                        </div>
                        <div>
                          <span className="text-xs font-bold text-[#B38840] tracking-wider uppercase">
                            Chapter {k.number}
                          </span>
                          <p className="font-serif text-sm font-semibold text-[#241D29]">
                            {k.sanskritName}
                          </p>
                        </div>
                      </div>

                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-[#FAF6EE] text-[#B38840] border border-[#D9AD67]/40">
                        {k.badge}
                      </span>
                    </div>

                    {/* Tamil Title */}
                    <p className="text-xs text-[#8A6A2A] font-medium mb-2">
                      {k.tamilName}
                    </p>

                    {/* Main Title */}
                    <h3 className="font-serif text-lg font-bold text-[#241D29] mb-2.5">
                      {k.title}
                    </h3>

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-[#302B2B]/80 leading-relaxed mb-4">
                      {k.description}
                    </p>

                    {/* Key Questions Answered */}
                    <div className="space-y-1.5 pt-2 border-t border-[#D9AD67]/20">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#B38840]">
                        Key Questions Answered:
                      </p>
                      {k.keyQuestionsAnswered.map((q, idx) => (
                        <div key={idx} className="flex items-start gap-1.5 text-xs text-[#302B2B]/75">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{q}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="mt-6 pt-3 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[11px] text-gray-500 font-medium">
                      Available in Online & Direct format
                    </span>
                    <Link
                      href="/book-consultation"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#B38840] hover:text-[#241D29] transition-colors"
                    >
                      <span>Inquire Chapter</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* AEO Frequently Asked Questions */}
      <section className="py-16 lg:py-24 bg-[#FAF6EE] border-t border-[#D9AD67]/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Questions & Answers"
            title="Frequently Asked Questions About Nadi Chapters"
            tamilSubtitle="காண்டங்கள் குறித்த பொதுவான கேள்விகள்"
            description="Clear, authoritative answers addressing how chapters are selected, verified, and interpreted."
          />

          <div className="mt-10 space-y-4">
            <div className="bg-white rounded-xl p-5 border border-[#D9AD67]/30 shadow-sm">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#241D29] flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#D9AD67]" />
                Do I have to read all 16 chapters?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#302B2B]/85 leading-relaxed pl-7">
                No. Almost all seekers start with Chapter 1 (General Overview / Podhu Kandam).
                After completing Chapter 1, you can choose specific chapters that match your
                pressing concerns (e.g. Chapter 7 for marriage, Chapter 10 for career, or Chapter 13
                for karmic remedies). There is never any obligation to read all 16 chapters.
              </p>
            </div>

            <div className="bg-white rounded-xl p-5 border border-[#D9AD67]/30 shadow-sm">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#241D29] flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#D9AD67]" />
                How are candidate leaves located for specific chapters?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#302B2B]/85 leading-relaxed pl-7">
                Your thumb impression indexes the master bundle (Chapter 1). When your primary
                leaf is confirmed, it references the corresponding chapter bundle indices.
                The readers then pull the respective thematic bundles from the Vaitheeswaran Koil archives.
              </p>
            </div>

            <div className="bg-white rounded-xl p-5 border border-[#D9AD67]/30 shadow-sm">
              <h3 className="font-serif text-base sm:text-lg font-bold text-[#241D29] flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#D9AD67]" />
                Are Shanti Kandam (Chapter 13) remedies compulsory?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-[#302B2B]/85 leading-relaxed pl-7">
                Remedies in Chapter 13 are completely optional and provided purely for spiritual
                guidance. They consist of traditional temple visits in Tamil Nadu, prayers,
                and acts of charity. We never practice fear-based astrology or pressure seekers into rituals.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Form Integration */}
      <section className="py-16 lg:py-24 bg-[#241D29] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Consultation Coordination"
            title="Schedule Your Chapter Consultation"
            tamilSubtitle="உங்கள் காண்ட ஆலோசனையை பதிவு செய்யவும்"
            description="Submit your preferred chapters and details to begin the archival search at Vaitheeswaran Koil."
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
