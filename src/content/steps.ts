import { ConsultationStep } from "@/types";

export const consultationSteps: ConsultationStep[] = [
  {
    stepNumber: 1,
    shortTitle: "Initial Contact",
    title: "Connect with Our Consultation Team",
    description:
      "Reach out via our online inquiry form or official WhatsApp coordination desk. Share your general consultation preference (online video session or in-person visit) and your preferred language (English or Tamil).",
    actionRequired: "Submit the brief inquiry form with your name, contact details, and location.",
    duration: "Day 1 (Within a few hours)",
  },
  {
    stepNumber: 2,
    shortTitle: "Choose Chapters",
    title: "Select Consultation Format & Chapters",
    description:
      "Our coordinator explains the structure of the reading. First-time seekers start with the foundational General Chapter (Chapter 1 / Podhu Kandam). You may also elect specific thematic chapters (career, marriage, karmic insights).",
    actionRequired: "Review the consultation details and confirm your preferred appointment timing.",
    duration: "Prior to scheduling",
  },
  {
    stepNumber: 3,
    shortTitle: "Thumbprint Capture",
    title: "Provide Your Thumb Impression",
    description:
      "Follow our simple guide to make three clear impressions on white paper using an ink pad (right thumb for gentlemen, left thumb for ladies). Submit a clear, well-lit photograph electronically.",
    actionRequired: "Send a focused photograph of your thumb impression via WhatsApp or secure portal.",
    duration: "5–10 minutes to prepare",
  },
  {
    stepNumber: 4,
    shortTitle: "Leaf Archival Search",
    title: "Bundle Search & Preparation",
    description:
      "Our archival readers in Vaitheeswaran Koil classify your impression's dermatoglyphic patterns and search the physical manuscript bundles (Kattus). You receive confirmation once prospective candidate bundles are retrieved.",
    actionRequired: "Awaiting archival search results; no action required from your side.",
    duration: "Typically 24 to 48 hours",
  },
  {
    stepNumber: 5,
    shortTitle: "Live Reading Session",
    title: "Interactive Verification & Complete Reading",
    description:
      "Join the scheduled video or in-person session. The reader conducts the objective yes/no verification questions. Once your unique leaf is confirmed, the verses are recited, translated, and thoroughly discussed.",
    actionRequired: "Answer verification questions with strict 'Yes' or 'No', then listen to the detailed reading.",
    duration: "60 to 90 minutes",
  },
];
