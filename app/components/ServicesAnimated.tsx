"use client";

import React from "react";
import { FadeUp, StaggerContainer, StaggerItem, ScaleReveal } from "./motion";

export function AnimatedServicesGrid({ children }: { children: React.ReactNode }) {
  return (
    <StaggerContainer stagger={0.08} className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-[#1E1E1E]">
      {children}
    </StaggerContainer>
  );
}

export function AnimatedServicesGridItem({ children }: { children: React.ReactNode }) {
  return <StaggerItem className="h-full">{children}</StaggerItem>;
}

export function AnimatedTalentTypesGrid({ children }: { children: React.ReactNode }) {
  return (
    <StaggerContainer stagger={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#1E1E1E]">
      {children}
    </StaggerContainer>
  );
}

export function AnimatedTalentTypeItem({ children }: { children: React.ReactNode }) {
  return <StaggerItem>{children}</StaggerItem>;
}

export function AnimatedDetailRow({ children, className }: { children: React.ReactNode; className?: string }) {
  return <FadeUp className={className}>{children}</FadeUp>;
}

export function AnimatedProcessGrid({ children }: { children: React.ReactNode }) {
  return (
    <StaggerContainer stagger={0.08} className="grid sm:grid-cols-2 gap-x-10 gap-y-8">
      {children}
    </StaggerContainer>
  );
}

export function AnimatedProcessItem({ children }: { children: React.ReactNode }) {
  return <StaggerItem>{children}</StaggerItem>;
}

export function AnimatedTestimonialsGrid({ children }: { children: React.ReactNode }) {
  return (
    <StaggerContainer stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {children}
    </StaggerContainer>
  );
}

export function AnimatedTestimonialCard({ children }: { children: React.ReactNode }) {
  return <ScaleReveal>{children}</ScaleReveal>;
}
