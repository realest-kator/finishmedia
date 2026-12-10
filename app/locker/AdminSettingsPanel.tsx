"use client";

import React, { useCallback, useEffect, useState } from "react";
import { Loader2, AlertCircle, CheckCircle2, Save, CloudUpload } from "lucide-react";

const SETTING_FIELDS = [
  { name: "hero_headline", label: "Hero headline" },
  { name: "hero_subtext", label: "Hero subtext" },
  { name: "manifesto", label: "Manifesto" },
  { name: "instagram_url", label: "Instagram URL" },
  { name: "facebook_url", label: "Facebook URL" },
  { name: "youtube_url", label: "YouTube URL" },
  { name: "twitter_url", label: "Twitter / X URL" },
];

const inputClass =
  "w-full px-3 py-2.5 text-sm bg-white border border-[rgba(26,26,26,0.14)] focus:border-[#F24E1E] outline-none";
const labelClass =
  "block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#666662] mb-1.5";

export default function AdminSettingsPanel() {
  const [values, setValues] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [migrating, setMigrating] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/finishmedia/settings", {
        cache: "no-store",
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setError(payload?.error || "Failed to load settings.");
        return;
      }
      const data = (payload?.data || {}) as Record<string, unknown>;
      const next: Record<string, string> = {};
      SETTING_FIELDS.forEach((f) => {
        next[f.name] = String(data[f.name] ?? "");
      });
      setValues(next);
    } catch {
      setError("Network error while loading settings.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/admin/finishmedia/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings: values }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setError(payload?.error || "Save failed.");
        return;
      }
      setNotice("Settings saved.");
    } catch {
      setError("Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  };

  const handleMigrateImages = async () => {
    setMigrating(true);
    setError("");
    setNotice("");
    try {
      const res = await fetch("/api/admin/finishmedia/migrate-images", {
        method: "POST",
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setError(payload?.error || "Image migration failed.");
        return;
      }
      setNotice(
        `Migrated ${payload.migrated} record(s) (${payload.uniqueUploaded} unique image(s) uploaded to Cloudinary; ${payload.failed} failed).`
      );
    } catch {
      setError("Network error while migrating images.");
    } finally {
      setMigrating(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-5">
      <h2 className="font-display text-xl font-semibold text-[#1a1a1a]">
        Site Settings
      </h2>

      {error && (
        <p className="flex items-start gap-2 text-sm text-[#D13D12] font-medium">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          {error}
        </p>
      )}
      {notice && (
        <p className="flex items-start gap-2 text-sm text-[#1a1a1a] font-medium">
          <CheckCircle2 className="w-4 h-4 text-[#F24E1E] shrink-0 mt-0.5" />
          {notice}
        </p>
      )}

      {loading ? (
        <p className="flex items-center gap-2 py-16 text-sm text-[#666662]">
          <Loader2 className="w-4 h-4 animate-spin text-[#F24E1E]" />
          Loading settings…
        </p>
      ) : (
        <div className="bg-white border border-[rgba(26,26,26,0.08)] p-6 space-y-5">
          {SETTING_FIELDS.map((field) => (
            <div key={field.name}>
              <label htmlFor={`s-${field.name}`} className={labelClass}>
                {field.label}
              </label>
              {field.name === "manifesto" ? (
                <textarea
                  id={`s-${field.name}`}
                  rows={5}
                  value={values[field.name] || ""}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                  }
                  className={`${inputClass} resize-y`}
                />
              ) : (
                <input
                  id={`s-${field.name}`}
                  type="text"
                  value={values[field.name] || ""}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                  }
                  className={inputClass}
                />
              )}
            </div>
          ))}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium bg-[#F24E1E] hover:bg-[#D13D12] text-white transition-colors disabled:opacity-60 cursor-pointer"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {saving ? "Saving..." : "Save Settings"}
            </button>
          </div>
        </div>
      )}

      <div className="bg-white border border-[rgba(26,26,26,0.08)] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-display text-lg font-semibold text-[#1a1a1a]">
            Migrate WordPress Images to Cloudinary
          </h3>
          <p className="text-xs text-[#666662] mt-1">
            Copies any remaining finishmedia.org upload URLs in Supabase into your Cloudinary account and updates the database rows.
          </p>
        </div>
        <button
          type="button"
          onClick={handleMigrateImages}
          disabled={migrating}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#1a1a1a] hover:bg-[#333] text-white transition-colors disabled:opacity-60 cursor-pointer shrink-0"
        >
          {migrating ? <Loader2 className="w-4 h-4 animate-spin" /> : <CloudUpload className="w-4 h-4" />}
          {migrating ? "Migrating..." : "Migrate Images"}
        </button>
      </div>
    </form>
  );
}

