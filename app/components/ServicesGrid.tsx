"use client";

import React, { useState } from "react";
import { Users, TrendingUp, Calendar, Handshake, Truck } from "lucide-react";
import type { Service } from "@/lib/types";
import LogisticsFlyout from "./LogisticsFlyout";

interface ServicesGridProps {
  services: Service[];
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  "trending-up": TrendingUp,
  calendar: Calendar,
  handshake: Handshake,
  truck: Truck,
};

export default function ServicesGrid({ services }: ServicesGridProps) {
  const [logisticsOpen, setLogisticsOpen] = useState(false);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-3 border-t border-l border-[#1E1E1E]">
        {services.map((service) => {
          const Icon = ICONS[service.icon] || Users;
          if (service.isLogistics) {
            return (
              <button
                key={service.id}
                onClick={() => setLogisticsOpen(true)}
                className="group text-left px-10 py-12 bg-[#E2B742]/[0.045] border-r border-b border-[#1E1E1E] border-l-2 border-l-[#E2B742]/35 hover:bg-[#E2B742]/[0.08] hover:border-l-[#E2B742] transition-colors cursor-pointer"
              >
                <Icon className="w-[34px] h-[34px] text-[#E2B742] mb-7 transition-transform duration-300 group-hover:-translate-y-1" />
                <h3 className="font-display text-[1.6rem] font-bold uppercase tracking-[0.5px] text-white group-hover:text-[#E2B742] transition-colors mb-3.5">
                  {service.title}
                </h3>
                <p className="text-[0.88rem] font-light text-[#6B6B6B] leading-[1.75]">
                  {service.description}
                </p>
                <span className="inline-block mt-[18px] font-display text-[0.72rem] font-bold uppercase tracking-[3px] text-[#E2B742] opacity-80 group-hover:opacity-100 group-hover:tracking-[4px] transition-all">
                  View Details &rarr;
                </span>
              </button>
            );
          }
          return (
            <div
              key={service.id}
              className="px-10 py-12 border-r border-b border-[#1E1E1E] hover:bg-[#E2B742]/[0.025] transition-colors"
            >
              <Icon className="w-[34px] h-[34px] text-[#E2B742] mb-7" />
              <h3 className="font-display text-[1.6rem] font-bold uppercase tracking-[0.5px] text-white mb-3.5">
                {service.title}
              </h3>
              <p className="text-[0.88rem] font-light text-[#6B6B6B] leading-[1.75]">
                {service.description}
              </p>
            </div>
          );
        })}
      </div>
      <LogisticsFlyout
        open={logisticsOpen}
        onClose={() => setLogisticsOpen(false)}
      />
    </>
  );
}
