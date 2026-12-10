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
    const limit = rateLimit(`join:${ip}`, 3, 60 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Too many applications sent. Please try again in ${Math.ceil(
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

    const talentType = requireText(body.talent_type, "Talent type", 160);
    if (!talentType.ok) {
      return NextResponse.json({ error: talentType.error }, { status: 400 });
    }

    const message = requireText(body.message, "About you", 5000);
    if (!message.ok) {
      return NextResponse.json({ error: message.error }, { status: 400 });
    }

    const payload = {
      name: optionalString(body.name, 120),
      email: optionalString(body.email, 200).toLowerCase(),
      phone: optionalString(body.phone, 60) || null,
      talent_type: optionalString(body.talent_type, 160),
      portfolio_url: optionalString(body.portfolio, 400) || null,
      message: optionalString(body.message, 5000),
      status: "new",
    };

    const { stored } = await insertSubmission("fm_talent_applications", payload);

    await notifyAdminSubmission({
      subject: `Talent Application: ${payload.name} (${payload.talent_type})`,
      replyTo: payload.email,
      fields: [
        ["Name", payload.name],
        ["Email", payload.email],
        ["Phone", payload.phone],
        ["Talent Type", payload.talent_type],
        ["Portfolio", payload.portfolio_url],
        ["About", payload.message],
      ],
    });

    return NextResponse.json({
      success: true,
      stored,
      message:
        "Thank you for your interest in joining Finish Media. Our team will review your submission and reach out within 5 business days.",
    });
  } catch (err) {
    console.error("[FM_JOIN_ERROR]", err);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}

