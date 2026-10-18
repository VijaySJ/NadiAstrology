"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Calendar,
  CheckCircle2,
  AlertCircle,
  Loader2,
  HelpCircle,
  Shield,
  Send,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { bookingFormSchema, BookingFormInput } from "@/lib/validations";
import { siteConfig } from "@/lib/config";
import { servicesData } from "@/content/services";

interface BookingFormProps {
  initialServiceSlug?: string;
}

export function BookingForm({ initialServiceSlug }: BookingFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<boolean | null>(null);
  const [successDetails, setSuccessDetails] = useState<{
    inquiryId: string;
    message: string;
  } | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Validate initialServiceSlug against enum values
  const defaultService =
    initialServiceSlug &&
    [
      "personalized-nadi-reading",
      "life-guidance",
      "karma-insights",
      "traditional-remedies",
      "spiritual-guidance",
      "online-consultation",
    ].includes(initialServiceSlug)
      ? (initialServiceSlug as BookingFormInput["consultationType"])
      : "personalized-nadi-reading";

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<BookingFormInput>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      preferredContact: "whatsapp",
      consultationType: defaultService,
      timeZone: "Asia/Kolkata (IST)",
      genderForThumbprint: "male",
      message: "",
      consent: true,
    },
  });

  const onSubmit = async (data: BookingFormInput) => {
    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setErrorMessage(
          result.message || "Unable to submit inquiry. Please try again or contact us via WhatsApp."
        );
        setIsSubmitting(false);
        return;
      }

      setSubmissionSuccess(true);
      setSuccessDetails({
        inquiryId: result.details?.inquiryId || "CONFIRMED",
        message: result.message,
      });
      reset();
    } catch (err) {
      console.error("Booking submit error:", err);
      setErrorMessage(
        "A network error occurred. Please verify your connection or chat with us on WhatsApp."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const directWhatsAppUrl = `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(
    "Namaste. I would like to schedule an Agasthiyar Nadi consultation appointment."
  )}`;

  return (
    <div className="w-full bg-[#FAF6EE] rounded-2xl shadow-xl border border-[#D9AD67]/30 p-6 sm:p-8 lg:p-10 relative overflow-hidden">
      {/* Decorative heritage corner flourish */}
      <div className="absolute top-0 right-0 w-28 h-28 bg-[#D9AD67]/10 rounded-bl-full pointer-events-none" />

      {/* Header */}
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#274A3B]/10 text-[#274A3B] border border-[#274A3B]/20 mb-3">
          <Calendar className="w-3.5 h-3.5" />
          <span>Consultation Coordination Portal</span>
        </div>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#241D29]">
          Book Your Nadi Reading
        </h3>
        <p className="text-sm text-[#302B2B]/80 mt-2 leading-relaxed">
          Submit your consultation preferences below. Our coordination desk in
          Vaitheeswaran Koil will verify leaf availability and guide you through the
          thumbprint submission process.
        </p>
      </div>

      {/* Success State */}
      {submissionSuccess && successDetails ? (
        <div className="bg-[#274A3B]/10 border-2 border-[#274A3B] rounded-xl p-6 sm:p-8 text-[#241D29] animate-in fade-in zoom-in-95 duration-300">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-8 h-8 text-[#274A3B] flex-shrink-0 mt-1" />
            <div className="space-y-3">
              <h4 className="font-serif text-xl font-bold text-[#1B342A]">
                Inquiry Successfully Logged
              </h4>
              <p className="text-sm text-[#302B2B] leading-relaxed">
                {successDetails.message}
              </p>
              <div className="bg-white p-3 rounded-lg border border-[#D9AD67]/30 text-xs font-mono space-y-1">
                <p>
                  <strong className="text-[#241D29]">Reference Number:</strong>{" "}
                  <span className="text-[#B38840] font-bold">{successDetails.inquiryId}</span>
                </p>
                <p className="text-[#302B2B]/70">
                  Status: Pending Archival Review • Response Expected within 24 Hours
                </p>
              </div>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setSubmissionSuccess(false)}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#241D29] text-white hover:bg-[#322A3A] transition-colors"
                >
                  Submit Another Inquiry
                </button>
                <a
                  href={directWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#274A3B] text-white hover:bg-[#1B342A] transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>Notify via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {errorMessage && (
            <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-r-lg flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-xs sm:text-sm font-semibold text-red-800">
                  Submission Notice
                </p>
                <p className="text-xs text-red-700 mt-0.5">{errorMessage}</p>
              </div>
            </div>
          )}

          {/* Full Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="fullName"
                className="block text-xs font-semibold uppercase tracking-wider text-[#241D29] mb-1.5"
              >
                Full Name <span className="text-red-500">*</span>
              </label>
              <input
                id="fullName"
                type="text"
                placeholder="e.g. Anandha Krishnan"
                {...register("fullName")}
                className={`w-full px-4 py-2.5 rounded-lg bg-white border text-sm text-[#241D29] placeholder-[#302B2B]/40 focus:outline-none focus:ring-2 focus:ring-[#D9AD67] transition-all ${
                  errors.fullName ? "border-red-500" : "border-[#D9AD67]/40"
                }`}
              />
              {errors.fullName && (
                <p className="text-xs text-red-600 mt-1">{errors.fullName.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#241D29] mb-1.5"
              >
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                {...register("email")}
                className={`w-full px-4 py-2.5 rounded-lg bg-white border text-sm text-[#241D29] placeholder-[#302B2B]/40 focus:outline-none focus:ring-2 focus:ring-[#D9AD67] transition-all ${
                  errors.email ? "border-red-500" : "border-[#D9AD67]/40"
                }`}
              />
              {errors.email && (
                <p className="text-xs text-red-600 mt-1">{errors.email.message}</p>
              )}
            </div>
          </div>

          {/* Phone Number & Preferred Channel */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="phone"
                className="block text-xs font-semibold uppercase tracking-wider text-[#241D29] mb-1.5"
              >
                Phone Number (with Country Code) <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                type="tel"
                placeholder="+91 98765 43210 or +1 234 567 8900"
                {...register("phone")}
                className={`w-full px-4 py-2.5 rounded-lg bg-white border text-sm text-[#241D29] placeholder-[#302B2B]/40 focus:outline-none focus:ring-2 focus:ring-[#D9AD67] transition-all ${
                  errors.phone ? "border-red-500" : "border-[#D9AD67]/40"
                }`}
              />
              {errors.phone && (
                <p className="text-xs text-red-600 mt-1">{errors.phone.message}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="preferredContact"
                className="block text-xs font-semibold uppercase tracking-wider text-[#241D29] mb-1.5"
              >
                Preferred Contact Method
              </label>
              <select
                id="preferredContact"
                {...register("preferredContact")}
                className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#D9AD67]/40 text-sm text-[#241D29] focus:outline-none focus:ring-2 focus:ring-[#D9AD67] transition-all"
              >
                <option value="whatsapp">WhatsApp (Recommended for Swift Replies)</option>
                <option value="phone">Direct Phone Call</option>
                <option value="email">Email</option>
              </select>
            </div>
          </div>

          {/* Consultation Category & Time Zone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="consultationType"
                className="block text-xs font-semibold uppercase tracking-wider text-[#241D29] mb-1.5"
              >
                Consultation Service <span className="text-red-500">*</span>
              </label>
              <select
                id="consultationType"
                {...register("consultationType")}
                className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#D9AD67]/40 text-sm text-[#241D29] focus:outline-none focus:ring-2 focus:ring-[#D9AD67] transition-all"
              >
                {servicesData.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title} ({s.kandamNumber || "General"})
                  </option>
                ))}
              </select>
              {errors.consultationType && (
                <p className="text-xs text-red-600 mt-1">
                  {errors.consultationType.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="timeZone"
                className="block text-xs font-semibold uppercase tracking-wider text-[#241D29] mb-1.5"
              >
                Your City & Time Zone <span className="text-red-500">*</span>
              </label>
              <input
                id="timeZone"
                type="text"
                placeholder="e.g. London (GMT) / New York (EST) / Chennai (IST)"
                {...register("timeZone")}
                className={`w-full px-4 py-2.5 rounded-lg bg-white border text-sm text-[#241D29] placeholder-[#302B2B]/40 focus:outline-none focus:ring-2 focus:ring-[#D9AD67] transition-all ${
                  errors.timeZone ? "border-red-500" : "border-[#D9AD67]/40"
                }`}
              />
              {errors.timeZone && (
                <p className="text-xs text-red-600 mt-1">{errors.timeZone.message}</p>
              )}
            </div>
          </div>

          {/* Thumbprint Guidance & Gender Selection */}
          <div className="bg-[#ECE3D4]/50 border border-[#D9AD67]/30 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <HelpCircle className="w-5 h-5 text-[#B38840] flex-shrink-0 mt-0.5" />
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#241D29]">
                  Traditional Thumbprint Protocol:
                </p>
                <p className="text-xs text-[#302B2B]/80 leading-relaxed">
                  In the Agasthiyar manuscript tradition, index classification requires:
                  gentlemen provide their <strong>Right Thumb</strong> impression;
                  ladies provide their <strong>Left Thumb</strong> impression.
                </p>
                <div className="flex items-center gap-4 pt-1">
                  <label className="inline-flex items-center gap-1.5 text-xs text-[#241D29] cursor-pointer">
                    <input
                      type="radio"
                      value="male"
                      {...register("genderForThumbprint")}
                      className="text-[#D9AD67] focus:ring-[#D9AD67]"
                    />
                    <span>Gentleman (Right Thumb)</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 text-xs text-[#241D29] cursor-pointer">
                    <input
                      type="radio"
                      value="female"
                      {...register("genderForThumbprint")}
                      className="text-[#D9AD67] focus:ring-[#D9AD67]"
                    />
                    <span>Lady (Left Thumb)</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Message / Specific Focus */}
          <div>
            <label
              htmlFor="message"
              className="block text-xs font-semibold uppercase tracking-wider text-[#241D29] mb-1.5"
            >
              Questions or Life Focus Areas (Optional)
            </label>
            <textarea
              id="message"
              rows={3}
              placeholder="e.g. I am seeking guidance regarding a career pivot or marriage timing. Please do NOT include sensitive secrets or passwords."
              {...register("message")}
              className="w-full px-4 py-2.5 rounded-lg bg-white border border-[#D9AD67]/40 text-sm text-[#241D29] placeholder-[#302B2B]/40 focus:outline-none focus:ring-2 focus:ring-[#D9AD67] transition-all resize-none"
            />
          </div>

          {/* Ethical & Privacy Consent Checkbox */}
          <div className="space-y-1">
            <label className="flex items-start gap-3 cursor-pointer">
              <input
                type="checkbox"
                {...register("consent")}
                className="mt-1 w-4 h-4 rounded text-[#274A3B] focus:ring-[#D9AD67] border-[#D9AD67]"
              />
              <span className="text-xs text-[#302B2B]/85 leading-relaxed">
                I understand that Nadi Astrology is an ancient Tamil spiritual and cultural
                tradition offered for contemplative reflection and guidance, not an exact or
                predictive science with guaranteed outcomes. I acknowledge the privacy notice
                and consent to confidential coordination via my chosen contact channel.{" "}
                <span className="text-red-500">*</span>
              </span>
            </label>
            {errors.consent && (
              <p className="text-xs text-red-600 pl-7">{errors.consent.message}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row items-center gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-full text-sm font-semibold tracking-wide text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#D9AD67]"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#241D29]" />
                  <span>Submitting Inquiry...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 text-[#241D29]" />
                  <span>Submit Consultation Inquiry</span>
                </>
              )}
            </button>

            <span className="text-xs text-[#302B2B]/60 hidden sm:inline">or</span>

            <a
              href={directWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-[#274A3B] hover:bg-[#1B342A] transition-all shadow-md border border-[#D9AD67]/40 cursor-pointer"
            >
              <WhatsAppIcon className="w-4.5 h-4.5 text-[#25D366]" />
              <span>Inquire Direct on WhatsApp</span>
            </a>
          </div>

          <p className="text-[11px] text-[#302B2B]/60 flex items-center gap-1.5 pt-1">
            <Shield className="w-3.5 h-3.5 text-[#274A3B]" />
            <span>
              Your information is transmitted securely and never shared with third parties.
            </span>
          </p>
        </form>
      )}
    </div>
  );
}
