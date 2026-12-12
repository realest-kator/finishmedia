"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { getCloudinaryOptimizedUrl } from "@/lib/cloudinary-client";

export interface AdminField {
  name: string;
  label: string;
  type?: "text" | "textarea" | "select" | "number" | "checkbox" | "tags" | "json" | "image" | "media" | "richtext";
  options?: string[];
  placeholder?: string;
  required?: boolean;
  full?: boolean;
  help?: string;
}

export interface AdminResourcePanelProps {
  endpoint: string;
  fields: AdminField[];
  title: string;
  emptyMessage?: string;
  /** Columns rendered in the summary table (defaults to the first 4 fields). */
  columns?: string[];
}

type Row = Record<string, unknown>;

const inputClass =
  "w-full px-3 py-2.5 text-sm bg-white border border-[rgba(26,26,26,0.14)] focus:border-[#F24E1E] outline-none";
const labelClass =
  "block text-[10px] font-semibold uppercase tracking-[0.15em] text-[#666662] mb-1.5";

const AdminMediaLibrary = React.lazy(() => import('./AdminMediaLibrary'));
const RichTextEditor = React.lazy(() => import("./RichTextEditor"));

function toInputValue(field: AdminField, row: Row): string {
  const raw = row[field.name];
  if (raw === undefined || raw === null) return "";
  if (field.type === "tags" || field.type === "json") {
    return Array.isArray(raw) ? JSON.stringify(raw) : String(raw);
  }
  return String(raw);
}

