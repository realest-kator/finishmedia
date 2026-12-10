import React from "react";
import Link from "next/link";
import { ArrowRight, Target, Megaphone, BarChart3, ShieldCheck } from "lucide-react";
import PageHero from "@/app/components/PageHero";
import SectionHeader from "@/app/components/SectionHeader";
import PartnerForm from "@/app/components/PartnerForm";
import RevealSection from "@/app/components/RevealSection";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Partner With Us",
  description:
    "Partner with Finish Media for ambassadorial talent, brand activations, event production and campaign promotion.",
};

const BENEFITS = [
  {
    icon: Target,
    title: "Matched to Your Audience",
    text: "We pair brands with musicians, DJs, hypemen, and hosts whose audience and tone fit the product.",
  },
  {
    icon: Megaphone,
    title: "Campaign Promotion",
    text: "Every partnership is backed by release and event promotion across digital and live touchpoints.",
  },
  {
    icon: BarChart3,
    title: "Clear Deliverables",
    text: "Appearances, social deliverables, and event activations are scoped and tracked end to end.",
  },
  {
    icon: ShieldCheck,
    title: "Managed Execution",
    text: "Booking, contracts, scheduling, and show logistics handled by one accountable team.",
  },
];

export default function PartnerPage() {
  return (
    <>
      <PageHero
        title="Brand Partnerships"
        subtitle="Connect your brand with Finish Media talent for endorsements, live activations, and promotional campaigns."
        image="/images/finishmedia/partner-hero.png"
      />

      <section className="bg-[#050505] border-b border-[#1E1E1E]">
        <RevealSection className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 space-y-10">
          <SectionHeader
            title="Why Partner With Finish Media"
            description="Direct roster access, contract management, and production support."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#1E1E1E]">
            {BENEFITS.map((benefit) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={benefit.title}
                  className="p-7 bg-[#050505] border-r border-b border-[#1E1E1E]"
                >
                  <Icon className="w-7 h-7 text-[#E2B742] mb-5" />
                  <h3 className="font-display text-xl font-bold uppercase text-white mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm font-light text-[#6B6B6B] leading-relaxed">
                    {benefit.text}
                  </p>
                </div>
              );
            })}
          </div>
        </RevealSection>
      </section>

      <section className="bg-[#0D0D0D]">
        <RevealSection className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24">
          <div className="grid lg:grid-cols-[1fr_1.3fr] gap-10 lg:gap-16 items-start">
            <div className="space-y-6">
              <SectionHeader
                title="Campaign Brief"
                description="Share your brand, timeline, and preferred talent category. We will reply within 48 hours."
              />
              <div className="space-y-3 pt-2">
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#6B6B6B]">
                  Need a direct booking instead?
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-[2px] text-[#E2B742] hover:gap-3 transition-all"
                >
                  Go to Booking Flow
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="p-6 sm:p-8 bg-[#111111] border border-[#1E1E1E]">
              <PartnerForm />
            </div>
          </div>
        </RevealSection>
      </section>
    </>
  );
}
