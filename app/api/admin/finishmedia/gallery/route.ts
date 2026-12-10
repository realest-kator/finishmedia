import { NextRequest, NextResponse } from "next/server";
import { crudHandlers } from "@/lib/finishMediaCrud";

export const dynamic = "force-dynamic";

const handlers = crudHandlers("gallery", {
  order: "sort_order",
  ascending: true,
  required: ["image_url"],
  slugFrom: "title",
});

export const GET = handlers.GET;
export const POST = handlers.POST;
