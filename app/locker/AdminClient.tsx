"use client";

import React, { useCallback, useEffect, useState } from "react";
import AdminLogin from "./AdminLogin";
import AdminShell from "./AdminShell";

interface AdminSession {
  email: string;
  role: string;
}

export default function FinishMediaAdmin() {
  const [session, setSession] = useState<AdminSession | null>(null);
  const [checking, setChecking] = useState(true);

  const signOut = useCallback(async () => {
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } catch {
      // ignore — the cookie is cleared client-side regardless
    }
    setSession(null);
  }, []);

  // Restore an existing session on mount.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/admin/auth/check", { cache: "no-store" });
        const data = await res.json().catch(() => null);
        if (!cancelled && res.ok && data?.authenticated) {
          setSession({ email: data.email, role: data.role });
        }
      } catch {
        // not signed in
      } finally {
        if (!cancelled) setChecking(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (checking) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] flex items-center justify-center">
        <p className="text-sm text-white/60">Loading admin portal…</p>
      </div>
    );
  }

  if (!session) {
    return <AdminLogin onSuccess={(email, role) => setSession({ email, role })} />;
  }

  return <AdminShell email={session.email} role={session.role} onSignOut={signOut} />;
}
