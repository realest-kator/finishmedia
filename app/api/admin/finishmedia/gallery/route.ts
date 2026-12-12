import { NextRequest, NextResponse } from "next/server";
import { crudHandlers } from "@/lib/finishMediaCrud";

export const dynamic = "force-dynamic";

const handlers = crudHandlers("gallery", {
  order: "created_at",
  ascending: false,
  required: ["image_url"],
  slugFrom: "title",
});

export const GET = handlers.GET;
export const POST = handlers.POST;
