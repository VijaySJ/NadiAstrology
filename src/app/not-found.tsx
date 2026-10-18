import React from "react";
import Link from "next/link";
import { ScrollText, Home, ArrowRight, HelpCircle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center bg-[#F7F0E5] px-4 py-16">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 sm:p-10 border border-[#D9AD67]/40 shadow-xl text-center space-y-6">
        <div className="w-16 h-16 rounded-full bg-[#241D29] text-[#D9AD67] flex items-center justify-center mx-auto shadow-md">
          <ScrollText className="w-8 h-8" />
        </div>

        <div>
          <span className="text-xs uppercase tracking-widest text-[#B38840] font-bold">
            Page Not Found • 404
          </span>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-[#241D29] mt-2">
            This Manuscript Cannot Be Located
          </h1>
          <p className="text-xs sm:text-sm text-[#302B2B]/80 mt-2 leading-relaxed">
            The page you are looking for may have been moved, renamed, or is unavailable in
            our index.
          </p>
        </div>

        <div className="pt-2 flex flex-col gap-2.5">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] bg-[#D9AD67] hover:bg-[#EED49F] transition-all shadow-md"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/services"
            className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-[#241D29] border border-[#D9AD67]/50 hover:bg-[#FAF6EE] transition-colors"
          >
            <span>Explore Consultation Services</span>
            <ArrowRight className="w-4 h-4 text-[#D9AD67]" />
          </Link>

          <Link
            href="/faq"
            className="inline-flex items-center justify-center gap-1.5 text-xs text-[#302B2B]/70 hover:text-[#B38840] pt-2"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Have questions? Check our FAQ</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
