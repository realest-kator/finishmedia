"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import type { FaqItem } from "@/lib/types";

interface FaqAccordionProps {
  items: FaqItem[];
  variant?: "dark" | "light";
}

export default function FaqAccordion({
  items,
  variant = "dark",
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isLight = variant === "light";

  return (
    <div
      className={`divide-y border-y ${
        isLight
          ? "divide-[#E2DFD7] border-[#E2DFD7]"
          : "divide-[#1E1E1E] border-[#1E1E1E]"
      }`}
    >
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={item.question}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : index)}
              aria-expanded={isOpen}
              className="w-full flex items-start justify-between gap-6 py-6 text-left cursor-pointer group"
            >
              <span
                className={`font-display text-xl sm:text-2xl font-bold uppercase tracking-wide leading-snug transition-colors ${
                  isLight
                    ? isOpen
                      ? "text-[#B88917]"
                      : "text-[#0A0A0A] group-hover:text-[#B88917]"
                    : isOpen
                    ? "text-[#E2B742]"
                    : "text-white group-hover:text-[#E2B742]"
                }`}
              >
                {item.question}
              </span>
              <span
                className={`shrink-0 w-8 h-8 flex items-center justify-center border transition-all duration-300 ${
                  isLight
                    ? isOpen
                      ? "bg-[#0A0A0A] border-[#0A0A0A] text-[#E2B742] rotate-45"
                      : "border-[#D5D1C7] text-[#555552] group-hover:border-[#0A0A0A] group-hover:text-[#0A0A0A]"
                    : isOpen
                    ? "bg-[#E2B742] border-[#E2B742] text-[#050505] rotate-45"
                    : "border-[#1E1E1E] text-[#6B6B6B] group-hover:border-[#E2B742] group-hover:text-[#E2B742]"
                }`}
              >
                <Plus className="w-4 h-4" />
              </span>
            </button>
            <div
              className={`grid transition-all duration-300 ease-out ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  className={`pb-7 pr-12 text-[15px] font-light leading-relaxed max-w-3xl ${
                    isLight ? "text-[#555552]" : "text-[#9B9B9B]"
                  }`}
                >
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
