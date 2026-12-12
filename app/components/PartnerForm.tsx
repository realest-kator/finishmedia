"use client";

import React, { useState } from "react";
import { CheckCircle2, Handshake, MessageCircle } from "lucide-react";
import { brand } from "@/lib/brand";
import FormStatusBanner, {
  inputClass,
  labelClass,
  submitClass,
  type FormState,
} from "./FormStatus";

const TALENT_TYPES = [
  "Musician / Recording artist",
  "Dancer / Choreographer",
  "Actor / TV personality",
  "Model / Fashion",
  "Creator / Influencer",
  "Mixed roster / Not sure yet",
];

export default function PartnerForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [brandName, setBrandName] = useState("");
  const [talentType, setTalentType] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<FormState>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState("loading");
    setStatusMessage("Submitting your partnership request...");

    try {
      const res = await fetch("/api/partner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          brand_name: brandName,
          talent_type: talentType,
          message,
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
          "Thank you, your partnership request is in. Our partnerships team will reach out within 48 hours."
      );
    } catch {
      setState("error");
      setStatusMessage("Network error. Please check your connection and try again.");
    }
  };

  const whatsappSummary = encodeURIComponent(
    `Hi Finish Media, I just sent a partnership request.\nBrand: ${brandName}\nTalent needed: ${talentType || "Not specified"}\nName: ${name}\nEmail: ${email}`
  );
  const whatsappUrl = `https://wa.me/${brand.logistics.whatsapp}?text=${whatsappSummary}`;

  if (state === "success") {
    return (
      <div className="py-8 space-y-6">
        <CheckCircle2 className="w-10 h-10 text-[#E2B742]" />
        <div className="space-y-2">
          <h3 className="font-display text-3xl font-black uppercase text-white">
            Request Received
          </h3>
          <p className="text-sm font-light text-[#6B6B6B] leading-relaxed">
            {statusMessage}
          </p>
        </div>
        <div className="p-4 bg-[#050505] border border-[#1E1E1E] space-y-1 text-xs text-[#6B6B6B]">
          <p>
            <span className="text-white font-medium">Brand:</span> {brandName}
          </p>
          {talentType && (
            <p>
              <span className="text-white font-medium">Talent type:</span>{" "}
              {talentType}
            </p>
          )}
          <p>
            <span className="text-white font-medium">Reply to:</span> {email}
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
            Follow Up on WhatsApp
          </a>
          <button
            type="button"
            onClick={() => {
              setName("");
              setEmail("");
              setPhone("");
              setBrandName("");
              setTalentType("");
              setMessage("");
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
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="pf-name" className={labelClass}>
            Full name *
          </label>
          <input
            id="pf-name"
            type="text"
            required
            placeholder="Your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="pf-brand" className={labelClass}>
            Brand / company *
          </label>
          <input
            id="pf-brand"
            type="text"
            required
            placeholder="Brand name"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="pf-email" className={labelClass}>
            Work email *
          </label>
          <input
            id="pf-email"
            type="email"
            required
            placeholder="you@brand.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="pf-phone" className={labelClass}>
            Phone / WhatsApp
          </label>
          <input
            id="pf-phone"
            type="tel"
            placeholder="+234 ..."
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="pf-talent" className={labelClass}>
          Talent you need
        </label>
        <select
          id="pf-talent"
          value={talentType}
          onChange={(e) => setTalentType(e.target.value)}
          className={`${inputClass} cursor-pointer`}
        >
          <option value="">Select a category</option>
          {TALENT_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="pf-message" className={labelClass}>
          Campaign details *
        </label>
        <textarea
          id="pf-message"
          rows={5}
          required
          placeholder="Tell us about the campaign, timeline and budget range."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} resize-none`}
        />
      </div>

      <FormStatusBanner state={state} message={statusMessage} />

      <button
        type="submit"
        disabled={state === "loading"}
        className={submitClass}
      >
        <Handshake className="w-4 h-4" />
        {state === "loading" ? "Submitting..." : "Request Partnership"}
      </button>
    </form>
  );
}
