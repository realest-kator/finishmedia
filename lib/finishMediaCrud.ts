/**
 * Finish Media — Generic Admin CRUD Handlers
 *
 * Each /api/admin/finishmedia/<resource> route wires these up so the
 * behaviour stays consistent across every collection.
 */

import { NextRequest, NextResponse } from "next/server";
import {
  requireAdmin,
  unauthorized,
  notFound,
  serverError,
  pickFields,
  slugify,
  listRows,
  insertRow,
  updateRow,
  deleteRow,
  RESOURCE_TABLES,
  type AdminResource,
} from "@/lib/finishMediaAdmin";

export interface CrudOptions {
  order?: string;
  ascending?: boolean;
  /** Fields that must be present on create. */
  required?: string[];
  /** Auto-generate a slug from this field when missing. */
  slugFrom?: string;
}

export function crudHandlers(resource: AdminResource, options: CrudOptions = {}) {
  const table = RESOURCE_TABLES[resource];

  const list = async (req: NextRequest) => {
    try {
      const session = await requireAdmin(req);
      if (!session) return unauthorized();

      const { data, error } = await listRows(table, {
        order: options.order,
        ascending: options.ascending,
      });
      if (error) return serverError(new Error(error));
      return NextResponse.json({ success: true, data, count: data.length });
    } catch (err) {
      return serverError(err);
    }
  };

  const create = async (req: NextRequest) => {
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

      const payload = pickFields(resource, body);

      for (const field of options.required || []) {
        const value = payload[field];
        if (value === undefined || value === null || value === "") {
          return NextResponse.json(
            { error: `"${field}" is required.` },
            { status: 400 }
          );
        }
      }

      if (options.slugFrom && !payload.slug && payload[options.slugFrom]) {
        payload.slug = slugify(String(payload[options.slugFrom]));
      }

      const { data, error } = await insertRow(table, payload);
      if (error) {
        return NextResponse.json({ error }, { status: 500 });
      }
      return NextResponse.json({ success: true, data }, { status: 201 });
    } catch (err) {
      return serverError(err);
    }
  };

  return { GET: list, POST: create };
}

export function crudItemHandlers(resource: AdminResource) {
  const table = RESOURCE_TABLES[resource];

  const read = async (
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) => {
    try {
      const session = await requireAdmin(req);
      if (!session) return unauthorized();

      const { id } = await context.params;
      const { data, error } = await listRows(table);
      if (error) return serverError(new Error(error));

      const rows = data as Record<string, unknown>[];
      const row = rows.find((r) => String(r.id) === id);
      if (!row) return notFound(resource);
      return NextResponse.json({ success: true, data: row });
    } catch (err) {
      return serverError(err);
    }
  };

  const update = async (
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) => {
    try {
      const session = await requireAdmin(req);
      if (!session) return unauthorized();

      const { id } = await context.params;
      const body = (await req.json().catch(() => null)) as Record<
        string,
        unknown
      > | null;
      if (!body) {
        return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
      }

      const payload = pickFields(resource, body);
      if (Object.keys(payload).length === 0) {
        return NextResponse.json(
          { error: "No updatable fields supplied." },
          { status: 400 }
        );
      }

      const { data, error } = await updateRow(table, id, payload);
      if (error) return NextResponse.json({ error }, { status: 500 });
      return NextResponse.json({ success: true, data });
    } catch (err) {
      return serverError(err);
    }
  };

  const remove = async (
    req: NextRequest,
    context: { params: Promise<{ id: string }> }
  ) => {
    try {
      const session = await requireAdmin(req);
      if (!session) return unauthorized();

      const { id } = await context.params;
      const { ok, error } = await deleteRow(table, id);
      if (!ok) return NextResponse.json({ error }, { status: 500 });
      return NextResponse.json({ success: true });
    } catch (err) {
      return serverError(err);
    }
  };

  return { GET: read, PUT: update, PATCH: update, DELETE: remove };
}

/**
 * Handlers for the inbox-style resources (contact / partner / talent
 * applications): list everything, and update the status of one record.
 */
export function submissionHandlers(resource: AdminResource) {
  const table = RESOURCE_TABLES[resource];

  const list = async (req: NextRequest) => {
    try {
      const session = await requireAdmin(req);
      if (!session) return unauthorized();

      const { data, error } = await listRows(table, {
        order: "created_at",
        ascending: false,
      });
      if (error) return serverError(new Error(error));
      return NextResponse.json({ success: true, data, count: data.length });
    } catch (err) {
      return serverError(err);
    }
  };

  const setStatus = async (req: NextRequest) => {
    try {
      const session = await requireAdmin(req);
      if (!session) return unauthorized();

      const body = (await req.json().catch(() => null)) as Record<
        string,
        unknown
      > | null;
      if (!body || !body.id) {
        return NextResponse.json({ error: `"id" is required.` }, { status: 400 });
      }

      const payload = pickFields(resource, body);
      if (Object.keys(payload).length === 0) {
        return NextResponse.json(
          { error: "No updatable fields supplied." },
          { status: 400 }
        );
      }

      const { data, error } = await updateRow(table, String(body.id), payload);
      if (error) return NextResponse.json({ error }, { status: 500 });
      return NextResponse.json({ success: true, data });
    } catch (err) {
      return serverError(err);
    }
  };

  const remove = async (req: NextRequest) => {
    try {
      const session = await requireAdmin(req);
      if (!session) return unauthorized();

      const body = (await req.json().catch(() => null)) as Record<
        string,
        unknown
      > | null;
      if (!body || !body.id) {
        return NextResponse.json({ error: `"id" is required.` }, { status: 400 });
      }

      const { ok, error } = await deleteRow(table, String(body.id));
      if (!ok) return NextResponse.json({ error }, { status: 500 });
      return NextResponse.json({ success: true });
    } catch (err) {
      return serverError(err);
    }
  };

  return { GET: list, PATCH: setStatus, DELETE: remove };
}

