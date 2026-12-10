import { NextRequest, NextResponse } from "next/server";
import { crudItemHandlers } from "@/lib/finishMediaCrud";

export const dynamic = "force-dynamic";

const handlers = crudItemHandlers("promotions");

export const GET = handlers.GET;
export const PUT = handlers.PUT;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