export default function AdminResourcePanel({
  endpoint,
  fields,
  title,
  emptyMessage = "Nothing here yet.",
  columns,
}: AdminResourcePanelProps) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editing, setEditing] = useState<Row | null>(null);
  const [creating, setCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState<Record<string, string>>({});
  const [pickerField, setPickerField] = useState<string | null>(null);
  const [pickerResourceType, setPickerResourceType] = useState<"image" | "both">("image");

  const openPicker = (fieldName: string, fieldType: AdminField["type"]) => {
    setPickerField(fieldName);
    setPickerResourceType(fieldType === "media" ? "both" : "image");
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(endpoint, { cache: "no-store" });
      const payload = await res.json().catch(() => null);
      if (!res.ok) {
        setError(payload?.error || "Failed to load records.");
        setRows([]);
        return;
      }
      setRows(Array.isArray(payload?.data) ? payload.data : []);
    } catch {
      setError("Network error while loading records.");
    } finally {
      setLoading(false);
    }
  }, [endpoint]);

  useEffect(() => {
    load();
  }, [load]);

  const visibleColumns = useMemo(() => {
    if (columns && columns.length) return columns;
    return fields.slice(0, 4).map((f) => f.name);
  }, [columns, fields]);

  const openCreate = () => {
    setEditing(null);
    setCreating(true);
    setForm({});
  };

  const openEdit = (row: Row) => {
    setCreating(false);
    setEditing(row);
    const next: Record<string, string> = {};
    fields.forEach((f) => {
      next[f.name] = toInputValue(f, row);
    });
    setForm(next);
  };

  const closeModal = () => {
    setEditing(null);
    setCreating(false);
    setForm({});
  };

  const handleChange = (name: string, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const buildPayload = () => {
    const payload: Record<string, unknown> = {};
    fields.forEach((f) => {
      const raw = form[f.name];
      if (raw === undefined) return;
      if (f.type === "checkbox") {
        payload[f.name] = raw === "true";
        return;
      }
      if (f.type === "number") {
        payload[f.name] = raw === "" ? 0 : Number(raw);
        return;
      }
      if (f.type === "tags") {
        payload[f.name] = raw
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean);
        return;
      }
      if (f.type === "json") {
        if (!raw.trim()) return;
        try {
          payload[f.name] = JSON.parse(raw);
        } catch {
          payload[f.name] = raw;
        }
        return;
      }
      payload[f.name] = raw;
    });
    return payload;
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    const payload = buildPayload();
    const url = editing ? `${endpoint}/${editing.id}` : endpoint;
    const method = editing ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        setError(body?.error || "Save failed.");
        return;
      }
      setNotice(editing ? "Record updated." : "Record created.");
      closeModal();
      await load();
    } catch {
      setError("Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (row: Row) => {
    const id = String(row.id ?? "");
    if (!id) return;
    if (!window.confirm("Delete this record? This cannot be undone.")) return;

    setError("");
    try {
      const res = await fetch(`${endpoint}/${id}`, { method: "DELETE" });
      const body = await res.json().catch(() => null);
      if (!res.ok) {
        setError(body?.error || "Delete failed.");
        return;
      }
      setNotice("Record deleted.");
      await load();
    } catch {
      setError("Network error while deleting.");
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-semibold text-[#1a1a1a]">{title}</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={load}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium border border-[rgba(26,26,26,0.14)] text-[#666662] hover:border-[#F24E1E] hover:text-[#F24E1E] transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#F24E1E] hover:bg-[#D13D12] text-white transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add New
          </button>
        </div>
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

      <div className="bg-white border border-[rgba(26,26,26,0.08)] overflow-x-auto">
        {loading ? (
          <p className="flex items-center justify-center gap-2 py-16 text-sm text-[#666662]">
            <Loader2 className="w-4 h-4 animate-spin text-[#F24E1E]" />
            Loading…
          </p>
        ) : rows.length === 0 ? (
          <p className="py-16 text-center text-sm text-[#666662]">{emptyMessage}</p>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[rgba(26,26,26,0.08)] bg-[#f9f9f9]">
                {visibleColumns.map((c) => (
                  <th
                    key={c}
                    className="text-left px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#757575] whitespace-nowrap"
                  >
                    {fields.find((f) => f.name === c)?.label || c}
                  </th>
                ))}
                <th className="px-4 py-3 text-right text-[10px] font-semibold uppercase tracking-[0.15em] text-[#757575]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  key={String(row.id ?? Math.random())}
                  className="border-b border-[rgba(26,26,26,0.06)] last:border-0"
                >
                  {visibleColumns.map((c) => (
                    <td key={c} className="px-4 py-3 text-[#1a1a1a] max-w-[280px] truncate">
                      {Array.isArray(row[c])
                        ? (row[c] as unknown[]).join(", ")
                        : String(row[c] ?? "—")}
                    </td>
                  ))}
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(row)}
                        aria-label="Edit"
                        className="p-1.5 border border-[rgba(26,26,26,0.12)] text-[#666662] hover:border-[#F24E1E] hover:text-[#F24E1E] transition-colors cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(row)}
                        aria-label="Delete"
                        className="p-1.5 border border-[rgba(26,26,26,0.12)] text-[#666662] hover:border-[#D13D12] hover:text-[#D13D12] transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {(creating || editing) && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 overflow-y-auto">
          <div
            className="absolute inset-0 bg-[#1a1a1a]/70 backdrop-blur-sm"
            onClick={closeModal}
          />
          <div className="relative bg-white w-full max-w-3xl my-8 p-6 sm:p-8">
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close"
              className="absolute top-4 right-4 p-1 text-[#757575] hover:text-[#1a1a1a] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-display text-xl font-semibold text-[#1a1a1a] mb-6">
              {editing ? `Edit ${title}` : `New ${title}`}
            </h3>

            <form onSubmit={handleSave} className="grid sm:grid-cols-2 gap-4">
              {fields.map((field) => (
                <div
                  key={field.name}
                  className={field.full || field.type === "textarea" || field.type === "json" || field.type === "richtext" || field.type === "media" ? "sm:col-span-2" : ""}
                >
                  <label htmlFor={`f-${field.name}`} className={labelClass}>
                    {field.label}
                    {field.required ? " *" : ""}
                  </label>

                  {field.type === "image" || field.type === "media" ? (
                    <div className="flex items-start gap-3">
                      {form[field.name] ? (
                        <>
                          {/* Preview: video tag for video URLs, img for images */}
                          {field.type === "media" && /\.(mp4|webm|mov|avi)$/i.test(form[field.name]) ? (
                            <video
                              src={form[field.name]}
                              muted
                              playsInline
                              className="object-cover border border-[rgba(26,26,26,0.12)] bg-[#1a1a1a]"
                              style={{ width: 72, height: 72 }}
                            />
                          ) : (
                            <img
                              src={getCloudinaryOptimizedUrl(form[field.name], { width: 144, height: 144, crop: 'fill' })}
                              alt=""
                              className="object-cover border border-[rgba(26,26,26,0.12)]"
                              style={{ width: 72, height: 72 }}
                            />
                          )}
                          <div className="flex flex-col gap-2">
                            <button
                              type="button"
                              onClick={() => openPicker(field.name, field.type)}
                              className="text-xs px-3 py-1.5 border border-[rgba(26,26,26,0.14)] text-[#666662] hover:border-[#F24E1E] hover:text-[#F24E1E] transition-colors cursor-pointer"
                            >
                              Change
                            </button>
                            <button
                              type="button"
                              onClick={() => handleChange(field.name, '')}
                              className="text-xs text-[#D13D12] hover:underline cursor-pointer"
                            >
                              ✕ Remove
                            </button>
                          </div>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openPicker(field.name, field.type)}
                          className="inline-flex items-center gap-2 px-4 py-2 text-xs border border-dashed border-[rgba(26,26,26,0.2)] text-[#666662] hover:border-[#F24E1E] hover:text-[#F24E1E] transition-colors cursor-pointer"
                        >
                          {field.type === "media" ? "Choose from Media" : "Choose from Media"}
                        </button>
                      )}
                    </div>
                  ) : field.type === "textarea" || field.type === "json" ? (
                    <textarea
                      id={`f-${field.name}`}
                      rows={field.type === "json" ? 8 : 5}
                      required={field.required}
                      placeholder={field.placeholder}
                      value={form[field.name] || ""}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className={`${inputClass} resize-y font-mono text-xs`}
                    />
                  ) : field.type === "richtext" ? (
                    <React.Suspense fallback={<div className="h-40 border border-[rgba(26,26,26,0.14)] bg-[#f9f9f9] animate-pulse" />}>
                      <RichTextEditor
                        value={form[field.name] || ""}
                        onChange={(html) => handleChange(field.name, html)}
                        placeholder={field.placeholder}
                      />
                    </React.Suspense>
                  ) : field.type === "select" ? (
                    <select
                      id={`f-${field.name}`}
                      required={field.required}
                      value={form[field.name] || field.options?.[0] || ""}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className={inputClass}
                    >
                      {(field.options || []).map((o) => (
                        <option key={o} value={o}>
                          {o}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "checkbox" ? (
                    <select
                      id={`f-${field.name}`}
                      value={form[field.name] || "false"}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className={inputClass}
                    >
                      <option value="true">Yes</option>
                      <option value="false">No</option>
                    </select>
                  ) : (
                    <input
                      id={`f-${field.name}`}
                      type={field.type === "number" ? "number" : "text"}
                      required={field.required}
                      placeholder={field.placeholder}
                      value={form[field.name] || ""}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      className={inputClass}
                    />
                  )}

                  {field.help && (
                    <p className="mt-1 text-[11px] text-[#757575]">{field.help}</p>
                  )}
                </div>
              ))}

              <div className="sm:col-span-2 flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 text-sm border border-[rgba(26,26,26,0.16)] text-[#666662] hover:bg-[#f9f9f9] transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium bg-[#F24E1E] hover:bg-[#D13D12] text-white transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />}
                  {editing ? "Save Changes" : "Create"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {pickerField && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-[#1a1a1a]/80 backdrop-blur-sm"
            onClick={() => setPickerField(null)}
          />
          <div className="relative bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto p-6">
            <button
              type="button"
              onClick={() => setPickerField(null)}
              className="absolute top-4 right-4 p-1 text-[#757575] hover:text-[#1a1a1a] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="font-display text-lg font-semibold text-[#1a1a1a] mb-4">
              {pickerResourceType === "both" ? "Select Media" : "Select Image"}
            </h3>
            <React.Suspense fallback={<div className="py-8 text-center text-sm text-[#666662]">Loading media library…</div>}>
              <AdminMediaLibrary
                mode="picker"
                resourceType={pickerResourceType}
                onPick={(url) => {
                  handleChange(pickerField, url);
                  setPickerField(null);
                }}
              />
            </React.Suspense>
          </div>
        </div>
      )}
    </div>
  );
}

