export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  url: string;
  ogImage: string;
  contact: {
    phone: string;
    phoneDisplay: string;
    whatsapp: string;
    whatsappDisplay: string;
    email: string;
    location: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    businessHours: string;
    timeZone: string;
  };
  social: {
    gmail: string;
    facebook: string;
    instagram: string;
    youtube: string;
  };
  heritage: {
    tradition: string;
    lineage: string;
    centreOfOrigin: string;
    manuscriptLanguage: string;
  };
  links: {
    home: string;
    about: string;
    nadiAstrology: string;
    howItWorks: string;
    services: string;
    knowledgeCentre: string;
    faq: string;
    contact: string;
    bookConsultation: string;
    privacyPolicy: string;
    termsAndConditions: string;
    cancellationRefundPolicy: string;
    disclaimer: string;
  };
}

export const siteConfig: SiteConfig = {
  name: "Agasthiyar Nadi Online",
  tagline: "Ancient Wisdom. A Timeless Journey.",
  description:
    "Authentic Tamil Nadi Astrology consultations inspired by the ancient palm-leaf manuscript tradition of Sage Agasthiyar. Experience respectful, confidential, and personalized guidance online and in-person.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://agasthiyarnadionline.com",
  ogImage: "/images/hero-temple.jpg",
  contact: {
    phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+91 93602 59699",
    phoneDisplay: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+91 93602 59699",
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919360259699",
    whatsappDisplay: "+91 93602 59699",
    email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "agasthiyarnadionline@gmail.com",
    location: "Vaitheeswaran Koil & Chennai, Tamil Nadu, India",
    addressLine1: "Heritage Consultation Centre",
    addressLine2: "Near Sri Vaidyanatha Swamy Temple",
    city: "Vaitheeswaran Koil",
    state: "Tamil Nadu",
    country: "India",
    postalCode: "609117",
    businessHours: "Monday to Sunday: 09:00 AM – 07:00 PM IST",
    timeZone: "Asia/Kolkata (IST, UTC+05:30)",
  },
  social: {
    gmail: "agasthiyarnadionline@gmail.com",
    facebook: "https://www.facebook.com/agsthiyar.nadi/",
    instagram: "https://www.instagram.com/agasthiyarnadionline/",
    youtube: "https://youtube.com/@agasthiyarnadionline?si=wYrV8wHSDOgdHvJb",
  },
  heritage: {
    tradition: "Agathiya Mahasiva Sukshma Nadi",
    lineage: "Saptarishi & Sage Agasthiyar Tradition",
    centreOfOrigin: "Vaitheeswaran Koil, Tamil Nadu",
    manuscriptLanguage: "Poetic Ancient Tamil (Sen-Thamizh) & Grantha Script",
  },
  links: {
    home: "/",
    about: "/about",
    nadiAstrology: "/nadi-astrology",
    howItWorks: "/how-it-works",
    services: "/services",
    knowledgeCentre: "/knowledge-centre",
    faq: "/faq",
    contact: "/contact",
    bookConsultation: "/book-consultation",
    privacyPolicy: "/privacy-policy",
    termsAndConditions: "/terms-and-conditions",
    cancellationRefundPolicy: "/cancellation-refund-policy",
    disclaimer: "/disclaimer",
  },
};
