import React from "react";
import Link from "next/link";
import {
  Compass,
  Target,
  ShieldCheck,
  Sparkles,
  Sun,
  Globe,
  ArrowRight,
  BookOpen,
  Flame,
  Heart,
  Briefcase,
  Coins,
  HeartPulse,
  Plane,
  Scale,
  ScrollText,
  Eye,
} from "lucide-react";
import { ServiceItem } from "@/types";

const iconMap: Record<string, React.ElementType> = {
  Compass,
  Target,
  ShieldCheck,
  Sparkles,
  Sun,
  Globe,
  BookOpen,
  Flame,
  Heart,
  Briefcase,
  Coins,
  HeartPulse,
  Plane,
  Scale,
  ScrollText,
  Eye,
};

interface ServiceCardProps {
  service: ServiceItem;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const IconComponent = iconMap[service.iconName] || Compass;

  return (
    <article className="group relative bg-[#FAF6EE] rounded-2xl p-6 sm:p-7 border border-[#D9AD67]/30 hover:border-[#D9AD67] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between overflow-hidden">
      {/* Subtle gold accent top border on hover */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-[#D9AD67] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

      <div>
        {/* Header row: Icon & Kandam badge */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="w-12 h-12 rounded-xl bg-[#241D29] text-[#D9AD67] flex items-center justify-center shadow-md group-hover:bg-[#274A3B] transition-colors duration-300">
            <IconComponent className="w-6 h-6" />
          </div>

          {service.kandamNumber && (
            <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold tracking-wide bg-[#ECE3D4] text-[#241D29] border border-[#D9AD67]/30">
              {service.kandamNumber}
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="font-serif text-xl font-bold text-[#241D29] group-hover:text-[#B38840] transition-colors">
          {service.title}
        </h3>

        {service.tamilTitle && (
          <p className="text-xs font-medium text-[#B38840] mt-0.5">
            {service.tamilTitle}
          </p>
        )}

        {/* Short Description */}
        <p className="mt-3 text-xs sm:text-sm text-[#302B2B]/85 leading-relaxed line-clamp-3">
          {service.shortDescription}
        </p>

        {/* Key bullets */}
        <ul className="mt-4 space-y-1.5 text-xs text-[#302B2B]/80">
          {service.keyHighlights.slice(0, 2).map((highlight, idx) => (
            <li key={idx} className="flex items-start gap-1.5">
              <span className="text-[#B38840] mt-0.5">•</span>
              <span className="line-clamp-1">{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Footer CTA link */}
      <div className="mt-6 pt-4 border-t border-[#D9AD67]/20 flex items-center justify-between">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#241D29] group-hover:text-[#B38840] transition-colors"
          aria-label={`Learn more about ${service.title}`}
        >
          <span>Explore Reading</span>
          <ArrowRight className="w-4 h-4 text-[#D9AD67] group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          href={`/book-consultation?service=${service.slug}`}
          className="text-[11px] font-semibold text-[#274A3B] hover:text-[#1B342A] hover:underline"
        >
          Book Now
        </Link>
      </div>
    </article>
  );
}
