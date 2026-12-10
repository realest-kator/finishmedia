/**
 * Finish Media — Public Form Submissions
 *
 * Shared helpers for the public contact / partner / join endpoints.
 * Validation + persistence to Supabase, with a graceful no-database mode
 * so local development and preview deployments never lose a submission.
 */

import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";

export interface SubmissionPayload {
  [key: string]: unknown;
}

export interface FieldCheck {
  ok: boolean;
  error?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function cleanString(value: unknown, maxLength = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

export function requireText(
  value: unknown,
  label: string,
  maxLength = 2000
): FieldCheck {
  const v = cleanString(value, maxLength);
  if (!v) return { ok: false, error: `${label} is required.` };
  return { ok: true };
}

export function requireEmail(value: unknown): FieldCheck {
  const v = cleanString(value, 200).toLowerCase();
  if (!v) return { ok: false, error: "Email is required." };
  if (!EMAIL_RE.test(v)) return { ok: false, error: "Please enter a valid email address." };
  return { ok: true };
}

export function optionalString(value: unknown, maxLength = 500): string {
  return cleanString(value, maxLength);
}

/**
 * Insert a submission into a Supabase table.
 * Returns `stored: false` when Supabase is not configured — the caller
 * still reports success so no enquiry is silently dropped in preview mode.
 */
export async function insertSubmission(
  table: string,
  payload: SubmissionPayload
): Promise<{ stored: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    console.warn(`[FM_SUBMIT] Supabase not configured — "${table}" submission not persisted.`, payload);
    return { stored: false };
  }
  try {
    const sb = getSupabaseAdmin();
    const { error } = await sb.from(table).insert(payload);
    if (error) {
      console.error(`[FM_SUBMIT] Insert into ${table} failed:`, error.message);
      return { stored: false, error: error.message };
    }
    return { stored: true };
  } catch (err) {
    console.error(`[FM_SUBMIT] Insert into ${table} threw:`, err);
    return { stored: false, error: err instanceof Error ? err.message : "Unknown error" };
  }
}

/**
 * Simple in-memory per-IP rate limiter for public form endpoints.
 * Returns the number of seconds the caller must wait, or 0 when allowed.
 */
const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(
  key: string,
  limit = 5,
  windowMs = 10 * 60 * 1000
): { allowed: boolean; retryAfter: number } {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || now > bucket.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return { allowed: true, retryAfter: 0 };
  }

  bucket.count += 1;
  if (bucket.count > limit) {
    return { allowed: false, retryAfter: Math.ceil((bucket.resetAt - now) / 1000) };
  }
  return { allowed: true, retryAfter: 0 };
}

export function clientIp(headers: Headers): string {
  const cfIp = headers.get("cf-connecting-ip");
  if (cfIp) return cfIp.trim();
  const vercelIp = headers.get("x-vercel-forwarded-for");
  if (vercelIp) return vercelIp.split(",")[0].trim();
  const realIp = headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const parts = forwarded.split(",").map((p) => p.trim()).filter(Boolean);
    return parts[parts.length - 1] || "127.0.0.1";
  }
  return "127.0.0.1";
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Send an admin notification email via Resend when a public form is submitted.
 * Non-blocking and safe when RESEND_API_KEY is not configured.
 */
export async function notifyAdminSubmission(opts: {
  subject: string;
  replyTo?: string;
  fields: Array<[string, string | null | undefined]>;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ADMIN_NOTIFICATION_EMAIL || process.env.NEXT_PUBLIC_BRAND_EMAIL;
  const from = process.env.RESEND_FROM_EMAIL || "Finish Media <no-reply@finishmedia.org>";

  if (!apiKey || !to) {
    return;
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);
    const rows = opts.fields
      .filter(([, val]) => val && String(val).trim() !== "")
      .map(
        ([label, val]) =>
          `<tr><td style="padding:6px 12px;font-weight:600;color:#444;vertical-align:top;">${escapeHtml(
            label
          )}</td><td style="padding:6px 12px;color:#1a1a1a;white-space:pre-wrap;">${escapeHtml(
            String(val)
          )}</td></tr>`
      )
      .join("");

    await resend.emails.send({
      from,
      to,
      replyTo: opts.replyTo,
      subject: opts.subject,
      html: `<div style="font-family:sans-serif;max-width:600px;margin:0 auto;border:1px solid #e5e3dc;border-radius:8px;overflow:hidden;"><div style="background:#1a1a1a;color:#fff;padding:16px 20px;font-weight:600;">Finish Media — New Submission</div><table style="width:100%;border-collapse:collapse;padding:12px;">${rows}</table></div>`,
    });
  } catch (err) {
    console.error("[FM_NOTIFY_EMAIL_ERROR]", err);
  }
}

