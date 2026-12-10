import { NextRequest, NextResponse } from "next/server";
import { submissionHandlers } from "@/lib/finishMediaCrud";

export const dynamic = "force-dynamic";

const handlers = submissionHandlers("talent-applications");

export const GET = handlers.GET;
export const PATCH = handlers.PATCH;
export const DELETE = handlers.DELETE;
