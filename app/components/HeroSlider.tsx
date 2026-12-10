"use client";

import React from "react";
import Link from "next/link";

export interface HeroSlide {
  image: string;
  badge?: string;
  title?: string;
  href?: string;
  isFullBleed?: boolean;
}

interface HeroSliderProps {
  slides: HeroSlide[];
  active: number;
  onSelect?: (index: number) => void;
}

export default function HeroSlider({ slides, active }: HeroSliderProps) {
  if (slides.length === 0) return null;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#111111]">
      {slides.map((slide, idx) => {
        if (slide.isFullBleed) return null;
        const isActive = idx === active;
        const isExternal = slide.href?.startsWith("http");

        const content = (
          <>
            <img
              src={slide.image}
              alt={slide.title || ""}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              loading={idx === 0 ? "eager" : "lazy"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/90 via-transparent to-transparent pointer-events-none" />
            {(slide.title || slide.badge) && (
              <div className="absolute bottom-5 left-5 right-5 bg-[#0D0D0D]/95 border border-[#1E1E1E] border-l-[3px] border-l-[#E2B742] px-[18px] py-3">
                {slide.title && (
                  <p className="font-display text-[1.15rem] font-extrabold uppercase tracking-[1px] text-white leading-[1.2] truncate">
                    {slide.title}
                  </p>
                )}
                {slide.badge && (
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[2px] text-[#E2B742] mt-1">
                    {slide.badge}
                  </p>
                )}
              </div>
            )}
          </>
        );

        return (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-700 ${
              isActive ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}
          >
            {slide.href ? (
              isExternal ? (
                <a
                  href={slide.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full h-full"
                >
                  {content}
                </a>
              ) : (
                <Link href={slide.href} className="block w-full h-full">
                  {content}
                </Link>
              )
            ) : (
              content
            )}
          </div>
        );
      })}
    </div>
  );
}
