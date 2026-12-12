"use client";

import React, { useMemo, useState, useEffect, useCallback, useRef } from "react";
import { Play, X, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";
import { StaggerContainer, ScaleReveal } from "./motion";
import type { GalleryItem } from "@/lib/types";

interface GalleryGridProps {
  items: GalleryItem[];
}

// ── Embed detection ──────────────────────────────────────────────────────────

function getYouTubeId(url: string): string | null {
  const m =
    url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/) ||
    url.match(/youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
}

function getInstagramUrl(url: string): string | null {
  if (/instagram\.com\/(p|reel|tv)\//.test(url)) return url;
  return null;
}

function getVimeoId(url: string): string | null {
  const m = url.match(/vimeo\.com\/(\d+)/);
  return m ? m[1] : null;
}

function isDirectVideo(url: string): boolean {
  return /\.(mp4|webm|mov|ogg)(\?|$)/i.test(url);
}

type EmbedType = "direct-video" | "youtube" | "instagram" | "vimeo" | "external" | "image";

function detectEmbed(item: GalleryItem): EmbedType {
  const videoUrl = item.video_url || "";
  const embedCode = item.video_embed || "";

  if (videoUrl) {
    if (isDirectVideo(videoUrl)) return "direct-video";
    if (getYouTubeId(videoUrl)) return "youtube";
    if (getInstagramUrl(videoUrl)) return "instagram";
    if (getVimeoId(videoUrl)) return "vimeo";
    return "external";
  }
  if (embedCode) {
    if (embedCode.includes("youtube.com") || embedCode.includes("youtu.be")) return "youtube";
    if (embedCode.includes("instagram.com")) return "instagram";
    if (embedCode.includes("vimeo.com")) return "vimeo";
    // raw embed HTML — will be rendered via dangerouslySetInnerHTML
    return "external";
  }
  return "image";
}

// ── Lightbox media renderer ──────────────────────────────────────────────────

function LightboxMedia({ item }: { item: GalleryItem }) {
  const type = detectEmbed(item);
  const videoUrl = item.video_url || "";
  const embedCode = item.video_embed || "";

  if (type === "direct-video") {
    return (
      <video
        src={videoUrl}
        poster={item.image_url}
        controls
        autoPlay
        className="w-full max-h-[75vh] bg-black"
        style={{ aspectRatio: "16/9" }}
      />
    );
  }

  if (type === "youtube") {
    const id = getYouTubeId(videoUrl || embedCode);
    if (id) {
      return (
        <div className="w-full" style={{ aspectRatio: "16/9" }}>
          <iframe
            src={`https://www.youtube.com/embed/${id}?autoplay=1&rel=0`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
            title={item.title || "YouTube video"}
          />
        </div>
      );
    }
  }

  if (type === "instagram") {
    const url = getInstagramUrl(videoUrl);
    if (url) {
      // Normalize to embed URL
      const embedUrl = url.replace(/(\/p\/|\/reel\/|\/tv\/)([^/?]+).*/, "$1$2/embed/");
      return (
        <div className="w-full flex justify-center bg-[#0D0D0D]" style={{ minHeight: "480px" }}>
          <iframe
            src={embedUrl}
            allowFullScreen
            scrolling="no"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            className="border-0"
            style={{ width: "400px", maxWidth: "100%", minHeight: "480px" }}
            title={item.title || "Instagram post"}
          />
        </div>
      );
    }
  }

  if (type === "vimeo") {
    const id = getVimeoId(videoUrl || embedCode);
    if (id) {
      return (
        <div className="w-full" style={{ aspectRatio: "16/9" }}>
          <iframe
            src={`https://player.vimeo.com/video/${id}?autoplay=1`}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            className="w-full h-full border-0"
            title={item.title || "Vimeo video"}
          />
        </div>
      );
    }
  }

  // Raw embed HTML (e.g. Instagram blockquote, Twitter oEmbed)
  if (type === "external" && embedCode) {
    return (
      <div
        className="w-full flex justify-center bg-[#0D0D0D] p-4 overflow-auto"
        style={{ minHeight: "300px" }}
        dangerouslySetInnerHTML={{ __html: embedCode }}
      />
    );
  }

  // Fallback / image
  return (
    <img
      src={item.image_url}
      alt={item.title || "Finish Media gallery"}
      className="w-full max-h-[80vh] object-contain"
    />
  );
}

// ── Main component ───────────────────────────────────────────────────────────

export default function GalleryGrid({ items }: GalleryGridProps) {
  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((i) => set.add(i.category || "photo"));
    return ["all", ...Array.from(set)];
  }, [items]);

  const [activeCategory, setActiveCategory] = useState("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const visible = useMemo(
    () =>
      activeCategory === "all"
        ? items
        : items.filter((i) => (i.category || "photo") === activeCategory),
    [items, activeCategory]
  );

  const isOpen = lightboxIndex !== null;
  const current = isOpen ? visible[lightboxIndex!] : null;

  const openAt = (idx: number) => setLightboxIndex(idx);
  const close = useCallback(() => setLightboxIndex(null), []);

  const prev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + visible.length) % visible.length));
  }, [visible.length]);

  const next = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % visible.length));
  }, [visible.length]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, prev, next, close]);

  // Lock body scroll when lightbox open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  // Swipe handling
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
    touchStartX.current = null;
  };

  const label = (c: string) =>
    c === "all" ? "All" : c.charAt(0).toUpperCase() + c.slice(1);

  return (
    <div className="space-y-8">
      {/* Category filter — no item count */}
      <div className="flex flex-wrap items-center gap-2.5">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => { setActiveCategory(c); setLightboxIndex(null); }}
            className={`px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[2px] border transition-colors cursor-pointer ${
              activeCategory === c
                ? "bg-[#E2B742] border-[#E2B742] text-[#050505]"
                : "bg-transparent border-[#1E1E1E] text-[#6B6B6B] hover:border-[#E2B742] hover:text-[#E2B742]"
            }`}
          >
            {label(c)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="text-sm text-[#6B6B6B] py-16 text-center border border-[#1E1E1E]">
          No items in this category yet.
        </p>
      ) : (
        <StaggerContainer stagger={0.06} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {visible.map((item, idx) => {
            const type = detectEmbed(item);
            const hasVideo = type !== "image";

            return (
              <ScaleReveal key={item.id} className="aspect-square">
                <figure className="group relative overflow-hidden bg-[#111111] border border-[#1E1E1E] hover:border-[#E2B742]/70 transition-colors w-full h-full">
                  <button
                    type="button"
                    onClick={() => openAt(idx)}
                    className="absolute inset-0 block w-full h-full cursor-zoom-in text-left"
                    aria-label={item.title || "View item"}
                  >
                    <img
                      src={item.image_url}
                      alt={item.title || "Finish Media gallery"}
                      loading="lazy"
                      className="w-full h-full object-cover object-top opacity-90 group-hover:scale-105 transition-transform duration-700"
                    />
                    {hasVideo && (
                      <span className="absolute top-3 right-3 w-9 h-9 bg-[#050505]/90 border border-[#E2B742] text-[#E2B742] flex items-center justify-center">
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </span>
                    )}
                  </button>

                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-[#050505] via-[#050505]/60 to-transparent pt-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="font-display text-[9px] font-semibold uppercase tracking-[0.22em] text-[#E2B742]">
                      {item.category}
                    </p>
                    {item.title && (
                      <p className="font-display text-sm font-bold uppercase tracking-wide text-white mt-0.5 truncate">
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

      {/* ── Lightbox ── */}
      {isOpen && current && (
        <div
          className="fixed inset-0 z-50 bg-[#050505]/98 flex flex-col"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between px-5 py-4 shrink-0">
            <div className="text-xs text-[#6B6B6B] font-display uppercase tracking-[2px]">
              {lightboxIndex! + 1} / {visible.length}
            </div>
            <div className="flex items-center gap-3">
              {current.video_url && !isDirectVideo(current.video_url) && (
                <a
                  href={current.video_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#6B6B6B] hover:text-[#E2B742] transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open original
                </a>
              )}
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="w-9 h-9 border border-[#1E1E1E] bg-[#111111] text-white hover:border-[#E2B742] hover:text-[#E2B742] flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Media area */}
          <div className="flex-1 flex items-center justify-center min-h-0 px-14 sm:px-20 relative">
            {/* Prev button */}
            <button
              type="button"
              onClick={prev}
              aria-label="Previous"
              className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-[#111111]/90 border border-[#1E1E1E] hover:border-[#E2B742] text-white hover:text-[#E2B742] flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>

            {/* Content */}
            <div
              className="w-full max-w-4xl max-h-full overflow-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <LightboxMedia item={current} />
            </div>

            {/* Next button */}
            <button
              type="button"
              onClick={next}
              aria-label="Next"
              className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-[#111111]/90 border border-[#1E1E1E] hover:border-[#E2B742] text-white hover:text-[#E2B742] flex items-center justify-center transition-colors cursor-pointer z-10"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Bottom caption */}
          {(current.title || current.category) && (
            <div className="shrink-0 px-5 py-4 border-t border-[#1E1E1E] flex items-center gap-4">
              {current.category && (
                <span className="font-display text-[10px] font-bold uppercase tracking-[0.22em] text-[#E2B742]">
                  {current.category}
                </span>
              )}
              {current.title && (
                <span className="font-display text-sm font-bold uppercase tracking-wide text-white">
                  {current.title}
                </span>
              )}
            </div>
          )}

          {/* Thumbnail strip */}
          <div className="shrink-0 px-4 pb-4 overflow-x-auto">
            <div className="flex gap-2 w-max mx-auto">
              {visible.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className={`w-14 h-14 shrink-0 overflow-hidden border-2 transition-colors cursor-pointer ${
                    idx === lightboxIndex
                      ? "border-[#E2B742]"
                      : "border-transparent opacity-50 hover:opacity-100"
                  }`}
                  aria-label={item.title || `Item ${idx + 1}`}
                >
                  <img
                    src={item.image_url}
                    alt=""
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Click outside to close */}
          <div
            className="absolute inset-0 -z-10"
            onClick={close}
            aria-hidden="true"
          />
        </div>
      )}
    </div>
  );
}
