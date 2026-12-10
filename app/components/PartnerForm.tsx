"use client";

import React, { useState } from "react";
import { Handshake } from "lucide-react";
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
      setName("");
      setEmail("");
      setPhone("");
      setBrandName("");
      setTalentType("");
      setMessage("");
    } catch {
      setState("error");
      setStatusMessage("Network error. Please check your connection and try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid sm:grid-cols-2 gap-5">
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
          className={inputClass}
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
          rows={6}
          required
          placeholder="Tell us about the campaign, timeline and budget range."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={`${inputClass} resize-none`}
        />
      </div>

      <FormStatusBanner state={state} message={statusMessage} />

      <button type="submit" disabled={state === "loading"} className={submitClass}>
        <Handshake className="w-4 h-4" />
        {state === "loading" ? "Submitting..." : "Request Partnership"}
      </button>
    </form>
  );
}
