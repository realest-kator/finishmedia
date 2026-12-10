import { NextRequest, NextResponse } from "next/server";
import { crudHandlers } from "@/lib/finishMediaCrud";

export const dynamic = "force-dynamic";

const handlers = crudHandlers("talents", {
  order: "sort_order",
  ascending: true,
  required: ["slug", "name"],
  slugFrom: "name",
});

export const GET = handlers.GET;
export const POST = handlers.POST;
