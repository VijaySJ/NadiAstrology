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
    default: "Agasthiyar Nadi Online — Ancient Wisdom. A Timeless Journey.",
    template: "%s | Agasthiyar Nadi Online",
  },
  description: siteConfig.description,
  keywords: [
    "Agasthiyar Nadi Online",
    "Nadi Astrology consultation",
    "Tamil Nadi Astrology",
    "Agasthiyar Nadi Astrology",
    "Online Nadi Astrology consultation",
    "Traditional palm-leaf astrology",
    "Olaichuvadi reading",
    "Vaitheeswaran Koil Nadi",
  ],
  authors: [{ name: "Agasthiyar Nadi Online Heritage Desk" }],
  creator: "Agasthiyar Nadi Online",
  publisher: "Agasthiyar Nadi Online",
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
    siteName: siteConfig.name,
    title: "Agasthiyar Nadi Online — Ancient Palm-Leaf Astrology Consultations",
    description: siteConfig.description,
    images: [
      {
        url: `${siteConfig.url}/images/hero-temple.jpg`,
        width: 1200,
        height: 630,
        alt: "Agasthiyar Nadi Online Heritage Temple",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agasthiyar Nadi Online — Ancient Wisdom. A Timeless Journey.",
    description: siteConfig.description,
    images: [`${siteConfig.url}/images/hero-temple.jpg`],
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
