"use client";

import React, { useState } from "react";
import { Lock, Mail, Loader2 } from "lucide-react";

interface AdminLoginProps {
  onSuccess: (email: string, role: string) => void;
}

export default function AdminLogin({ onSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
        onSuccess(data.email, data.role);
      } else {
        setError(data.error || "Invalid credentials.");
      }
    } catch {
      setError("Network error. Please try again.");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center px-5">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center space-y-2">
          <span className="font-display text-3xl font-semibold text-white">
            Finish<span className="text-[#F24E1E]">Media</span>
          </span>
          <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-[#F5A623]">
            Admin Portal
          </span>
        </div>

        <form onSubmit={handleLogin} className="bg-white p-8 space-y-4 shadow-2xl">
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#757575]" />
            <input
              type="email"
              required
              autoComplete="email"
              placeholder="Admin email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-3 text-sm border border-[rgba(26,26,26,0.08)] focus:border-[#F24E1E] outline-none"
            />
          </div>
          <input
            type="password"
            required
            autoComplete="current-password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 text-sm border border-[rgba(26,26,26,0.08)] focus:border-[#F24E1E] outline-none"
          />
          {error && <p className="text-xs text-[#F24E1E] font-medium">{error}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#F24E1E] hover:bg-[#D13D12] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Lock className="w-4 h-4" />
            )}
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

