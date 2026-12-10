import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ArrowRight } from "lucide-react";
import PageHero from "@/app/components/PageHero";
import RevealSection from "@/app/components/RevealSection";
import ContactForm from "@/app/components/ContactForm";
import { brand } from "@/lib/brand";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Contact",
  description:
    "Book talent, request event production or start a conversation with the Finish Media team. We respond within 48 hours.",
};

const CONTACT_CARDS = [
  {
    icon: Mail,
    label: "General enquiries",
    value: brand.email,
    href: `mailto:${brand.email}`,
  },
  {
    icon: Phone,
    label: "Logistics desk",
    value: brand.logistics.whatsappDisplay,
    href: `https://wa.me/${brand.logistics.whatsapp}`,
    external: true,
  },
  {
    icon: MapPin,
    label: "Studio",
    value: brand.location,
  },
  {
    icon: Clock,
    label: "Office hours",
    value: brand.hours,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Book Talent or Start a Project"
        subtitle="Answer four quick questions and send your brief directly to our booking desk or WhatsApp."
        image="/images/finishmedia/services-hero.png"
      />

      <section className="bg-[#050505]">
        <RevealSection className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24">
          <div className="grid lg:grid-cols-[1fr_1.25fr] gap-10 lg:gap-16 items-start">
            <div className="space-y-8">
              <div className="border-b border-[#1E1E1E] pb-6">
                <h2 className="font-display text-4xl sm:text-5xl font-bold uppercase tracking-[-0.5px] leading-none text-white">
                  Direct Channels
                </h2>
                <p className="text-sm sm:text-base text-[#6B6B6B] font-light leading-relaxed mt-3">
                  Complete the short brief or reach our booking and logistics desks directly.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {CONTACT_CARDS.map((card) => {
                  const Icon = card.icon;
                  const inner = (
                    <>
                      <Icon className="w-5 h-5 text-[#E2B742] mb-3" />
                      <p className="font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B6B6B]">
                        {card.label}
                      </p>
                      <p className="text-sm font-medium text-white mt-1 break-words">
                        {card.value}
                      </p>
                    </>
                  );
                  return card.href ? (
                    <a
                      key={card.label}
                      href={card.href}
                      target={card.external ? "_blank" : undefined}
                      rel={card.external ? "noopener noreferrer" : undefined}
                      className="p-5 bg-[#111111] border border-[#1E1E1E] hover:border-[#E2B742] transition-colors block"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div
                      key={card.label}
                      className="p-5 bg-[#111111] border border-[#1E1E1E]"
                    >
                      {inner}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-6 sm:p-8 bg-[#0D0D0D] border border-[#1E1E1E]">
              <ContactForm />
            </div>
          </div>
        </RevealSection>
      </section>

      <section className="bg-[#0D0D0D] border-t border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-14 sm:py-20 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-white">
            Explore the Roster &amp; Partnerships
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/roster"
              className="inline-flex items-center gap-2 px-9 py-[15px] bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
            >
              Browse the Roster
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/partner"
              className="inline-flex items-center gap-2 px-9 py-[15px] border border-[#1E1E1E] text-[#6B6B6B] hover:border-white hover:text-white font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
