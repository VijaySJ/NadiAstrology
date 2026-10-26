export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  tamilTitle?: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  kandamNumber?: string;
  traditionalSignificance: string;
  consultationFormat: string[];
  keyHighlights: string[];
  chaptersCovered: string[];
  faqs?: Array<{ question: string; answer: string }>;
}

export interface ArticleItem {
  slug: string;
  title: string;
  tamilTitle?: string;
  category: "Heritage & History" | "Consultation Guide" | "Philosophy & Karma" | "Manuscript Science";
  excerpt: string;
  content: string[];
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  keywords: string[];
  author: {
    name: string;
    role: string;
  };
  keyTakeaways: string[];
  coverImage?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: "General" | "Consultation Process" | "Online Services" | "Philosophy & Ethics" | "Privacy & Booking";
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  location: string;
  consultationType: string;
  year: string;
  isVerified: boolean;
  editorialNote?: string;
}

export interface ConsultationStep {
  stepNumber: number;
  title: string;
  shortTitle: string;
  description: string;
  actionRequired: string;
  duration?: string;
}

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  preferredContact: "whatsapp" | "phone" | "email";
  consultationType:
    | "personalized-nadi-reading"
    | "life-guidance"
    | "karma-insights"
    | "traditional-remedies"
    | "spiritual-guidance"
    | "online-consultation";
  preferredDate?: string;
  timeZone: string;
  genderForThumbprint?: "male" | "female" | "other";
  message?: string;
  consent: boolean;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?: T;
  errors?: Record<string, string[]>;
}

export interface GalleryItem {
  id: string;
  title: string;
  tamilTitle?: string;
  category: "Consultation" | "Sacred Traditions" | "Palm-Leaf Archives" | "Temples & Holy Sites";
  image: string;
  description: string;
  featured?: boolean;
  aspect?: "wide" | "tall" | "standard";
  year?: string;
}
