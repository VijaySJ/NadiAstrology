"use client";

import React, { useState } from "react";
import { ChevronDown, Search, HelpCircle } from "lucide-react";
import { FaqItem } from "@/types";

interface FaqAccordionProps {
  faqs: FaqItem[];
  showCategoryFilter?: boolean;
}

export function FaqAccordion({ faqs, showCategoryFilter = true }: FaqAccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(["what-is-nadi-astrology"]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = [
    "All",
    "General",
    "Consultation Process",
    "Online Services",
    "Philosophy & Ethics",
    "Privacy & Booking",
  ];

  const toggleItem = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filteredFaqs = faqs.filter((faq) => {
    const matchesCategory =
      selectedCategory === "All" || faq.category === selectedCategory;
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="w-full space-y-6">
      {/* Search and Category Filters */}
      {showCategoryFilter && (
        <div className="space-y-4">
          {/* Search Box */}
          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#B38840]" />
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-[#D9AD67]/40 text-sm text-[#241D29] placeholder-[#302B2B]/50 focus:outline-none focus:ring-2 focus:ring-[#D9AD67] shadow-sm"
              aria-label="Search FAQs"
            />
          </div>

          {/* Category Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-[#241D29] text-[#D9AD67] font-semibold shadow-sm"
                    : "bg-[#ECE3D4]/60 text-[#302B2B] hover:bg-[#ECE3D4] border border-transparent hover:border-[#D9AD67]/30"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* FAQ Accordion List */}
      <div className="space-y-3 max-w-4xl mx-auto">
        {filteredFaqs.length === 0 ? (
          <div className="text-center py-10 bg-white/50 rounded-xl border border-dashed border-[#D9AD67]/40 p-6">
            <HelpCircle className="w-8 h-8 text-[#B38840] mx-auto mb-2" />
            <p className="text-sm font-semibold text-[#241D29]">
              No questions matched your search
            </p>
            <p className="text-xs text-[#302B2B]/70 mt-1">
              Try adjusting your search terms or select &ldquo;All&rdquo; categories.
            </p>
          </div>
        ) : (
          filteredFaqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="bg-white rounded-xl border border-[#D9AD67]/30 overflow-hidden shadow-sm hover:border-[#D9AD67] transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-answer-${faq.id}`}
                  className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 focus:outline-none focus:bg-[#FAF6EE] transition-colors"
                >
                  <span className="font-serif text-base sm:text-lg font-semibold text-[#241D29]">
                    {faq.question}
                  </span>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center bg-[#FAF6EE] text-[#B38840] flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180 bg-[#241D29] text-[#D9AD67]" : ""
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div
                    id={`faq-answer-${faq.id}`}
                    className="px-5 pb-5 pt-1 text-xs sm:text-sm text-[#302B2B]/90 leading-relaxed border-t border-[#D9AD67]/10 bg-[#FCF9F3]/40 animate-in fade-in duration-150"
                  >
                    <p>{faq.answer}</p>
                    <div className="mt-3 pt-2 flex items-center justify-between text-[11px] text-[#B38840]">
                      <span className="font-medium uppercase tracking-wider">
                        Category: {faq.category}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
