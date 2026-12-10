import React from "react";
import PageHero from "@/app/components/PageHero";
import RosterClient from "@/app/components/RosterClient";
import { getTalents } from "@/lib/finishMediaData";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Roster",
  description:
    "Explore the Finish Media roster of established and developing musicians, dancers, actors, models, and creative artists.",
};

export default async function RosterPage() {
  const talents = await getTalents();
  const heroImage =
    talents.find((t) => t.cover_image)?.cover_image ||
    "/images/finishmedia/homepage-hero-model.png";

  return (
    <>
      <PageHero
        title="The talent that defines Finish Media"
        subtitle="From established stars to emerging voices, meet the artists shaping the future of African creativity."
        image={heroImage}
      />
      <section className="bg-[#0a0a0a]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 py-12 sm:py-16">
          <RosterClient talents={talents} />
        </div>
      </section>
    </>
  );
}
