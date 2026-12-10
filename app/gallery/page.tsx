import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/app/components/PageHero";
import SectionHeader from "@/app/components/SectionHeader";
import GalleryGrid from "@/app/components/GalleryGrid";
import { getGallery } from "@/lib/finishMediaData";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Gallery",
  description:
    "Moments from Finish Media: live shows, studio sessions, editorials, choreography and behind the scenes.",
};

export default async function GalleryPage() {
  const items = await getGallery();

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments from the stage and the studio"
        subtitle="A visual record of the work: live shows, studio sessions, editorials and the moments in between."
        image="/images/finishmedia/gallery-hero.png"
      />

      <section className="bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 space-y-10">
          <SectionHeader
            eyebrow="In Frames"
            title="The Finish Media archive"
            description="Filter by category to explore our work across events, studio, editorial and performance."
          />
          <GalleryGrid items={items} />
        </div>
      </section>

      <section className="bg-[#0D0D0D] border-t border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 text-center space-y-6">
          <SectionHeader
            eyebrow="Work With Us"
            title="Ready to create the next moment?"
            description="Book a talent for your campaign, launch or event."
            align="center"
          />
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-9 py-[15px] bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
            >
              Book Talent
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/events"
              className="inline-flex items-center gap-2 px-9 py-[15px] border border-[#1E1E1E] text-[#6B6B6B] hover:border-white hover:text-white font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
            >
              See Upcoming Events
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

