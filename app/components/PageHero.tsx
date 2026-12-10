import React from "react";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  image?: string;
}

export default function PageHero({
  title,
  subtitle,
  image,
}: PageHeroProps) {
  return (
    <section className="relative bg-[#050505] border-b border-[#1E1E1E] overflow-hidden">
      {image ? (
        <>
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-35 grayscale pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#050505] via-[#050505]/80 to-[#050505]/30 pointer-events-none"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 right-0 w-[35%] h-full fm-hero-diagonal pointer-events-none"
        />
      )}

      <div className="relative z-10 max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24">
        <h1 className="fm-reveal-up font-display text-4xl sm:text-5xl lg:text-[4.5rem] font-bold uppercase tracking-[-0.5px] leading-[0.95] text-white max-w-3xl">
          {title}
        </h1>
        {subtitle && (
          <p
            className="fm-reveal-up text-sm sm:text-base text-[#9B9B9B] font-light leading-relaxed mt-4 max-w-2xl"
            style={{ animationDelay: "80ms" }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
