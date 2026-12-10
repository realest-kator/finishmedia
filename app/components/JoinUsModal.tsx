"use client";

import React, { useState } from "react";
import { X, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

interface JoinUsModalProps {
  open: boolean;
  onClose: () => void;
}

export default function JoinUsModal({ open, onClose }: JoinUsModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [talentType, setTalentType] = useState("");
  const [portfolio, setPortfolio] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/join", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          talent_type: talentType,
          portfolio,
          message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        return;
      }
      setSuccess(true);
    } catch {
      setError("Network error. Please check your connection and try again.");
    }
    setLoading(false);
  };

  const handleClose = () => {
    setSuccess(false);
    setError("");
    setName("");
    setEmail("");
    setPhone("");
    setTalentType("");
    setPortfolio("");
    setMessage("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-[#050505]/85 backdrop-blur-sm"
        onClick={handleClose}
      />
      <div className="relative bg-[#0D0D0D] border border-[#1E1E1E] w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 text-white">
        <button
          onClick={handleClose}
          aria-label="Close"
          className="absolute top-4 right-4 p-1 text-[#6B6B6B] hover:text-[#E2B742] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {success ? (
          <div className="text-center py-10 space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#E2B742] mx-auto" />
            <h3 className="font-display text-2xl font-black uppercase text-white">
              Application received!
            </h3>
            <p className="text-sm font-light text-[#6B6B6B]">
              Thank you for your interest in joining Finish Media. Our team will review your submission and reach out within 5 business days.
            </p>
            <button
              onClick={handleClose}
              className="px-7 py-3 bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[3px] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <div className="space-y-1">
              <p className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#E2B742]">
                Join the Roster
              </p>
              <h2 className="font-display text-3xl font-black uppercase text-white">
                Become a Finish Media Talent
              </h2>
              <p className="text-sm font-light text-[#6B6B6B]">
                Tell us about yourself and our team will get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder="Full name *"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="px-4 py-3 text-sm bg-[#050505] text-white border border-[#1E1E1E] focus:border-[#E2B742] outline-none placeholder:text-[#6B6B6B]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email *"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-4 py-3 text-sm bg-[#050505] text-white border border-[#1E1E1E] focus:border-[#E2B742] outline-none placeholder:text-[#6B6B6B]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="tel"
                  placeholder="Phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-4 py-3 text-sm bg-[#050505] text-white border border-[#1E1E1E] focus:border-[#E2B742] outline-none placeholder:text-[#6B6B6B]"
                />
                <select
                  required
                  value={talentType}
                  onChange={(e) => setTalentType(e.target.value)}
                  className="px-4 py-3 text-sm bg-[#050505] text-white border border-[#1E1E1E] focus:border-[#E2B742] outline-none"
                >
                  <option value="">Talent type *</option>
                  <option>Musician</option>
                  <option>Dancer</option>
                  <option>Actor</option>
                  <option>Model</option>
                  <option>Vlogger / Creator</option>
                  <option>Other</option>
                </select>
              </div>
              <input
                type="url"
                placeholder="Portfolio / Instagram link"
                value={portfolio}
                onChange={(e) => setPortfolio(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-[#050505] text-white border border-[#1E1E1E] focus:border-[#E2B742] outline-none placeholder:text-[#6B6B6B]"
              />
              <textarea
                rows={4}
                required
                placeholder="Tell us about your work and goals *"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-3 text-sm bg-[#050505] text-white border border-[#1E1E1E] focus:border-[#E2B742] outline-none resize-none placeholder:text-[#6B6B6B]"
              />
              {error && (
                <p className="flex items-start gap-2 text-xs text-red-400 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 bg-[#E2B742] border border-[#E2B742] text-[#050505] hover:bg-[#050505] hover:text-[#E2B742] font-display text-xs font-bold uppercase tracking-[3px] inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {loading ? "Submitting..." : "Submit Application"}
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
