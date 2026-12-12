"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import HeroSlider, { type HeroSlide } from "./HeroSlider";
import JoinUsModal from "./JoinUsModal";

interface HomepageHeroProps {
  headline: string;
  subtext: string;
  slides: HeroSlide[];
}

export default function HomepageHero({
  headline,
  subtext,
  slides,
}: HomepageHeroProps) {
  const [joinOpen, setJoinOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  const next = useCallback(() => {
    if (count <= 1) return;
    setActive((v) => (v + 1) % count);
  }, [count]);

  useEffect(() => {
    if (paused || count <= 1) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [next, paused, count]);

  const currentSlide = slides[active];
  const isFullBleed = Boolean(currentSlide?.isFullBleed);

  return (
    <>
      <section
        className="relative w-full bg-[#050505] border-b border-[#1E1E1E] overflow-hidden min-h-[72vh] lg:min-h-[92vh] flex items-center py-16 px-6 lg:py-[120px] lg:px-[60px]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Full-bleed background layer synced to active slide */}
        {slides.map((slide, idx) => {
          const isActive = idx === active;
          return (
            <div
              key={`${slide.image}-${idx}`}
              aria-hidden="true"
              className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none ${
                isActive ? "opacity-100" : "opacity-0"
              }`}
            >
              {slide.isFullBleed ? (
                <>
                  <img
                    src={slide.image}
                    alt=""
                    className="w-full h-full object-cover object-[75%_15%] grayscale contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-[#050505]/20" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/40" />
                </>
              ) : (
                <>
                  <img
                    src={slide.image}
                    alt=""
                    className="w-full h-full object-cover scale-110 blur-2xl opacity-25 grayscale"
                  />
                  <div className="absolute inset-0 bg-[#050505]/65" />
                </>
              )}
            </div>
          );
        })}

        <div className="relative z-[2] max-w-[1280px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-10 lg:gap-[50px] items-center">
          {/* Left: headline + CTAs */}
          <div className="flex flex-col justify-center">
            <h1 className="fm-reveal-up font-display text-[clamp(2rem,10vw,2.8rem)] sm:text-[3.2rem] lg:text-[4.5rem] xl:text-[5.5rem] font-black uppercase tracking-[-1px] text-white leading-[0.95] mb-4">
              {headline}
            </h1>
            <p
              className="fm-reveal-up text-[0.98rem] font-light text-[#B5B5B5] leading-[1.65] max-w-[460px] mb-[50px]"
              style={{ animationDelay: "90ms" }}
            >
              {subtext}
            </p>
            <div
              className="fm-reveal-up flex flex-wrap items-center gap-[15px]"
              style={{ animationDelay: "180ms" }}
            >
              <Link
                href="/roster"
                className="inline-block px-9 py-[15px] bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
              >
                Our Talents
              </Link>
              <Link
                href="/contact"
                className="inline-block px-9 py-[15px] bg-[#050505]/70 border border-[#1E1E1E] text-white hover:border-[#E2B742] hover:text-[#E2B742] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
              >
                Book Talent
              </Link>
              <button
                onClick={() => setJoinOpen(true)}
                className="hidden sm:inline-block px-9 py-[15px] bg-[#050505]/70 border border-[#E2B742] text-[#E2B742] hover:bg-[#E2B742] hover:text-[#050505] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors cursor-pointer"
              >
                Join Us
              </button>
            </div>
          </div>

          {/* Right: framed promotion cover (hidden on full-bleed portrait slide) */}
          <div
            className={`relative justify-center lg:justify-end items-center ${
              isFullBleed
                ? "hidden lg:flex lg:min-h-[440px]"
                : "flex min-h-[280px] lg:min-h-[440px]"
            }`}
          >
            <div
              className={`relative w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[440px] aspect-square bg-[#111111] border border-[#1E1E1E] overflow-hidden transition-all duration-700 ${
                isFullBleed
                  ? "opacity-0 scale-95 pointer-events-none"
                  : "opacity-100 scale-100"
              }`}
            >
              <HeroSlider
                slides={slides}
                active={active}
                onSelect={setActive}
              />
            </div>
          </div>
        </div>

        {/* Bottom-right slide indicators */}
        {count > 1 && (
          <div className="absolute bottom-6 right-6 lg:right-[60px] z-[3] flex items-center gap-2">
            {slides.map((s, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActive(idx)}
                aria-label={`Show ${s.title || `slide ${idx + 1}`}`}
                className={`h-1 transition-all cursor-pointer ${
                  idx === active ? "w-8 bg-[#E2B742]" : "w-3 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        )}
      </section>

      <JoinUsModal open={joinOpen} onClose={() => setJoinOpen(false)} />
    </>
  );
}
