"use client";

import React, { useMemo, useState } from "react";
import { Play, X, ExternalLink } from "lucide-react";
import { StaggerContainer, ScaleReveal } from "./motion";
import type { GalleryItem } from "@/lib/types";

interface GalleryGridProps {
  items: GalleryItem[];
}

export default function GalleryGrid({ items }: GalleryGridProps) {
  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((i) => set.add(i.category || "photo"));
    return ["all", ...Array.from(set)];
  }, [items]);

  const [active, setActive] = useState("all");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const visible =
    active === "all"
      ? items
      : items.filter((i) => (i.category || "photo") === active);

  const label = (c: string) =>
    c === "all" ? "All" : c.charAt(0).toUpperCase() + c.slice(1);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2.5">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActive(c)}
            className={`px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[2px] border transition-colors cursor-pointer ${
              active === c
                ? "bg-[#E2B742] border-[#E2B742] text-[#050505]"
                : "bg-transparent border-[#1E1E1E] text-[#6B6B6B] hover:border-[#E2B742] hover:text-[#E2B742]"
            }`}
          >
            {label(c)}
          </button>
        ))}
        <span className="ml-auto font-display text-xs uppercase tracking-[2px] text-[#6B6B6B]">
          {visible.length} {visible.length === 1 ? "item" : "items"}
        </span>
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-[#6B6B6B] py-16 text-center border border-[#1E1E1E]">
          No items in this category yet.
        </p>
      ) : (
        <StaggerContainer stagger={0.06} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {visible.map((item, index) => {
            const isDirectVideo =
              Boolean(item.video_url) &&
              /\.(mp4|webm|mov)(\?|$)/i.test(item.video_url!);
            const isExternalVideo = Boolean(item.video_url) && !isDirectVideo;
            const spanClass =
              index === 0 ? "sm:col-span-2 aspect-[16/10]" : "aspect-[4/5]";

            return (
              <ScaleReveal key={item.id} className={spanClass}>
                <figure
                  className={`group relative overflow-hidden bg-[#111111] border border-[#1E1E1E] hover:border-[#E2B742]/70 transition-colors w-full h-full`}
                >
                  {isDirectVideo ? (
                    <video
                      src={item.video_url}
                      poster={item.image_url}
                      muted
                      loop
                      playsInline
                      controls
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : isExternalVideo ? (
                    <a
                      href={item.video_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute inset-0 block"
                    >
                      <img
                        src={item.image_url}
                        alt={item.title || "Finish Media gallery"}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                      />
                      <span className="absolute top-4 right-4 w-10 h-10 bg-[#050505]/90 border border-[#E2B742] text-[#E2B742] flex items-center justify-center">
                        <Play className="w-4 h-4 fill-current" />
                      </span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setLightbox(item)}
                      className="absolute inset-0 block w-full h-full cursor-zoom-in text-left"
                      aria-label={item.title || "View image"}
                    >
                      <img
                        src={item.image_url}
                        alt={item.title || "Finish Media gallery"}
                        loading="lazy"
                        className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                      />
                    </button>
                  )}

                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent pt-12">
                    <p className="font-display text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E2B742]">
                      {item.category}
                    </p>
                    {item.title && (
                      <p className="font-display text-lg font-bold uppercase tracking-wide text-white mt-0.5">
                        {item.title}
                      </p>
                    )}
                  </figcaption>
                </figure>
              </ScaleReveal>
            );
          })}
        </StaggerContainer>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-[#050505]/95 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 w-10 h-10 border border-[#1E1E1E] bg-[#111111] text-white hover:border-[#E2B742] hover:text-[#E2B742] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-4xl w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={lightbox.image_url}
              alt={lightbox.title || "Finish Media gallery"}
              className="w-full max-h-[80vh] object-contain border border-[#1E1E1E] bg-[#0D0D0D]"
            />
            <div className="flex items-center justify-between text-xs text-[#9B9B9B]">
              <span className="font-display uppercase tracking-[2px] text-white font-semibold">
                {lightbox.title || "Finish Media"}
              </span>
              {lightbox.video_url && (
                <a
                  href={lightbox.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#E2B742] hover:underline"
                >
                  Open Link <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
