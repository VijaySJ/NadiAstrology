import { z } from "zod";

export const bookingFormSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Please provide your full legal or preferred name (at least 2 characters)." })
    .max(100, { message: "Name must not exceed 100 characters." }),
  email: z
    .string()
    .email({ message: "Please provide a valid email address for consultation updates." }),
  phone: z
    .string()
    .min(7, { message: "Please provide a valid phone number with country code." })
    .max(20, { message: "Phone number is too long." }),
  preferredContact: z.enum(["whatsapp", "phone", "email"], {
    message: "Please choose your preferred communication channel.",
  }),
  consultationType: z.enum(
    [
      "personalized-nadi-reading",
      "life-guidance",
      "karma-insights",
      "traditional-remedies",
      "spiritual-guidance",
      "online-consultation",
    ],
    {
      message: "Please select a consultation category.",
    }
  ),
  preferredDate: z.string().optional(),
  timeZone: z.string().min(2, { message: "Please indicate your city or time zone." }),
  genderForThumbprint: z.enum(["male", "female", "other"]).optional(),
  message: z
    .string()
    .max(1000, { message: "Message cannot exceed 1000 characters." })
    .optional(),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "You must acknowledge the traditional nature of the consultation and privacy terms.",
    }),
  }),
});

export type BookingFormInput = z.infer<typeof bookingFormSchema>;

export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Name must be at least 2 characters." })
    .max(100),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(7, { message: "Please enter a valid phone number." }).optional(),
  subject: z
    .string()
    .min(3, { message: "Subject must be at least 3 characters." })
    .max(150),
  message: z
    .string()
    .min(10, { message: "Please enter your message (at least 10 characters)." })
    .max(2000),
  consent: z.literal(true, {
    errorMap: () => ({
      message: "Please consent to our privacy policy so we can reply to your inquiry.",
    }),
  }),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;
