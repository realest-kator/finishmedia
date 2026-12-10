import { NextRequest, NextResponse } from "next/server";
import {
  insertSubmission,
  requireEmail,
  requireText,
  optionalString,
  rateLimit,
  clientIp,
  notifyAdminSubmission,
} from "@/lib/finishMediaSubmissions";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const ip = clientIp(req.headers);
    const limit = rateLimit(`partner:${ip}`, 5, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Too many requests sent. Please try again in ${Math.ceil(
            limit.retryAfter / 60
          )} minute(s).`,
        },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const name = requireText(body.name, "Name", 120);
    if (!name.ok) {
      return NextResponse.json({ error: name.error }, { status: 400 });
    }

    const email = requireEmail(body.email);
    if (!email.ok) {
      return NextResponse.json({ error: email.error }, { status: 400 });
    }

    const brandName = requireText(body.brand_name, "Brand / company", 160);
    if (!brandName.ok) {
      return NextResponse.json({ error: brandName.error }, { status: 400 });
    }

    const message = requireText(body.message, "Campaign details", 5000);
    if (!message.ok) {
      return NextResponse.json({ error: message.error }, { status: 400 });
    }

    const payload = {
      name: optionalString(body.name, 120),
      email: optionalString(body.email, 200).toLowerCase(),
      phone: optionalString(body.phone, 60) || null,
      brand_name: optionalString(body.brand_name, 160),
      talent_type: optionalString(body.talent_type, 160) || null,
      message: optionalString(body.message, 5000),
      status: "new",
    };

    const { stored } = await insertSubmission("fm_partner_submissions", payload);

    await notifyAdminSubmission({
      subject: `Brand Partnership Inquiry: ${payload.brand_name}`,
      replyTo: payload.email,
      fields: [
        ["Name", payload.name],
        ["Email", payload.email],
        ["Phone", payload.phone],
        ["Brand", payload.brand_name],
        ["Talent Type", payload.talent_type],
        ["Message", payload.message],
      ],
    });

    return NextResponse.json({
      success: true,
      stored,
      message:
        "Thank you, your partnership request is in. Our partnerships team will reach out within 48 hours.",
    });
  } catch (err) {
    console.error("[FM_PARTNER_ERROR]", err);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}

