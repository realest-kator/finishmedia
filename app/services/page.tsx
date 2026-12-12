import React from "react";
import Link from "next/link";
import { ArrowRight, Users, TrendingUp, Calendar, Handshake, Truck, Mic2, Camera, Tv2, UserSquare2 } from "lucide-react";
import PageHero from "@/app/components/PageHero";
import SectionHeader from "@/app/components/SectionHeader";
import { SERVICES } from "@/app/data/finishmedia";
import { FadeUp } from "@/app/components/motion";
import {
  AnimatedServicesGrid,
  AnimatedServicesGridItem,
  AnimatedTalentTypesGrid,
  AnimatedTalentTypeItem,
  AnimatedDetailRow,
  AnimatedProcessGrid,
  AnimatedProcessItem,
  AnimatedTestimonialsGrid,
  AnimatedTestimonialCard,
} from "@/app/components/ServicesAnimated";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Services",
  description:
    "Talent management, promotions, event production, ambassadorial partnerships and logistics from Finish Media.",
};

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  "trending-up": TrendingUp,
  calendar: Calendar,
  handshake: Handshake,
  truck: Truck,
  mic: Mic2,
  camera: Camera,
  tv: Tv2,
  model: UserSquare2,
};

const DETAILS: Record<string, { points: string[]; cta: { label: string; href: string } }> = {
  "talent-management": {
    points: [
      "Full artist representation and contract negotiation",
      "Release planning, distribution and promotion strategy",
      "Brand deal sourcing, vetting and management",
      "Career coaching, image direction and media training",
    ],
    cta: { label: "View the roster", href: "/roster" },
  },
  promotions: {
    points: [
      "Campaign concepts and roll-out strategy",
      "Digital, OOH and broadcast media buying",
      "Content production for artist and brand channels",
      "Performance tracking across every channel",
    ],
    cta: { label: "See upcoming events", href: "/events" },
  },
  events: {
    points: [
      "Concerts, album launches and private functions",
      "Brand activations and product launches",
      "Full technical production and stage design",
      "Artist booking, show calling and on-site management",
    ],
    cta: { label: "Browse events", href: "/events" },
  },
  ambassadorial: {
    points: [
      "Talent-to-brand matching based on values and reach",
      "Endorsement deal structuring and negotiation",
      "Campaign appearance scheduling and management",
      "Post-campaign reporting and brand safety oversight",
    ],
    cta: { label: "Partner with us", href: "/partner" },
  },
  logistics: {
    points: [
      "Freight, haulage and equipment transport",
      "Tour and event logistics coordination",
      "Supply-chain management for the creative industry",
      "Nationwide and cross-border delivery",
    ],
    cta: { label: "Talk to logistics", href: "/contact" },
  },
};

const TALENT_TYPES = [
  {
    icon: Mic2,
    title: "Musicians & Singers",
    desc: "Recording artists, vocalists, and live performers for brand soundtracks, events, jingles, and full music video productions.",
  },
  {
    icon: UserSquare2,
    title: "Models",
    desc: "Curated professional models for editorial, commercial, runway, and digital campaigns.",
  },
  {
    icon: Camera,
    title: "Actors & Vloggers",
    desc: "Trained acting talent and video content creators for film, OTT, branded content, and social media productions.",
  },
  {
    icon: Tv2,
    title: "TV & Media Talent",
    desc: "Production support and talent placement for television series, reality shows, and branded content.",
  },
  {
    icon: Users,
    title: "MCs & Hypemen",
    desc: "Elite event hosts, hypemen, and MCs with international stage presence for shows of any scale.",
  },
  {
    icon: Handshake,
    title: "Brand Ambassadors",
    desc: "Long-term ambassadorial talent matched to your brand values, audience, and campaign timeline.",
  },
];

const TESTIMONIALS = [
  {
    text: "Working with Finish Media completely transformed how our brand appears on social media. Their talent network and creative execution are second to none.",
    name: "Victoria Berry",
    role: "Brand Manager, Luxe Co.",
  },
  {
    text: "The team delivered results beyond our expectations. Our influencer campaign generated a 340% increase in engagement in just six weeks.",
    name: "Corey Williams",
    role: "CEO, TrendWave",
  },
  {
    text: "Professional, creative, and highly responsive. Finish Media handled our full production from concept to delivery. Highly recommended.",
    name: "Joey Patterson",
    role: "Creative Director, Apex Media",
  },
];

