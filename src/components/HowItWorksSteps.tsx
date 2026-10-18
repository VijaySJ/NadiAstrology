import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { consultationSteps } from "@/content/steps";

export function HowItWorksSteps() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {consultationSteps.map((step) => (
          <div
            key={step.stepNumber}
            className="group relative bg-[#FAF6EE] rounded-2xl p-6 border border-[#D9AD67]/30 hover:border-[#D9AD67] shadow-sm hover:shadow-lg transition-all flex flex-col justify-between"
          >
            <div>
              {/* Step indicator */}
              <div className="flex items-center justify-between mb-4">
                <span className="w-9 h-9 rounded-full bg-[#241D29] text-[#D9AD67] font-serif font-bold text-sm flex items-center justify-center border border-[#D9AD67] shadow-sm group-hover:scale-110 transition-transform">
                  0{step.stepNumber}
                </span>
                {step.duration && (
                  <span className="text-[10px] uppercase font-semibold tracking-wider text-[#B38840] bg-[#ECE3D4] px-2 py-0.5 rounded-full">
                    {step.duration}
                  </span>
                )}
              </div>

              <h3 className="font-serif text-base sm:text-lg font-bold text-[#241D29] group-hover:text-[#B38840] transition-colors leading-snug">
                {step.title}
              </h3>

              <p className="mt-2.5 text-xs sm:text-sm text-[#302B2B]/80 leading-relaxed">
                {step.description}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-[#D9AD67]/20">
              <div className="flex items-start gap-1.5 text-[11px] text-[#274A3B] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0 mt-0.5 text-[#274A3B]" />
                <span className="line-clamp-2">{step.actionRequired}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/how-it-works"
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#241D29] hover:text-[#B38840] transition-colors"
        >
          <span>Read detailed step-by-step consultation guidelines</span>
          <ArrowRight className="w-4 h-4 text-[#D9AD67]" />
        </Link>
      </div>
    </div>
  );
}
