"use client";

import React, { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import TalentCard from "./TalentCard";
import type { Talent } from "@/lib/types";

interface FeaturedTalentsSliderProps {
  talents: Talent[];
}

export default function FeaturedTalentsSlider({
  talents,
}: FeaturedTalentsSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.75));
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  if (talents.length === 0) return null;

  return (
    <div className="relative">
      <div className="flex items-center justify-end gap-2 mb-5">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Previous talents"
          className="w-10 h-10 flex items-center justify-center border border-[#1E1E1E] bg-[#0D0D0D] text-white hover:border-[#E2B742] hover:text-[#E2B742] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Next talents"
          className="w-10 h-10 flex items-center justify-center border border-[#1E1E1E] bg-[#0D0D0D] text-white hover:border-[#E2B742] hover:text-[#E2B742] transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <div
        ref={trackRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory no-scrollbar pb-2"
      >
        {talents.map((talent) => (
          <div
            key={talent.id}
            className="snap-start shrink-0 w-[80%] sm:w-[47%] lg:w-[31.8%]"
          >
            <TalentCard talent={talent} compact />
          </div>
        ))}
      </div>
    </div>
  );
}
