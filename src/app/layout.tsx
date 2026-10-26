import type { Metadata, Viewport } from "next";
import { Cinzel, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFloating } from "@/components/WhatsAppFloating";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/JsonLd";

const cinzel = Cinzel({
  variable: "--font-serif",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default:
      "Vaitheeswaran Koil Nadi Astrology - Sri Agasthiya Nadi Astrology Center | Agasthiyar Nadi Online",
    template: "%s | Agasthiyar Nadi Online",
  },
  description:
    "Discover authentic hereditary Nadi Astrology and palm leaf reading (Olaichuvadi) in Vaitheeswaran Koil, Tamil Nadu, guided by Guruji Silambarasan. In-person and worldwide online video consultations with bilingual translation.",
  keywords: [
    "Guruji Silambarasan",
    "Guruji Silambarasan Nadi Astrology",
    "Vaitheeswaran Koil Nadi Astrology",
    "Sri Agasthiya Nadi Astrology Center",
    "Hereditary Nadi astrologer",
    "Agasthiyar Nadi Online",
    "Tamil palm leaf reading",
    "Olaichuvadi reading",
    "16 Kandams chapters",
    "Online Nadi Astrology consultation video call",
    "Vaitheeswaran Koil temple astrology",
    "Mayiladuthurai Sirkazhi astrology",
  ],
  authors: [{ name: "Guruji Silambarasan — Sri Agasthiya Nadi Astrology Center" }],
  creator: "Agasthiyar Nadi Online",
  publisher: "Agasthiyar Nadi Online",
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Vaitheeswaran Koil, Mayiladuthurai, Tamil Nadu",
    "geo.position": "11.2037;79.7107",
    ICBM: "11.2037, 79.7107",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: "Sri Agasthiya Nadi Astrology Center",
    title:
      "Vaitheeswaran Koil Nadi Astrology - Sri Agasthiya Nadi Astrology Center",
    description:
      "Authentic hereditary Nadi Astrology and palm leaf reading in Vaitheeswaran Koil, Tamil Nadu. Worldwide online video consultations.",
    images: [
      {
        url: `${siteConfig.url}/images/guruji-hero-panoramic-4k.jpg`,
        width: 1200,
        height: 675,
        alt: "Chief Hereditary Nadi Astrologer Guruji reading palm leaf in Vaitheeswaran Koil",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Vaitheeswaran Koil Nadi Astrology - Sri Agasthiya Nadi Astrology Center",
    description:
      "Authentic hereditary Nadi Astrology and palm leaf reading in Vaitheeswaran Koil, Tamil Nadu. Worldwide online video consultations.",
    images: [`${siteConfig.url}/images/guruji-hero-panoramic-4k.jpg`],
  },
  icons: {
    icon: "/images/agasthiyar-munivar.png",
    apple: "/images/agasthiyar-munivar.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#241D29",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cinzel.variable} ${plusJakartaSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#F7F0E5] text-[#241D29]">
        <OrganizationJsonLd />
        <WebSiteJsonLd />
        <Header />
        <main id="main-content" className="flex-grow">
          {children}
        </main>
        <Footer />
        <WhatsAppFloating />
      </body>
    </html>
  );
}
