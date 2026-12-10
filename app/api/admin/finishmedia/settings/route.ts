import { NextRequest, NextResponse } from "next/server";
import {
  requireAdmin,
  unauthorized,
  serverError,
  listRows,
  updateRow,
  insertRow,
} from "@/lib/finishMediaAdmin";
import { DEFAULT_SETTINGS } from "@/app/data/finishmedia";

export const dynamic = "force-dynamic";

const SETTINGS_ID = "finishmedia";
const TABLE = "fm_settings";

export async function GET(req: NextRequest) {
  try {
    const session = await requireAdmin(req);
    if (!session) return unauthorized();

    const { data, error } = await listRows(TABLE);
    if (error) return serverError(new Error(error));

    const rows = data as Record<string, unknown>[];
    const row = rows.find((r) => r.id === SETTINGS_ID);
    const settings = (row?.settings as Record<string, unknown>) || DEFAULT_SETTINGS;

    return NextResponse.json({
      success: true,
      data: { ...DEFAULT_SETTINGS, ...settings },
    });
  } catch (err) {
    return serverError(err);
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await requireAdmin(req);
    if (!session) return unauthorized();

    const body = (await req.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;
    if (!body) {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const payload = body.settings && typeof body.settings === "object"
      ? (body.settings as Record<string, unknown>)
      : body;

    const { data, error } = await listRows(TABLE);
    if (error) return serverError(new Error(error));

    const rows = data as Record<string, unknown>[];
    const existing = rows.find((r) => r.id === SETTINGS_ID);

    if (existing) {
      const merged = {
        ...DEFAULT_SETTINGS,
        ...((existing.settings as Record<string, unknown>) || {}),
        ...payload,
      };
      const result = await updateRow(TABLE, SETTINGS_ID, { settings: merged });
      if (result.error) {
        return NextResponse.json({ error: result.error }, { status: 500 });
      }
      return NextResponse.json({ success: true, data: merged });
    }

    const merged = { ...DEFAULT_SETTINGS, ...payload };
    const result = await insertRow(TABLE, { id: SETTINGS_ID, settings: merged });
    if (result.error) {
      return NextResponse.json({ error: result.error }, { status: 500 });
    }
    return NextResponse.json({ success: true, data: merged });
  } catch (err) {
    return serverError(err);
  }
}

