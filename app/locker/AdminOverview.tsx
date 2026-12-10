"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Loader2, AlertCircle, RefreshCw } from "lucide-react";

interface Stats {
  talents: number;
  publishedTalents: number;
  events: number;
  upcomingEvents: number;
  promotions: number;
  gallery: number;
  posts: number;
  publishedPosts: number;
  contactSubmissions: number;
  partnerSubmissions: number;
  talentApplications: number;
}

const EMPTY: Stats = {
  talents: 0,
  publishedTalents: 0,
  events: 0,
  upcomingEvents: 0,
  promotions: 0,
  gallery: 0,
  posts: 0,
  publishedPosts: 0,
  contactSubmissions: 0,
  partnerSubmissions: 0,
  talentApplications: 0,
};

const CARDS: { key: keyof Stats; label: string; sub: string }[] = [
  { key: "talents", label: "Talents", sub: "on the roster" },
  { key: "publishedTalents", label: "Published", sub: "talents live" },
  { key: "events", label: "Events", sub: "total recorded" },
  { key: "upcomingEvents", label: "Upcoming", sub: "events ahead" },
  { key: "promotions", label: "Promotions", sub: "active campaigns" },
  { key: "gallery", label: "Gallery", sub: "images uploaded" },
  { key: "posts", label: "Blog Posts", sub: "written" },
  { key: "publishedPosts", label: "Published", sub: "posts live" },
  { key: "contactSubmissions", label: "Enquiries", sub: "contact messages" },
  { key: "partnerSubmissions", label: "Partners", sub: "partnership requests" },
  { key: "talentApplications", label: "Applications", sub: "roster requests" },
];

export default function AdminOverview() {
  const [stats, setStats] = useState<Stats>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/finishmedia/stats", { cache: "no-store" });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setError(payload?.error || "Failed to load statistics.");
        return;
      }
      setStats({ ...EMPTY, ...(payload?.data || {}) });
    } catch {
      setError("Network error while loading statistics.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold text-[#1a1a1a]">
          Dashboard Overview
        </h2>
        <button
          type="button"
          onClick={load}
          className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium border border-[rgba(26,26,26,0.14)] text-[#666662] hover:border-[#F24E1E] hover:text-[#F24E1E] transition-colors cursor-pointer"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
          Refresh
        </button>
      </div>

      {error && (
        <p className="flex items-start gap-2 text-sm text-[#D13D12] font-medium">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          {error}
        </p>
      )}

      {loading ? (
        <p className="flex items-center gap-2 py-16 text-sm text-[#666662]">
          <Loader2 className="w-4 h-4 animate-spin text-[#F24E1E]" />
          Loading statistics…
        </p>
      ) : (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CARDS.map((card) => (
            <div
              key={card.label + card.key}
              className="p-5 bg-white border border-[rgba(26,26,26,0.08)]"
            >
              <p className="font-display text-3xl font-semibold text-[#1a1a1a]">
                {stats[card.key]}
              </p>
              <p className="mt-1 text-sm font-medium text-[#F24E1E]">{card.label}</p>
              <p className="text-xs text-[#757575]">{card.sub}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

