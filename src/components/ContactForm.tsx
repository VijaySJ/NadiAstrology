"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { contactFormSchema, ContactFormInput } from "@/lib/validations";
import { siteConfig } from "@/lib/config";

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
      consent: true,
    },
  });

  const onSubmit = async (data: ContactFormInput) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setErrorMessage(result.message || "Failed to send message. Please try again.");
        setIsSubmitting(false);
        return;
      }

      setSubmissionSuccess(true);
      reset();
    } catch (err) {
      console.error("Contact submit error:", err);
      setErrorMessage("Network error. Please try again or message us on WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full bg-[#FAF6EE] rounded-2xl shadow-lg border border-[#D9AD67]/30 p-6 sm:p-8">
      <div className="mb-6">
        <h3 className="font-serif text-2xl font-bold text-[#241D29]">
          Send an Inquiry
        </h3>
        <p className="text-xs sm:text-sm text-[#302B2B]/80 mt-1">
          Have a question about manuscript verification, travel to Vaitheeswaran Koil,
          or scheduling? We are here to assist.
        </p>
      </div>

      {submissionSuccess ? (
        <div className="bg-[#274A3B]/10 border border-[#274A3B] rounded-xl p-6 text-center space-y-3">
          <CheckCircle2 className="w-8 h-8 text-[#274A3B] mx-auto" />
          <h4 className="font-serif text-lg font-bold text-[#1B342A]">
            Message Received
          </h4>
          <p className="text-xs sm:text-sm text-[#302B2B]">
            Thank you for reaching out. A coordinator will review your inquiry and
            respond via email or phone shortly.
          </p>
          <button
            type="button"
            onClick={() => setSubmissionSuccess(false)}
            className="mt-2 px-4 py-2 text-xs font-semibold rounded-lg bg-[#241D29] text-white hover:bg-[#322A3A]"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {errorMessage && (
            <div className="bg-red-50 border-l-4 border-red-600 p-3 rounded-r flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
              <p className="text-xs text-red-700">{errorMessage}</p>
            </div>
          )}

          <div>
            <label
              htmlFor="contact-fullName"
              className="block text-xs font-semibold uppercase text-[#241D29] mb-1"
            >
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-fullName"
              type="text"
              placeholder="Your full name"
              {...register("fullName")}
              className={`w-full px-3.5 py-2 rounded-lg bg-white border text-sm text-[#241D29] focus:outline-none focus:ring-2 focus:ring-[#D9AD67] ${
                errors.fullName ? "border-red-500" : "border-[#D9AD67]/40"
              }`}
            />
            {errors.fullName && (
              <p className="text-xs text-red-600 mt-0.5">{errors.fullName.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold uppercase text-[#241D29] mb-1"
              >
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="name@example.com"
                {...register("email")}
                className={`w-full px-3.5 py-2 rounded-lg bg-white border text-sm text-[#241D29] focus:outline-none focus:ring-2 focus:ring-[#D9AD67] ${
                  errors.email ? "border-red-500" : "border-[#D9AD67]/40"
                }`}
              />
              {errors.email && (
                <p className="text-xs text-red-600 mt-0.5">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-phone"
                className="block text-xs font-semibold uppercase text-[#241D29] mb-1"
              >
                Phone Number
              </label>
              <input
                id="contact-phone"
                type="tel"
                placeholder="+91 94444 00000"
                {...register("phone")}
                className="w-full px-3.5 py-2 rounded-lg bg-white border border-[#D9AD67]/40 text-sm text-[#241D29] focus:outline-none focus:ring-2 focus:ring-[#D9AD67]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-xs font-semibold uppercase text-[#241D29] mb-1"
            >
              Subject <span className="text-red-500">*</span>
            </label>
            <input
              id="contact-subject"
              type="text"
              placeholder="e.g. Inquiring about online video appointment availability"
              {...register("subject")}
              className={`w-full px-3.5 py-2 rounded-lg bg-white border text-sm text-[#241D29] focus:outline-none focus:ring-2 focus:ring-[#D9AD67] ${
                errors.subject ? "border-red-500" : "border-[#D9AD67]/40"
              }`}
            />
            {errors.subject && (
              <p className="text-xs text-red-600 mt-0.5">{errors.subject.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold uppercase text-[#241D29] mb-1"
            >
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="contact-message"
              rows={4}
              placeholder="Your inquiry details..."
              {...register("message")}
              className={`w-full px-3.5 py-2 rounded-lg bg-white border text-sm text-[#241D29] focus:outline-none focus:ring-2 focus:ring-[#D9AD67] resize-none ${
                errors.message ? "border-red-500" : "border-[#D9AD67]/40"
              }`}
            />
            {errors.message && (
              <p className="text-xs text-red-600 mt-0.5">{errors.message.message}</p>
            )}
          </div>

          <div>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                {...register("consent")}
                className="mt-1 w-4 h-4 rounded text-[#274A3B] focus:ring-[#D9AD67] border-[#D9AD67]"
              />
              <span className="text-xs text-[#302B2B]/80 leading-relaxed">
                I agree to the privacy notice for communication regarding this inquiry.{" "}
                <span className="text-red-500">*</span>
              </span>
            </label>
            {errors.consent && (
              <p className="text-xs text-red-600">{errors.consent.message}</p>
            )}
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Sending Message...</span>
                </>
              ) : (
                <>
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Message</span>
                </>
              )}
            </button>

            <a
              href={`https://wa.me/${siteConfig.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-white bg-[#274A3B] hover:bg-[#1B342A] transition-all"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span>Message on WhatsApp</span>
            </a>
          </div>
        </form>
      )}
    </div>
  );
}
