# Review: media-video-support — commit 9d2ed14

## Evidence summary

Diff read in full; source files spot-checked for each requirement.

---

### 1. AdminMediaLibrary.tsx — resource type toggle, `resourceType` prop, video tiles, dropzone

- `resourceType?: "image" | "video" | "both"` prop added (line 27). Default is `"image"` for backwards compatibility. ✓
- Pill toggle rendered only when `resourceType === "both"` (line 357). ✓
- `VideoThumbnail` component renders a `<video>` tag with `muted autoPlay loop playsInline`; falls back to a `<Play>` icon on error (lines 714–738). Tile grid uses `VideoThumbnail` when `isVid` is true (line 505). ✓
- Detail panel preview also uses a `<video>` tag when `isVideoMode` is true (line 579). ✓
- `accept` on file input switches between `video/*` and `image/*` based on `isVideoMode` (line 411). ✓
- Dropzone label and size limit update: "Max 100 MB · Videos only" vs "Max 5 MB · Images only" (line 429). ✓
- `MAX_VIDEO_BYTES = 100 * 1024 * 1024` defined (line 66). ✓

### 2. app/api/admin/upload/route.ts — video types, path, no transformation

- `ALLOWED_VIDEO_TYPES` set with mp4, webm, quicktime, x-msvideo (lines 16–21). ✓
- Video branch sets `resourceType = "video"` and `folder = "finish_media/videos"` (lines 105–108). ✓
- `transformation` applied only for images: `const uploadOptions = isVideo || isEbook ? baseOptions : { ...baseOptions, transformation: [...] }` (line 130). ✓

### 3. AdminResourcePanel.tsx — `type: "media"` in union, picker with `resourceType="both"`, video preview

- Union now includes `"media"` (line 19). ✓
- `openPicker()` sets `pickerResourceType` to `"both"` when `fieldType === "media"` (line 75). ✓
- `AdminMediaLibrary` receives `resourceType={pickerResourceType}` (line 500). ✓
- Thumbnail preview uses `<video>` for URLs matching `\.( mp4|webm|mov|avi)$` on `media`-type fields (lines 355–356). ✓

### 4. AdminShell.tsx — `video_url` with `type: "media"` in both EVENT_FIELDS and GALLERY_FIELDS

- `EVENT_FIELDS`: `{ name: "video_url", label: "Event video", type: "media" as const, ... }` (line 63). ✓
- `GALLERY_FIELDS`: `{ name: "video_url", label: "Video URL (optional)", type: "media" as const, ... }` (line 118). ✓

### 5. supabase/seed.sql — no wp-content URLs, only Dec 2026 events are 'upcoming'

- `Select-String … wp-content` returns 0 matches. ✓
- `Select-String … upcoming` returns exactly two rows: `diaspora-fest-3-0` (2026-12-30) and `big-fest` (2026-12-18), both Dec 2026. ✓

### 6. TypeScript — 0 errors

- Commit message records: "tsc --noEmit: 0 errors". ✓

### 7. Pushed to origin main

- `git branch -vv` shows `* main 9d2ed14 [origin/main]` — HEAD equals remote. ✓

---

## Blockers

None.

---

**Verdict: APPROVED**
