"use client";

import React from "react";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export type FormState = "idle" | "loading" | "success" | "error";

interface FormStatusBannerProps {
  state: FormState;
  message?: string;
}

export default function FormStatusBanner({
  state,
  message,
}: FormStatusBannerProps) {
  if (state === "idle") return null;

  if (state === "loading") {
    return (
      <p className="flex items-center gap-2 text-sm text-[#6B6B6B]">
        <Loader2 className="w-4 h-4 animate-spin text-[#E2B742]" />
        {message || "Sending..."}
      </p>
    );
  }

  if (state === "success") {
    return (
      <p className="flex items-start gap-2 text-sm text-white font-medium">
        <CheckCircle2 className="w-4 h-4 text-[#E2B742] shrink-0 mt-0.5" />
        {message}
      </p>
    );
  }

  return (
    <p className="flex items-start gap-2 text-sm text-red-400 font-medium">
      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
      {message}
    </p>
  );
}

export const inputClass =
  "w-full px-4 py-3 text-sm bg-[#050505] text-white border border-[#1E1E1E] focus:border-[#E2B742] outline-none transition-colors placeholder:text-[#6B6B6B]";

export const labelClass =
  "block font-display text-[11px] font-bold uppercase tracking-[0.18em] text-[#6B6B6B] mb-2";

export const submitClass =
  "w-full py-3.5 bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[3px] inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer";
