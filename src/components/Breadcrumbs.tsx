import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export function Breadcrumbs({ items }: BreadcrumbsProps) {
  return (
    <nav
      aria-label="Breadcrumb"
      className="py-3 px-4 sm:px-6 bg-[#ECE3D4]/40 border-b border-[#D9AD67]/20"
    >
      <div className="max-w-7xl mx-auto flex items-center space-x-2 text-xs sm:text-sm text-[#302B2B]">
        <Link
          href="/"
          className="flex items-center gap-1 text-[#241D29] hover:text-[#B38840] transition-colors"
          title="Return to Home"
        >
          <Home className="w-3.5 h-3.5" />
          <span className="sr-only">Home</span>
        </Link>

        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <React.Fragment key={item.label}>
              <ChevronRight className="w-3.5 h-3.5 text-[#B38840]/60 flex-shrink-0" />
              {isLast || !item.href ? (
                <span
                  className="font-semibold text-[#241D29] truncate max-w-[200px] sm:max-w-none"
                  aria-current="page"
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="hover:text-[#B38840] transition-colors truncate max-w-[150px] sm:max-w-none"
                >
                  {item.label}
                </Link>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </nav>
  );
}