const PROCESS = [
  {
    step: "01",
    title: "Discovery",
    text: "We listen first, understanding your goals, audience and constraints before recommending anything.",
  },
  {
    step: "02",
    title: "Strategy",
    text: "A clear, costed plan built around outcomes, timelines and the realities of the market.",
  },
  {
    step: "03",
    title: "Execution",
    text: "Our team handles bookings, production, promotion and logistics end to end.",
  },
  {
    step: "04",
    title: "Results",
    text: "We measure what matters and keep the relationship long after the campaign ends.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="What We Do"
        title="One agency. Every side of the entertainment business."
        subtitle="From first discovery to the final encore, Finish Media brings talent, brand and production under one roof so nothing falls between the cracks."
        image="/images/finishmedia/services-hero.png"
      />

      {/* Core Services grid */}
      <section className="bg-[#050505]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 space-y-10">
          <FadeUp>
            <SectionHeader
              eyebrow="Core Services"
              title="Five disciplines, one standard of excellence"
              description="Every service below is delivered by the same accountable team, with the same attention to detail."
            />
          </FadeUp>
          <AnimatedServicesGrid>
            {SERVICES.map((service) => {
              const Icon = ICONS[service.icon] || Users;
              return (
                <AnimatedServicesGridItem key={service.id}>
                  <div
                    className={`px-10 py-12 border-r border-b border-[#1E1E1E] transition-colors h-full ${
                      service.isLogistics
                        ? "bg-[#E2B742]/[0.045] border-l-2 border-l-[#E2B742]/35 hover:bg-[#E2B742]/[0.08]"
                        : "bg-[#050505] hover:bg-[#E2B742]/[0.025]"
                    }`}
                  >
                    {service.isLogistics ? (
                      <img
                        src="/images/finishmedia/finish-logistics-logo.png"
                        alt="Finish Logistics"
                        className="h-10 w-auto object-contain mb-7 brightness-0 invert"
                      />
                    ) : (
                      <Icon className="w-[34px] h-[34px] text-[#E2B742] mb-7" />
                    )}
                    <h3 className="font-display text-[1.6rem] font-extrabold uppercase tracking-[0.5px] text-white mb-3.5">
                      {service.title}
                    </h3>
                    <p className="text-[0.88rem] font-light text-[#6B6B6B] leading-[1.75]">
                      {service.description}
                    </p>
                  </div>
                </AnimatedServicesGridItem>
              );
            })}
          </AnimatedServicesGrid>
        </div>
      </section>

      {/* Talent types */}
      <section className="bg-[#0D0D0D] border-y border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 space-y-10">
          <FadeUp>
            <SectionHeader
              eyebrow="What We Do"
              title="Drawing attention to your brand."
              description="Access to the full spectrum of creative and entertainment talent, all managed under one roof."
            />
          </FadeUp>
          <AnimatedTalentTypesGrid>
            {TALENT_TYPES.map((t) => (
              <AnimatedTalentTypeItem key={t.title}>
                <div className="px-8 py-10 border-r border-b border-[#1E1E1E] bg-[#0D0D0D] hover:bg-[#E2B742]/[0.025] transition-colors">
                  <t.icon className="w-7 h-7 text-[#E2B742] mb-5" />
                  <h3 className="font-display text-lg font-extrabold uppercase tracking-[0.5px] text-white mb-2">
                    {t.title}
                  </h3>
                  <p className="text-sm font-light text-[#6B6B6B] leading-relaxed">{t.desc}</p>
                </div>
              </AnimatedTalentTypeItem>
            ))}
          </AnimatedTalentTypesGrid>
        </div>
      </section>

      {/* In Detail */}
      <section className="bg-[#050505] border-b border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 space-y-14">
          <FadeUp>
            <SectionHeader
              eyebrow="In Detail"
              title="What you actually get"
              description="No vague promises. Here is what is included when you engage Finish Media."
            />
          </FadeUp>
          {SERVICES.map((service, index) => {
            const Icon = ICONS[service.icon] || Users;
            const detail = DETAILS[service.id];
            return (
              <AnimatedDetailRow
                key={service.id}
                className="grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-16 items-start pb-10 border-b border-[#1E1E1E] last:border-b-0 last:pb-0"
              >
                <div className="flex items-start gap-4">
                  <span className="font-display text-4xl font-black text-[#E2B742]/30 leading-none">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold uppercase text-white flex items-center gap-3">
                      <Icon className="w-5 h-5 text-[#E2B742]" />
                      {service.title}
                    </h3>
                    <p className="text-sm font-light text-[#6B6B6B] mt-2 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
                <div className="lg:pt-2">
                  <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3">
                    {detail.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm font-light text-white/85">
                        <span className="mt-[7px] w-1.5 h-1.5 shrink-0 bg-[#E2B742]" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={detail.cta.href}
                    className="inline-flex items-center gap-2 mt-6 font-display text-xs font-bold uppercase tracking-[2px] text-[#E2B742] hover:gap-3 transition-all"
                  >
                    {detail.cta.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </AnimatedDetailRow>
            );
          })}
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-[#050505] text-white border-b border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 space-y-12">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-8 lg:gap-16">
            <FadeUp>
              <div>
                <p className="font-display text-[11px] font-bold uppercase tracking-[0.25em] text-[#E2B742]">
                  How We Work
                </p>
                <h2 className="font-display text-4xl sm:text-5xl font-black uppercase mt-4 leading-[1.02]">
                  A process you can
                  <br />
                  actually follow
                </h2>
              </div>
            </FadeUp>
            <AnimatedProcessGrid>
              {PROCESS.map((p) => (
                <AnimatedProcessItem key={p.step}>
                  <div className="space-y-2 border-l border-[#1E1E1E] pl-5">
                    <p className="font-display text-xs font-bold tracking-[0.2em] text-[#E2B742]">{p.step}</p>
                    <h3 className="font-display text-2xl font-extrabold uppercase text-white">{p.title}</h3>
                    <p className="text-sm font-light text-[#6B6B6B] leading-relaxed">{p.text}</p>
                  </div>
                </AnimatedProcessItem>
              ))}
            </AnimatedProcessGrid>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-[#0D0D0D] border-b border-[#1E1E1E]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 space-y-10">
          <FadeUp>
            <SectionHeader
              eyebrow="Testimonials"
              title="What they say about us"
            />
          </FadeUp>
          <AnimatedTestimonialsGrid>
            {TESTIMONIALS.map((t) => (
              <AnimatedTestimonialCard key={t.name}>
                <div className="relative bg-[#111111] border border-[#1E1E1E] p-8 space-y-4 hover:border-[#E2B742]/40 transition-colors">
                  <div className="flex gap-1" aria-label="5 stars">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-4 h-4 text-[#E2B742]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-sm font-light text-white/75 leading-relaxed italic">
                    &ldquo;{t.text}&rdquo;
                  </p>
                  <div className="pt-2 border-t border-[#1E1E1E]">
                    <p className="font-display text-sm font-bold uppercase text-white">{t.name}</p>
                    <p className="text-xs text-[#6B6B6B] mt-0.5">{t.role}</p>
                  </div>
                  <span className="absolute bottom-4 right-6 font-display text-7xl font-black text-[#E2B742]/[0.07] leading-none select-none" aria-hidden="true">&ldquo;</span>
                </div>
              </AnimatedTestimonialCard>
            ))}
          </AnimatedTestimonialsGrid>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0D0D0D]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-[60px] py-16 sm:py-24 text-center space-y-6">
          <FadeUp>
            <SectionHeader
              eyebrow="Get Started"
              title="Tell us what you need"
              description="Share the brief and we will come back with a plan, a timeline and a number."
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
                href="/partner"
                className="inline-flex items-center gap-2 px-9 py-[15px] border border-[#1E1E1E] text-[#6B6B6B] hover:border-white hover:text-white font-display text-[0.8rem] font-bold uppercase tracking-[3px] transition-colors"
              >
                Partner With Us
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  );
}
