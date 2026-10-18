import React from "react";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  tamilSubtitle?: string;
  description?: string;
  align?: "left" | "center" | "right";
  dark?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  tamilSubtitle,
  description,
  align = "center",
  dark = false,
}: SectionHeadingProps) {
  const alignmentClass =
    align === "center"
      ? "text-center mx-auto"
      : align === "right"
      ? "text-right ml-auto"
      : "text-left";

  return (
    <div className={`max-w-3xl mb-12 lg:mb-16 ${alignmentClass}`}>
      {eyebrow && (
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-widest uppercase mb-3 border shadow-sm bg-[#D9AD67]/10 text-[#B38840] border-[#D9AD67]/40">
          <span>{eyebrow}</span>
        </div>
      )}

      <h2
        className={`font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight leading-tight ${
          dark ? "text-white" : "text-[#241D29]"
        }`}
      >
        {title}
      </h2>

      {tamilSubtitle && (
        <p className="text-xs sm:text-sm font-medium text-[#B38840] mt-1.5 tracking-wide">
          {tamilSubtitle}
        </p>
      )}

      {description && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            dark ? "text-white/80" : "text-[#302B2B]/85"
          }`}
        >
          {description}
        </p>
      )}

      <div
        className={`w-16 h-0.5 bg-[#D9AD67] mt-4 rounded-full ${
          align === "center" ? "mx-auto" : align === "right" ? "ml-auto" : ""
        }`}
      />
    </div>
  );
}
