import { NextRequest, NextResponse } from "next/server";
import { requireAdmin, unauthorized, serverError, listRows } from "@/lib/finishMediaAdmin";

export const dynamic = "force-dynamic";

async function count(table: string, where?: { column: string; value: string }) {
  const { data, error } = await listRows(table);
  if (error) return 0;
  const rows = data as Record<string, unknown>[];
  if (!where) return rows.length;
  return rows.filter((r) => String(r[where.column]) === where.value).length;
}

export async function GET(req: NextRequest) {
  try {
    const session = await requireAdmin(req);
    if (!session) return unauthorized();

    const [
      talents,
      publishedTalents,
      events,
      upcomingEvents,
      promotions,
      gallery,
      posts,
      publishedPosts,
      contactSubmissions,
      partnerSubmissions,
      talentApplications,
    ] = await Promise.all([
      count("fm_talents"),
      count("fm_talents", { column: "status", value: "published" }),
      count("fm_events"),
      count("fm_events", { column: "status", value: "upcoming" }),
      count("fm_promotions"),
      count("fm_gallery"),
      count("fm_blog_posts"),
      count("fm_blog_posts", { column: "status", value: "published" }),
      count("fm_contact_submissions"),
      count("fm_partner_submissions"),
      count("fm_talent_applications"),
    ]);

    return NextResponse.json({
      success: true,
      data: {
        talents,
        publishedTalents,
        events,
        upcomingEvents,
        promotions,
        gallery,
        posts,
        publishedPosts,
        contactSubmissions,
        partnerSubmissions,
        talentApplications,
      },
    });
  } catch (err) {
    return serverError(err);
  }
}

