"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Promotion } from "@/lib/types";

interface PromoSliderProps {
  promotions: Promotion[];
}

const TYPE_LABELS: Record<string, string> = {
  album_release: "Album Release",
  single: "Single",
  event_tour: "Event / Tour",
  merchandise: "Merchandise",
  other: "Promotion",
};

export default function PromoSlider({ promotions }: PromoSliderProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = promotions.length;

  const next = useCallback(() => {
    setActive((v) => (v + 1) % count);
  }, [count]);

  const prev = useCallback(() => {
    setActive((v) => (v - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (paused || count <= 1) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next, paused, count]);

  if (count === 0) return null;

  return (
    <div
      className="relative w-full overflow-hidden bg-[#050505] border border-[#1E1E1E]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {promotions.map((promo, idx) => (
        <div
          key={promo.id}
          className={`transition-opacity duration-700 ${
            idx === active
              ? "relative opacity-100 z-[1]"
              : "absolute inset-0 opacity-0 pointer-events-none z-0"
          }`}
        >
          {promo.cover_image && (
            <img
              src={promo.cover_image}
              alt={promo.title}
              className="w-full h-[420px] sm:h-[520px] object-cover object-center"
              loading={idx === 0 ? "eager" : "lazy"}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-r from-[#050505]/70 via-[#050505]/25 to-transparent pointer-events-none" />

          <div className="absolute inset-0 flex items-center px-6 sm:px-16 lg:px-20">
            <div className="w-full max-w-[460px] bg-[#111111]/90 border border-white/10 rounded-xl p-7 sm:p-9 space-y-5 shadow-2xl">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#E2B742] text-[#050505] font-display text-[11px] font-bold uppercase tracking-[0.18em]">
                {TYPE_LABELS[promo.promotion_type] || "Promotion"}
              </span>

              <h3 className="font-display text-3xl sm:text-[2.6rem] font-bold uppercase tracking-tight text-white leading-[0.98]">
                {promo.title}
              </h3>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {promo.external_url && (
                  <a
                    href={promo.external_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#E2B742] hover:bg-[#d4a632] text-[#050505] font-display text-xs font-bold uppercase tracking-[2px] transition-colors"
                  >
                    {promo.button_text || "Listen Now"}
                  </a>
                )}
                <Link
                  href={`/promotions/${promo.slug}`}
                  className="inline-flex items-center justify-center px-6 py-3 rounded-full border border-white/25 hover:border-[#E2B742] text-white hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[2px] transition-colors"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {count > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#111111]/80 border border-white/15 text-white flex items-center justify-center hover:border-[#E2B742] hover:text-[#E2B742] transition-colors z-10 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            aria-label="Next"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#111111]/80 border border-white/15 text-white flex items-center justify-center hover:border-[#E2B742] hover:text-[#E2B742] transition-colors z-10 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
            {promotions.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActive(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-1 rounded-full transition-all cursor-pointer ${
                  idx === active ? "w-8 bg-[#E2B742]" : "w-3 bg-white/30"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
