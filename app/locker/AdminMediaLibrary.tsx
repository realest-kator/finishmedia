"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Loader2,
  RefreshCw,
  X,
  CheckCircle2,
  AlertCircle,
  Upload,
  Clipboard,
  Trash2,
  Check,
  Play,
} from "lucide-react";
import { getCloudinaryOptimizedUrl } from "@/lib/cloudinary-client";

interface AdminMediaLibraryProps {
  mode?: "library" | "picker";
  onPick?: (url: string, publicId: string) => void;
  /** Controls which resource type tabs are visible.
   * "image"  — images only, no toggle
   * "video"  — videos only, no toggle
   * "both"   — toggle between Images and Videos (default for picker when unset)
   * Default when prop is omitted: "image" for backwards compatibility.
   */
  resourceType?: "image" | "video" | "both";
}

interface MediaResource {
  public_id: string;
  url: string;
  format: string;
  width: number;
  height: number;
  bytes: number;
  created_at: string;
  alt: string;
  display_name: string;
  resource_type?: string;
}

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function filename(publicId: string): string {
  const parts = publicId.split("/");
  return parts[parts.length - 1] || publicId;
}

/** Build a Cloudinary video poster thumbnail URL by injecting so_0 and switching extension. */
function videoPosterUrl(videoUrl: string): string {
  try {
    return videoUrl
      .replace("/upload/", "/upload/so_0/")
      .replace(/\.[^.]+$/, ".jpg");
  } catch {
    return videoUrl;
  }
}

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;    // 5 MB
const MAX_VIDEO_BYTES = 100 * 1024 * 1024;  // 100 MB

