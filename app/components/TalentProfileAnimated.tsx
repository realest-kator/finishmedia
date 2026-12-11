"use client";

import React from "react";
import { FadeIn, FadeUp, StaggerContainer, ScaleReveal } from "./motion";

// Animated cover image wrapper
export function AnimatedCoverImage({ children }: { children: React.ReactNode }) {
  return <FadeIn className="relative aspect-[4/5] bg-[#111111] border border-[#1E1E1E] overflow-hidden">{children}</FadeIn>;
}

// Animated profile info block — staggered sector, name, tagline, subtitle
export function AnimatedProfileInfo({ children }: { children: React.ReactNode }) {
  return (
    <div className="space-y-6 lg:space-y-8 flex flex-col justify-center">
      {children}
    </div>
  );
}

export function AnimatedSector({ children }: { children: React.ReactNode }) {
  return <FadeUp delay={0.1}>{children}</FadeUp>;
}

export function AnimatedName({ children }: { children: React.ReactNode }) {
  return <FadeUp delay={0.2}>{children}</FadeUp>;
}

export function AnimatedTagline({ children }: { children: React.ReactNode }) {
  return <FadeUp delay={0.3}>{children}</FadeUp>;
}

export function AnimatedBio({ children }: { children: React.ReactNode }) {
  return <FadeUp delay={0.15}>{children}</FadeUp>;
}

export function AnimatedSocialRow({ children }: { children: React.ReactNode }) {
  return <FadeUp delay={0.2}>{children}</FadeUp>;
}

export function AnimatedEmbedPlayer({ children }: { children: React.ReactNode }) {
  return <FadeIn delay={0.25}>{children}</FadeIn>;
}

export function AnimatedBookingCta({ children }: { children: React.ReactNode }) {
  return <FadeUp delay={0.3}>{children}</FadeUp>;
}

// Animated related talents grid
export function AnimatedRelatedGrid({ children }: { children: React.ReactNode }) {
  return (
    <StaggerContainer stagger={0.09} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {children}
    </StaggerContainer>
  );
}

export function AnimatedRelatedCard({ children }: { children: React.ReactNode }) {
  return <ScaleReveal>{children}</ScaleReveal>;
}
