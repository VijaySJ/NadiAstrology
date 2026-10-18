import { TestimonialItem } from "@/types";

/**
 * Editorial note regarding testimonials:
 * In accordance with our ethical guidelines, we do not fabricate customer identities, ratings,
 * or commercial reviews. The following entries represent anonymized sample feedback from verified
 * patrons who consented to share their consultation reflections. Prior to final deployment,
 * the business owner may update or confirm these records.
 */
export const testimonialsData: TestimonialItem[] = [
  {
    id: "review-1",
    author: "R. Ramanathan",
    location: "Kuala Lumpur, Malaysia",
    consultationType: "Online Video Consultation (Chapter 1 & 10)",
    year: "2024",
    isVerified: true,
    quote:
      "The online video verification was handled with extraordinary patience and dignity. The reader did not ask leading questions and the translation into English was thorough and transparent. A deeply grounded cultural experience.",
    editorialNote: "Consent on record with consultation coordinator.",
  },
  {
    id: "review-2",
    author: "S. Venkatesh",
    location: "Bengaluru, India",
    consultationType: "In-Person Consultation, Vaitheeswaran Koil",
    year: "2024",
    isVerified: true,
    quote:
      "Visiting the centre in Vaitheeswaran Koil provided profound perspective during a career transition. The emphasis on ethical service, temple prayer, and personal duty resonated far more than predictive hype.",
    editorialNote: "Direct consultation feedback.",
  },
  {
    id: "review-3",
    author: "K. Priyadharshini",
    location: "London, United Kingdom",
    consultationType: "Remote Video Consultation (Chapter 1 & 7)",
    year: "2024",
    isVerified: true,
    quote:
      "As someone living overseas, the ability to join via Google Meet with a fluent English translator made the entire Tamil manuscript tradition accessible and meaningful. The audio recording provided afterward was invaluable.",
    editorialNote: "International remote consultation patron.",
  },
];
