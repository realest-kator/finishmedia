"use client";

import React, { useState, useMemo } from "react";
import TalentCard from "./TalentCard";
import { StaggerContainer, ScaleReveal } from "./motion";
import type { Talent } from "@/lib/types";

interface RosterClientProps {
  talents: Talent[];
}

const TABS = [
  { id: "developing", label: "Developing" },
  { id: "established", label: "Established" },
];

export default function RosterClient({ talents }: RosterClientProps) {
  const [active, setActive] = useState("established");

  const filtered = useMemo(() => {
    return talents.filter((t) => t.categories.includes(active));
  }, [talents, active]);

  return (
    <div className="space-y-10">
      <div className="flex items-center justify-center gap-3">
        {TABS.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`px-6 py-2.5 font-display text-[0.82rem] font-bold uppercase tracking-[2px] border transition-colors cursor-pointer ${
                isActive
                  ? "border-[#E2B742] text-[#E2B742] bg-[#E2B742]/[0.05]"
                  : "border-[#1E1E1E] text-[#6B6B6B] hover:border-white/30 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-20 text-sm text-white/60">
          No talents in this category yet.
        </div>
      ) : (
        <StaggerContainer stagger={0.07} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((talent) => (
            <ScaleReveal key={talent.id}>
              <TalentCard talent={talent} />
            </ScaleReveal>
          ))}
        </StaggerContainer>
      )}
    </div>
  );
}
