"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Loader2,
  AlertCircle,
  CheckCircle2,
  RefreshCw,
  Trash2,
  Mail,
  Phone,
} from "lucide-react";

type Row = Record<string, unknown>;

const INBOXES = [
  {
    key: "contact",
    label: "Contact Enquiries",
    endpoint: "/api/admin/finishmedia/contact-submissions",
    statuses: ["new", "read", "responded", "archived"],
    columns: ["name", "email", "subject", "message", "status"],
  },
  {
    key: "partner",
    label: "Partnership Requests",
    endpoint: "/api/admin/finishmedia/partner-submissions",
    statuses: ["new", "read", "responded", "archived"],
    columns: ["name", "brand_name", "email", "talent_type", "message", "status"],
  },
  {
    key: "applications",
    label: "Talent Applications",
    endpoint: "/api/admin/finishmedia/talent-applications",
    statuses: ["new", "reviewing", "accepted", "rejected", "archived"],
    columns: ["name", "email", "talent_type", "portfolio_url", "message", "status"],
  },
];

function formatDate(iso?: unknown) {
  if (!iso || typeof iso !== "string") return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function AdminInboxPanel() {
  const [active, setActive] = useState(INBOXES[0].key);
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const inbox = INBOXES.find((i) => i.key === active) || INBOXES[0];

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(inbox.endpoint, { cache: "no-store" });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setError(payload?.error || "Failed to load submissions.");
        setRows([]);
        return;
      }
      setRows(Array.isArray(payload?.data) ? payload.data : []);
    } catch {
      setError("Network error while loading submissions.");
    } finally {
      setLoading(false);
    }
  }, [inbox.endpoint]);

  useEffect(() => {
    load();
  }, [load]);

  const setStatus = async (row: Row, status: string) => {
    setError("");
    setNotice("");
    try {
      const res = await fetch(inbox.endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: row.id, status }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setError(payload?.error || "Update failed.");
        return;
      }
      setNotice("Submission updated.");
      await load();
    } catch {
      setError("Network error while updating.");
    }
  };

  const handleDelete = async (row: Row) => {
    if (!window.confirm("Delete this submission? This cannot be undone.")) return;
    setError("");
    try {
      const res = await fetch(inbox.endpoint, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: row.id }),
      });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setError(payload?.error || "Delete failed.");
        return;
      }
      setNotice("Submission deleted.");
      await load();
    } catch {
      setError("Network error while deleting.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold text-[#1a1a1a]">
          Submissions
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

      <div className="flex flex-wrap gap-2">
        {INBOXES.map((box) => (
          <button
            key={box.key}
            type="button"
            onClick={() => setActive(box.key)}
            className={`px-4 py-2 text-sm font-medium border transition-colors cursor-pointer ${
              box.key === active
                ? "bg-[#F24E1E] border-[#F24E1E] text-white"
                : "bg-white border-[rgba(26,26,26,0.12)] text-[#666662] hover:border-[#F24E1E] hover:text-[#F24E1E]"
            }`}
          >
            {box.label}
          </button>
        ))}
      </div>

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
          Loading submissions…
        </p>
      ) : rows.length === 0 ? (
        <p className="py-16 text-center text-sm text-[#666662] bg-white border border-[rgba(26,26,26,0.08)]">
          No submissions in this inbox yet.
        </p>
      ) : (
        <div className="space-y-3">
          {rows.map((row) => (
            <div
              key={String(row.id)}
              className="bg-white border border-[rgba(26,26,26,0.08)] p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <p className="font-display text-base font-semibold text-[#1a1a1a]">
                    {String(row.name || "—")}
                    {row.brand_name ? (
                      <span className="text-[#F24E1E]"> · {String(row.brand_name)}</span>
                    ) : null}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#757575]">
                    {row.email ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5" />
                        {String(row.email)}
                      </span>
                    ) : null}
                    {row.phone ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5" />
                        {String(row.phone)}
                      </span>
                    ) : null}
                    {row.talent_type ? <span>{String(row.talent_type)}</span> : null}
                    {row.subject ? <span>{String(row.subject)}</span> : null}
                    {row.portfolio_url ? (
                      <a
                        href={String(row.portfolio_url)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#F24E1E] hover:underline"
                      >
                        Portfolio
                      </a>
                    ) : null}
                    <span>{formatDate(row.created_at)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={String(row.status || "new")}
                    onChange={(e) => setStatus(row, e.target.value)}
                    className="px-3 py-1.5 text-xs border border-[rgba(26,26,26,0.14)] bg-white focus:border-[#F24E1E] outline-none"
                  >
                    {inbox.statuses.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => handleDelete(row)}
                    aria-label="Delete"
                    className="p-1.5 border border-[rgba(26,26,26,0.12)] text-[#666662] hover:border-[#D13D12] hover:text-[#D13D12] transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {row.message ? (
                <p className="mt-3 text-sm text-[#666662] leading-relaxed whitespace-pre-wrap">
                  {String(row.message)}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

