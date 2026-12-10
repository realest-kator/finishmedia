import { NextRequest, NextResponse } from "next/server";
import { crudHandlers } from "@/lib/finishMediaCrud";

export const dynamic = "force-dynamic";

const handlers = crudHandlers("events", {
  order: "event_date",
  ascending: false,
  required: ["slug", "title"],
  slugFrom: "title",
});

export const GET = handlers.GET;
export const POST = handlers.POST;
