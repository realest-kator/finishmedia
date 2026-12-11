"use client";

import React from "react";
import { SlideIn, FadeUp } from "./motion";

export function AnimatedContactInfo({ children }: { children: React.ReactNode }) {
  return <SlideIn direction="left" className="space-y-8">{children}</SlideIn>;
}

export function AnimatedContactForm({ children }: { children: React.ReactNode }) {
  return (
    <FadeUp delay={0.1} className="p-6 sm:p-8 bg-[#0D0D0D] border border-[#1E1E1E]">
      {children}
    </FadeUp>
  );
}
