"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from "lucide-react";
import { brand } from "@/lib/brand";
import FormStatusBanner, {
  inputClass,
  labelClass,
  submitClass,
  type FormState,
} from "./FormStatus";

const NEEDS = [
  "Book a Talent",
  "Event Production",
  "Promotion / Campaign",
  "Ambassadorial Partnership",
  "Finish Logistics",
  "General Enquiry",
];

const SCALES = [
  "Single Appearance / Feature",
  "Full Event / Concert",
  "Multi-Month Campaign",
  "Custom / Not Sure Yet",
];

const TOTAL_STEPS = 4;

export default function ContactForm() {
  const [step, setStep] = useState(1);
  const [need, setNeed] = useState("");
  const [scale, setScale] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [notes, setNotes] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const progress = Math.round((step / TOTAL_STEPS) * 100);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    setStatusMessage("Sending your enquiry...");

    const compiledMessage = [
      `Service: ${need}`,
      `Project Scale: ${scale}`,
      `WhatsApp: ${whatsapp}`,
      notes.trim() ? `Notes: ${notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone: whatsapp,
          subject: `${need} (${scale})`,
          message: compiledMessage,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setState("error");
        setStatusMessage(data.error || "Something went wrong. Please try again.");
        return;
      }

      setState("success");
      setStatusMessage(
        data.message ||
          "Received. Our team has your brief and will respond shortly."
      );
    } catch {
      setState("error");
      setStatusMessage("Network error. Please check your connection and try again.");
    }
  };

  const whatsappSummary = encodeURIComponent(
    `Hi Finish Media, I just submitted an enquiry.\nNeed: ${need}\nScale: ${scale}\nName: ${name}\nEmail: ${email}`
  );
  const whatsappUrl = `https://wa.me/${brand.logistics.whatsapp}?text=${whatsappSummary}`;

  if (state === "success") {
    return (
      <div className="py-8 space-y-6">
        <CheckCircle2 className="w-10 h-10 text-[#E2B742]" />
        <div className="space-y-2">
          <h3 className="font-display text-3xl font-black uppercase text-white">
            Enquiry Received
          </h3>
          <p className="text-sm font-light text-[#6B6B6B] leading-relaxed">
            {statusMessage}
          </p>
        </div>
        <div className="p-4 bg-[#050505] border border-[#1E1E1E] space-y-1 text-xs text-[#6B6B6B]">
          <p>
            <span className="text-white font-medium">Need:</span> {need}
          </p>
          <p>
            <span className="text-white font-medium">Scale:</span> {scale}
          </p>
          <p>
            <span className="text-white font-medium">WhatsApp:</span> {whatsapp}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[2px] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Reply Faster on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setStep(1);
              setNeed("");
              setScale("");
              setName("");
              setEmail("");
              setWhatsapp("");
              setNotes("");
              setState("idle");
              setStatusMessage("");
            }}
            className="px-6 py-3.5 border border-[#1E1E1E] text-[#6B6B6B] hover:border-white hover:text-white font-display text-xs font-bold uppercase tracking-[2px] transition-colors cursor-pointer"
          >
            Send Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[11px] font-display font-bold uppercase tracking-[2px]">
          <span className="text-[#E2B742]">
            Step {step} of {TOTAL_STEPS}
          </span>
          <span className="text-[#6B6B6B]">{progress}%</span>
        </div>
        <div className="w-full h-1 bg-[#1E1E1E]">
          <div
            className="h-full bg-[#E2B742] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Step 1: What do you need? */}
      {step === 1 && (
        <div className="space-y-4">
          <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white">
            What do you need?
          </h3>
          <div className="grid sm:grid-cols-2 gap-3">
            {NEEDS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setNeed(item);
                  setStep(2);
                }}
                className={`text-left px-4 py-4 border font-display text-sm font-bold uppercase tracking-[1.5px] transition-colors cursor-pointer flex items-center justify-between ${
                  need === item
                    ? "border-[#E2B742] bg-[#E2B742]/10 text-[#E2B742]"
                    : "border-[#1E1E1E] bg-[#050505] text-white hover:border-[#E2B742]"
                }`}
              >
                <span>{item}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E2B742]" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step 2: How big is the project? */}
      {step === 2 && (
        <div className="space-y-4">
          <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white">
            How big is the project?
          </h3>
          <div className="grid gap-3">
            {SCALES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setScale(item);
                  setStep(3);
                }}
                className={`text-left px-4 py-4 border font-display text-sm font-bold uppercase tracking-[1.5px] transition-colors cursor-pointer flex items-center justify-between ${
                  scale === item
                    ? "border-[#E2B742] bg-[#E2B742]/10 text-[#E2B742]"
                    : "border-[#1E1E1E] bg-[#050505] text-white hover:border-[#E2B742]"
                }`}
              >
                <span>{item}</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#E2B742]" />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStep(1)}
            className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[2px] text-[#6B6B6B] hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back
          </button>
        </div>
      )}

      {/* Step 3: Name & Email */}
      {step === 3 && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setStep(4);
          }}
          className="space-y-4"
        >
          <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white">
            Who should we reply to?
          </h3>
          <div>
            <label htmlFor="cf-name" className={labelClass}>
              Your Name *
            </label>
            <input
              id="cf-name"
              type="text"
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="cf-email" className={labelClass}>
              Email Address *
            </label>
            <input
              id="cf-email"
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[2px] text-[#6B6B6B] hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            <button
              type="submit"
              className="px-7 py-3 bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[2px] inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              Next
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      )}

      {/* Step 4: WhatsApp number (last!) */}
      {step === 4 && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white">
            What&apos;s your WhatsApp number?
          </h3>
          <div>
            <label htmlFor="cf-whatsapp" className={labelClass}>
              WhatsApp Number *
            </label>
            <input
              id="cf-whatsapp"
              type="tel"
              required
              placeholder="+1 609 000 0000"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label htmlFor="cf-notes" className={labelClass}>
              Date, talent, or venue (optional)
            </label>
            <input
              id="cf-notes"
              type="text"
              placeholder="e.g. Lagos, Dec 20, Big Smart"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className={inputClass}
            />
          </div>

          <FormStatusBanner state={state} message={statusMessage} />

          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-1.5 font-display text-xs font-bold uppercase tracking-[2px] text-[#6B6B6B] hover:text-white cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </button>
            <button
              type="submit"
              disabled={state === "loading"}
              className={submitClass}
            >
              {state === "loading" ? "Sending..." : "Finish & Send"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