export default function AdminMediaLibrary({
  mode = "library",
  onPick,
  resourceType = "image",
}: AdminMediaLibraryProps) {
  // Active resource type tab — only relevant when resourceType === "both"
  const [activeTab, setActiveTab] = useState<"image" | "video">(
    resourceType === "video" ? "video" : "image"
  );

  // The actual resource_type to fetch
  const currentType: "image" | "video" = resourceType === "both" ? activeTab : (resourceType === "video" ? "video" : "image");

  const [resources, setResources] = useState<MediaResource[]>([]);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [fetchError, setFetchError] = useState("");

  // Upload state
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const [uploadSuccess, setUploadSuccess] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Search
  const [search, setSearch] = useState("");

  // Selection (library mode)
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [deleting, setDeleting] = useState(false);

  // Detail panel
  const [detail, setDetail] = useState<MediaResource | null>(null);
  const [detailAlt, setDetailAlt] = useState("");
  const [detailName, setDetailName] = useState("");
  const [detailSaving, setDetailSaving] = useState(false);
  const [detailMsg, setDetailMsg] = useState("");
  const [detailMsgType, setDetailMsgType] = useState<"success" | "error">("success");
  const [copied, setCopied] = useState(false);

  const fetchResources = useCallback(async (cursor?: string, type?: "image" | "video") => {
    const fetchType = type ?? currentType;
    const isLoadMore = !!cursor;
    if (isLoadMore) setLoadingMore(true);
    else { setLoading(true); setFetchError(""); }

    try {
      let url = `/api/admin/cloudinary/resources?resource_type=${fetchType}`;
      if (cursor) url += `&next_cursor=${encodeURIComponent(cursor)}`;
      const res = await fetch(url, { cache: "no-store" });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setFetchError(data?.error || "Failed to load media.");
        return;
      }
      const newResources: MediaResource[] = data.resources || [];
      if (isLoadMore) {
        setResources((prev) => [...prev, ...newResources]);
      } else {
        setResources(newResources);
      }
      setNextCursor(data.next_cursor || null);
    } catch {
      setFetchError("Network error loading media.");
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [currentType]);

  // Re-fetch when the active tab changes
  useEffect(() => {
    setResources([]);
    setNextCursor(null);
    setSearch("");
    setSelected(new Set());
    setDetail(null);
    fetchResources(undefined, currentType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentType]);

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) uploadFile(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) uploadFile(file);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const uploadFile = async (file: File) => {
    setUploadError("");
    setUploadSuccess("");

    const isVideo = currentType === "video";
    const maxBytes = isVideo ? MAX_VIDEO_BYTES : MAX_IMAGE_BYTES;
    const limitLabel = isVideo ? "100 MB" : "5 MB";

    if (file.size > maxBytes) {
      setUploadError(`File exceeds ${limitLabel} limit (${formatBytes(file.size)}).`);
      return;
    }
    if (isVideo && !file.type.startsWith("video/")) {
      setUploadError("Only video files are supported in video mode.");
      return;
    }
    if (!isVideo && !file.type.startsWith("image/")) {
      setUploadError("Only image files are supported in image mode.");
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", isVideo ? "video" : "image");

      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setUploadError(data?.error || "Upload failed.");
        return;
      }
      setUploadSuccess("Uploaded successfully.");
      await fetchResources(undefined, currentType);
    } catch {
      setUploadError("Network error during upload.");
    } finally {
      setUploading(false);
    }
  };

  const toggleSelect = (publicId: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(publicId)) next.delete(publicId);
      else next.add(publicId);
      return next;
    });
  };

  const handleTileClick = (resource: MediaResource) => {
    if (mode === "picker") {
      onPick?.(getCloudinaryOptimizedUrl(resource.url), resource.public_id);
      return;
    }
    toggleSelect(resource.public_id);
    setDetail(resource);
    setDetailAlt(resource.alt || "");
    setDetailName(resource.display_name || "");
    setDetailMsg("");
  };

  const closeDetail = () => {
    setDetail(null);
    setDetailMsg("");
  };

  const saveDetailField = async (field: "alt" | "display_name") => {
    if (!detail) return;
    setDetailSaving(true);
    setDetailMsg("");
    try {
      const body: Record<string, string> = { public_id: detail.public_id };
      if (field === "alt") body.alt = detailAlt;
      else body.display_name = detailName;

      const res = await fetch("/api/admin/cloudinary/resources", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        setDetailMsg(data?.error || "Save failed.");
        setDetailMsgType("error");
        return;
      }
      setDetailMsg(field === "alt" ? "Alt text saved." : "Name saved.");
      setDetailMsgType("success");
      setResources((prev) =>
        prev.map((r) =>
          r.public_id === detail.public_id
            ? {
                ...r,
                alt: field === "alt" ? detailAlt : r.alt,
                display_name: field === "display_name" ? detailName : r.display_name,
              }
            : r
        )
      );
      setDetail((prev) =>
        prev
          ? {
              ...prev,
              alt: field === "alt" ? detailAlt : prev.alt,
              display_name: field === "display_name" ? detailName : prev.display_name,
            }
          : null
      );
    } catch {
      setDetailMsg("Network error.");
      setDetailMsgType("error");
    } finally {
      setDetailSaving(false);
    }
  };

  const deleteAsset = async (publicId: string) => {
    const label = currentType === "video" ? "video" : "image";
    if (!window.confirm(`Delete this ${label}? This cannot be undone.`)) return;
    try {
      const res = await fetch("/api/admin/cloudinary/resources", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ public_id: publicId }),
      });
      if (res.ok) {
        closeDetail();
        setSelected((prev) => {
          const next = new Set(prev);
          next.delete(publicId);
          return next;
        });
        setResources((prev) => prev.filter((r) => r.public_id !== publicId));
      }
    } catch {
      // silent fail
    }
  };

  const deleteSelected = async () => {
    if (selected.size === 0) return;
    const label = currentType === "video" ? "video" : "image";
    if (
      !window.confirm(
        `Delete ${selected.size} ${label}${selected.size > 1 ? "s" : ""}? This cannot be undone.`
      )
    )
      return;
    setDeleting(true);
    for (const id of selected) {
      try {
        await fetch("/api/admin/cloudinary/resources", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ public_id: id }),
        });
      } catch {
        // continue
      }
    }
    setSelected(new Set());
    setDeleting(false);
    await fetchResources(undefined, currentType);
  };

  const copyUrl = async (resource: MediaResource) => {
    const url = getCloudinaryOptimizedUrl(resource.url);
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard not available
    }
  };

  const filteredResources = search
    ? resources.filter((r) =>
        filename(r.public_id).toLowerCase().includes(search.toLowerCase())
      )
    : resources;

  const isVideoMode = currentType === "video";
  const emptyLabel = isVideoMode ? "No videos uploaded yet." : "No images uploaded yet.";
  const emptySearchLabel = isVideoMode ? "No videos match your search." : "No images match your search.";

  return (
    <div className="flex gap-0 h-full">
      {/* Main area */}
      <div className="flex-1 min-w-0 space-y-4">
        {/* Top bar */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Resource type toggle — only shown when resourceType="both" */}
          {resourceType === "both" && (
            <div className="flex items-center rounded-full border border-[rgba(26,26,26,0.14)] overflow-hidden shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab("image")}
                className={`px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === "image"
                    ? "bg-[#1a1a1a] text-white"
                    : "text-[#666662] hover:text-[#1a1a1a]"
                }`}
              >
                Images
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("video")}
                className={`px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === "video"
                    ? "bg-[#1a1a1a] text-white"
                    : "text-[#666662] hover:text-[#1a1a1a]"
                }`}
              >
                Videos
              </button>
            </div>
          )}

          <input
            type="text"
            placeholder="Search by filename…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 min-w-[180px] px-3 py-2 text-sm bg-white border border-[rgba(26,26,26,0.14)] focus:border-[#F24E1E] outline-none"
          />
          <button
            type="button"
            onClick={() => fetchResources(undefined, currentType)}
            className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium border border-[rgba(26,26,26,0.14)] text-[#666662] hover:border-[#F24E1E] hover:text-[#F24E1E] transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>

        {/* Upload dropzone */}
        <div
          className="border-2 border-dashed border-[rgba(26,26,26,0.18)] hover:border-[#F24E1E] transition-colors p-6 text-center cursor-pointer"
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          onClick={() => fileInputRef.current?.click()}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept={isVideoMode ? "video/*" : "image/*"}
            className="hidden"
            onChange={handleFileInput}
          />
          {uploading ? (
            <div className="flex items-center justify-center gap-2 text-sm text-[#666662]">
              <Loader2 className="w-4 h-4 animate-spin text-[#F24E1E]" />
              Uploading…
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-sm text-[#666662]">
              <Upload className="w-6 h-6 text-[#F24E1E]" />
              <span>
                {isVideoMode
                  ? "Drop videos here or click to upload"
                  : "Drop images here or click to upload"}
              </span>
              <span className="text-xs text-[#999]">
                {isVideoMode ? "Max 100 MB · Videos only" : "Max 5 MB · Images only"}
              </span>
            </div>
          )}
        </div>

        {uploadError && (
          <p className="flex items-center gap-2 text-sm text-[#D13D12]">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {uploadError}
          </p>
        )}
        {uploadSuccess && (
          <p className="flex items-center gap-2 text-sm text-[#1a1a1a]">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-[#F24E1E]" />
            {uploadSuccess}
          </p>
        )}

        {/* Selection toolbar */}
        {mode === "library" && selected.size > 0 && (
          <div className="flex items-center gap-4 px-4 py-2.5 bg-[#1a1a1a] text-white text-sm">
            <span className="flex-1">{selected.size} selected</span>
            <button
              type="button"
              onClick={() => setSelected(new Set())}
              className="text-white/60 hover:text-white transition-colors cursor-pointer text-xs"
            >
              Deselect all
            </button>
            <button
              type="button"
              onClick={deleteSelected}
              disabled={deleting}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#D13D12] hover:bg-[#B83410] text-white text-xs transition-colors disabled:opacity-60 cursor-pointer"
            >
              {deleting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <Trash2 className="w-3.5 h-3.5" />
              Delete all
            </button>
          </div>
        )}

        {/* Grid */}
        {loading ? (
          <div className="flex items-center justify-center py-20 text-sm text-[#666662]">
            <Loader2 className="w-5 h-5 animate-spin text-[#F24E1E] mr-2" />
            Loading media…
          </div>
        ) : fetchError ? (
          <p className="flex items-center gap-2 text-sm text-[#D13D12] py-8">
            <AlertCircle className="w-4 h-4 shrink-0" />
            {fetchError}
          </p>
        ) : filteredResources.length === 0 ? (
          <p className="py-16 text-center text-sm text-[#666662]">
            {search ? emptySearchLabel : emptyLabel}
          </p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {filteredResources.map((resource) => {
              const isSelected = selected.has(resource.public_id);
              const isVid = isVideoMode || resource.resource_type === "video";

              return (
                <div
                  key={resource.public_id}
                  onClick={() => handleTileClick(resource)}
                  className={`relative group cursor-pointer border-2 transition-all ${
                    isSelected
                      ? "border-[#E2B742]"
                      : "border-transparent hover:border-[rgba(26,26,26,0.14)]"
                  }`}
                >
                  <div className="aspect-square bg-[#1a1a1a] overflow-hidden">
                    {isVid ? (
                      <VideoThumbnail url={resource.url} />
                    ) : (
                      <img
                        src={getCloudinaryOptimizedUrl(resource.url, {
                          width: 300,
                          height: 300,
                          crop: "fill",
                        })}
                        alt={resource.alt || filename(resource.public_id)}
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    )}
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-[#1a1a1a]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    {isSelected ? <Check className="w-6 h-6 text-[#E2B742]" /> : null}
                  </div>
                  {/* Selected badge */}
                  {isSelected && (
                    <div className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-[#E2B742] flex items-center justify-center">
                      <Check className="w-3 h-3 text-[#1a1a1a]" />
                    </div>
                  )}
                  <p className="px-1 py-1 text-[10px] text-[#666662] truncate">
                    {filename(resource.public_id)}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {/* Load more */}
        {nextCursor && !loading && (
          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => fetchResources(nextCursor, currentType)}
              disabled={loadingMore}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-medium border border-[rgba(26,26,26,0.14)] text-[#666662] hover:border-[#F24E1E] hover:text-[#F24E1E] transition-colors disabled:opacity-60 cursor-pointer"
            >
              {loadingMore && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              Load more
            </button>
          </div>
        )}
      </div>

      {/* Detail panel (library mode only) */}
      {mode === "library" && detail && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-[#1a1a1a]/50 z-30"
            onClick={closeDetail}
          />
          <div className="fixed bottom-0 left-0 right-0 lg:static lg:w-80 lg:shrink-0 bg-white border-t border-[rgba(26,26,26,0.14)] lg:border-t-0 lg:border-l z-40 lg:z-auto overflow-y-auto max-h-[70vh] lg:max-h-none">
            <div className="p-4 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.15em] text-[#666662]">
                  Details
                </span>
                <button
                  type="button"
                  onClick={closeDetail}
                  className="p-1 text-[#757575] hover:text-[#1a1a1a] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Preview */}
              <div className="bg-[#1a1a1a]">
                {isVideoMode ? (
                  <video
                    src={detail.url}
                    poster={videoPosterUrl(detail.url)}
                    muted
                    autoPlay
                    loop
                    playsInline
                    className="w-full h-40 object-cover"
                  />
                ) : (
                  <img
                    src={getCloudinaryOptimizedUrl(detail.url, {
                      width: 600,
                      height: 400,
                      crop: "fill",
                    })}
                    alt={detail.alt || filename(detail.public_id)}
                    className="w-full h-40 object-cover"
                  />
                )}
              </div>

              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#666662] mb-1">
                  Filename
                </p>
                <p className="text-sm text-[#1a1a1a] break-all">
                  {filename(detail.public_id)}
                </p>
              </div>

              <div className="flex gap-4 text-xs text-[#666662]">
                {!isVideoMode && (
                  <span>
                    {detail.width}×{detail.height}
                  </span>
                )}
                <span>{formatBytes(detail.bytes)}</span>
              </div>

              {/* Alt text (images only) */}
              {!isVideoMode && (
                <div>
                  <label className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#666662] mb-1 block">
                    Alt text
                  </label>
                  <input
                    type="text"
                    value={detailAlt}
                    onChange={(e) => setDetailAlt(e.target.value)}
                    placeholder="Describe the image…"
                    className="w-full px-3 py-2 text-sm bg-white border border-[rgba(26,26,26,0.14)] focus:border-[#F24E1E] outline-none mb-1.5"
                  />
                  <button
                    type="button"
                    onClick={() => saveDetailField("alt")}
                    disabled={detailSaving}
                    className="text-xs px-3 py-1.5 bg-[#F24E1E] hover:bg-[#D13D12] text-white disabled:opacity-60 cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              )}

              <div>
                <label className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#666662] mb-1 block">
                  Display name
                </label>
                <input
                  type="text"
                  value={detailName}
                  onChange={(e) => setDetailName(e.target.value)}
                  placeholder="Friendly name…"
                  className="w-full px-3 py-2 text-sm bg-white border border-[rgba(26,26,26,0.14)] focus:border-[#F24E1E] outline-none mb-1.5"
                />
                <button
                  type="button"
                  onClick={() => saveDetailField("display_name")}
                  disabled={detailSaving}
                  className="text-xs px-3 py-1.5 bg-[#F24E1E] hover:bg-[#D13D12] text-white disabled:opacity-60 cursor-pointer"
                >
                  Rename
                </button>
              </div>

              {detailMsg && (
                <p
                  className={`flex items-center gap-1.5 text-xs ${
                    detailMsgType === "success" ? "text-[#1a1a1a]" : "text-[#D13D12]"
                  }`}
                >
                  {detailMsgType === "success" ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#F24E1E] shrink-0" />
                  ) : (
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  )}
                  {detailMsg}
                </p>
              )}

              <button
                type="button"
                onClick={() => copyUrl(detail)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs border border-[rgba(26,26,26,0.14)] text-[#666662] hover:border-[#F24E1E] hover:text-[#F24E1E] transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Clipboard className="w-3.5 h-3.5" />
                    Copy URL
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => deleteAsset(detail.public_id)}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 text-xs border border-[rgba(209,61,18,0.3)] text-[#D13D12] hover:border-[#D13D12] hover:bg-[#D13D12]/5 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

/** Renders a video thumbnail; falls back to a play-icon overlay if the video can't load. */
function VideoThumbnail({ url }: { url: string }) {
  const [failed, setFailed] = useState(false);
  const poster = videoPosterUrl(url);

  if (failed) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-[#1a1a1a]">
        <Play className="w-10 h-10 text-white/40" />
      </div>
    );
  }

  return (
    <video
      src={url}
      poster={poster}
      muted
      autoPlay
      loop
      playsInline
      className="w-full h-full object-cover"
      onError={() => setFailed(true)}
    />
  );
}
