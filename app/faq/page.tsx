import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/app/components/PageHero";
import SectionHeader from "@/app/components/SectionHeader";
import FaqAccordion from "@/app/components/FaqAccordion";
import { FAQ_ITEMS } from "@/app/data/finishmedia";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about booking talent, joining the Finish Media roster, event production, partnerships and logistics.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="FAQ"
        title="Questions, answered"
        subtitle="Everything you might want to know before working with Finish Media. If your question is not here, just ask us directly."
        image="/images/finishmedia/faq-hero.png"
      />

      <section className="bg-[#F6F4EF]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 space-y-10">
          <SectionHeader
            title="Everything you need to know"
            description="Tap any question to expand the answer."
            variant="light"
          />
          <FaqAccordion items={FAQ_ITEMS} variant="light" />
        </div>
      </section>

      <section className="bg-[#0D0D0D] border-t border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 text-center space-y-6">
          <SectionHeader
            eyebrow="Still Stuck?"
            title="Talk to a human"
            description="Send us your question and our team will respond within 48 hours."
            align="center"
          />
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-9 py-[15px] bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
            >
              Contact Us
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-9 py-[15px] border border-[#1E1E1E] text-[#6B6B6B] hover:border-white hover:text-white font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

