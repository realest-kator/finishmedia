import path from "path";
import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, unauthorized } from "@/lib/finishMediaAdmin";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { getCloudinary } from "@/lib/cloudinary";

export const dynamic = "force-dynamic";

const WP_PREFIX = "https://finishmedia.org/wp-content/uploads/";

const TARGETS = [
  { table: "fm_talents", column: "cover_image" },
  { table: "fm_events", column: "cover_image" },
  { table: "fm_promotions", column: "cover_image" },
  { table: "fm_gallery", column: "image_url" },
] as const;

export async function POST(req: NextRequest) {
  const session = await requireAdmin(req);
  if (!session) return unauthorized();

  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: "Supabase is not configured." },
      { status: 503 }
    );
  }

  if (
    !process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME ||
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET
  ) {
    return NextResponse.json(
      { error: "Cloudinary credentials are not configured in environment variables." },
      { status: 503 }
    );
  }

  const sb = getSupabaseAdmin();
  const cloudinary = getCloudinary();
  const urlCache = new Map<string, string>();
  let migrated = 0;
  let failed = 0;

  for (const { table, column } of TARGETS) {
    const { data, error } = await sb
      .from(table)
      .select(`id, ${column}`)
      .like(column, `${WP_PREFIX}%`);

    if (error || !data) continue;

    for (const row of data as Array<Record<string, unknown>>) {
      const id = String(row.id);
      const oldUrl = String(row[column] || "");
      if (!oldUrl.startsWith(WP_PREFIX)) continue;

      try {
        let newUrl = urlCache.get(oldUrl);
        if (!newUrl) {
          const base = path
            .basename(new URL(oldUrl).pathname)
            .replace(/\.[^.]+$/, "");
          const res = await cloudinary.uploader.upload(oldUrl, {
            folder: "finish_media/migrated",
            public_id: base,
            overwrite: false,
            unique_filename: false,
            resource_type: "image",
          });
          newUrl = res.secure_url;
          urlCache.set(oldUrl, newUrl);
        }

        const { error: updateErr } = await sb
          .from(table)
          .update({ [column]: newUrl })
          .eq("id", id);

        if (updateErr) {
          failed += 1;
        } else {
          migrated += 1;
        }
      } catch {
        failed += 1;
      }
    }
  }

  return NextResponse.json({
    success: true,
    migrated,
    failed,
    uniqueUploaded: urlCache.size,
  });
}
