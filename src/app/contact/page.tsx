import React from "react";
import type { Metadata } from "next";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
} from "lucide-react";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactForm } from "@/components/ContactForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact Us — Consultation Inquiries & Location Details",
  description:
    "Contact Agasthiyar Nadi Online for consultation scheduling, leaf search status, or location details in Vaitheeswaran Koil and Chennai, Tamil Nadu.",
  alternates: {
    canonical: `${siteConfig.url}/contact`,
  },
};

export default function ContactPage() {
  const breadcrumbs = [{ label: "Contact Us", href: "/contact" }];

  return (
    <div className="w-full">
      <Breadcrumbs items={breadcrumbs} />

      {/* Header Banner */}
      <section className="bg-[#241D29] text-white py-16 lg:py-20 relative overflow-hidden">
        <div className="absolute inset-0 heritage-pattern-dark pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#D9AD67]/20 text-[#D9AD67] border border-[#D9AD67]/40 mb-4">
            <Mail className="w-3.5 h-3.5" />
            <span>Consultation Coordination</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Contact Agasthiyar Nadi Online
          </h1>

          <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#ECE3D4] max-w-2xl mx-auto leading-relaxed">
            Reach out with any questions about appointments, thumbprint requirements,
            or visiting our centre in Tamil Nadu.
          </p>
        </div>
      </section>

      {/* Main Grid: Info + Contact Form */}
      <section className="py-16 lg:py-24 bg-[#F7F0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Contact Details Column */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <span className="text-xs uppercase tracking-widest text-[#B38840] font-semibold">
                  Get in Touch
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#241D29] mt-1">
                  We Welcome Your Inquiries
                </h2>
                <p className="text-xs sm:text-sm text-[#302B2B]/85 mt-2 leading-relaxed">
                  Our dedicated consultation team in Vaitheeswaran Koil provides prompt,
                  polite, and confidential support across multiple languages.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-4">
                {/* Phone */}
                <div className="bg-white p-5 rounded-2xl border border-[#D9AD67]/30 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#241D29] text-[#D9AD67] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[#241D29]">
                      Telephone Consultation Desk
                    </h3>
                    <p className="text-xs text-[#302B2B]/80 mt-0.5">
                      {siteConfig.contact.phoneDisplay}
                    </p>
                    <p className="text-[11px] text-[#B38840] mt-1">
                      Available during Indian business hours
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="bg-white p-5 rounded-2xl border border-[#D9AD67]/30 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#274A3B] text-white flex items-center justify-center flex-shrink-0">
                    <WhatsAppIcon className="w-5 h-5 text-[#25D366]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[#241D29]">
                      WhatsApp Fast Support
                    </h3>
                    <p className="text-xs text-[#302B2B]/80 mt-0.5">
                      {siteConfig.contact.whatsappDisplay}
                    </p>
                    <a
                      href={`https://wa.me/${siteConfig.contact.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#274A3B] hover:underline mt-1"
                    >
                      <span>Start Chat on WhatsApp →</span>
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="bg-white p-5 rounded-2xl border border-[#D9AD67]/30 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#241D29] text-[#D9AD67] flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[#241D29]">
                      Electronic Mail
                    </h3>
                    <p className="text-xs text-[#302B2B]/80 mt-0.5">
                      {siteConfig.contact.email}
                    </p>
                    <p className="text-[11px] text-[#302B2B]/60 mt-1">
                      Typically replied to within 24 hours
                    </p>
                  </div>
                </div>

                {/* Location */}
                <div className="bg-white p-5 rounded-2xl border border-[#D9AD67]/30 shadow-sm flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#241D29] text-[#D9AD67] flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-serif text-sm font-bold text-[#241D29]">
                      Vaitheeswaran Koil Centre
                    </h3>
                    <p className="text-xs text-[#302B2B]/80 mt-0.5">
                      {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2},{" "}
                      {siteConfig.contact.city}, {siteConfig.contact.state} -{" "}
                      {siteConfig.contact.postalCode}, {siteConfig.contact.country}
                    </p>
                    <p className="text-[11px] text-[#B38840] mt-1">
                      Near Sri Vaidyanatha Swamy Temple Complex
                    </p>
                  </div>
                </div>
              </div>

              {/* Working Hours */}
              <div className="bg-[#FAF6EE] p-5 rounded-xl border border-[#D9AD67]/30 flex items-center gap-3 text-xs text-[#302B2B]">
                <Clock className="w-4 h-4 text-[#B38840] flex-shrink-0" />
                <span>
                  <strong>Consultation Hours:</strong> {siteConfig.contact.businessHours}{" "}
                  (IST)
                </span>
              </div>
            </div>

            {/* Right Contact Form Column */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
