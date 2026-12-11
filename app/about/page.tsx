import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/app/components/PageHero";
import SectionHeader from "@/app/components/SectionHeader";
import { ABOUT_VALUES } from "@/app/data/about";
import { getSettings } from "@/lib/finishMediaData";
import { FadeUp, FadeIn, StaggerContainer, StaggerItem } from "@/app/components/motion";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About",
  description:
    "Finish Media is a talent management, event production, and logistics agency representing musicians, DJs, hypemen, actors, and creative talent.",
};

export default async function AboutPage() {
  const settings = await getSettings();

  return (
    <>
      <PageHero
        title="About Finish Media"
        subtitle={
          settings.manifesto ||
          "Talent management, live event production, promotions, and freight logistics under one roof."
        }
        image="/images/finishmedia/about-hero.png"
      />

      {/* Story section */}
      <section className="bg-[#F6F4EF] border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24">
          <div className="grid lg:grid-cols-[340px_1fr] gap-10 lg:gap-16 items-start">
            <FadeIn className="space-y-4">
              <p className="font-display text-[0.65rem] font-bold uppercase tracking-[5px] text-[#B88917] border-t border-[#B88917] pt-2">
                Our Story
              </p>
              <div className="border border-[#E2DFD7] bg-white overflow-hidden">
                <img
                  src="/images/finishmedia/about-team.png"
                  alt="Finish Media team"
                  className="w-full h-auto object-cover"
                />
              </div>
            </FadeIn>
            <FadeUp delay={0.1} className="space-y-6 text-[15px] font-light text-[#555552] leading-relaxed lg:pt-6">
              <p className="font-display text-2xl sm:text-3xl text-[#0A0A0A] leading-[1.2] font-normal">
                Finish Media represents recording artists, DJs, hypemen, hosts,
                and management talent across the United States, Nigeria, and
                international stages.
              </p>
              <p>
                From booking tours, album release parties, and festival
                appearances to running targeted single promotions and cross-border
                freight through Finish Logistics, our team handles the work
                behind the spotlight.
              </p>
              <p>
                Every artist on our roster — from established headliners to
                developing voices — receives hands-on career direction, booking
                representation, and production support.
              </p>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* Values section */}
      <section className="bg-white border-b border-[#E2DFD7]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 space-y-10">
          <FadeUp>
            <SectionHeader
              title="How We Operate"
              description="What guides our roster management, live shows, and brand deals."
              variant="light"
            />
          </FadeUp>
          <StaggerContainer stagger={0.09} className="grid sm:grid-cols-2 border-t border-l border-[#E2DFD7]">
            {ABOUT_VALUES.map((value) => {
              const Icon = value.icon;
              return (
                <StaggerItem key={value.title}>
                  <div className="p-8 bg-white border-r border-b border-[#E2DFD7]">
                    <Icon className="w-7 h-7 text-[#B88917] mb-5" />
                    <h3 className="font-display text-2xl font-bold uppercase text-[#0A0A0A] mb-2">
                      {value.title}
                    </h3>
                    <p className="text-sm font-light text-[#555552] leading-relaxed">
                      {value.text}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* CTA section */}
      <section className="bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 text-center space-y-6">
          <FadeUp>
            <SectionHeader
              title="Work With Finish Media"
              description="Book an artist from our roster or inquire about event production and promotions."
              align="center"
            />
          </FadeUp>
          <FadeUp delay={0.1}>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-9 py-[15px] bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
              >
                Book Talent
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/roster"
                className="inline-flex items-center gap-2 px-9 py-[15px] border border-[#1E1E1E] text-[#6B6B6B] hover:border-white hover:text-white font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
              >
                Meet the Roster
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
