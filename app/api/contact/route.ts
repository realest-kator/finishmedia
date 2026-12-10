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
    const limit = rateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
    if (!limit.allowed) {
      return NextResponse.json(
        {
          error: `Too many messages sent. Please try again in ${Math.ceil(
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

    const message = requireText(body.message, "Message", 5000);
    if (!message.ok) {
      return NextResponse.json({ error: message.error }, { status: 400 });
    }

    const payload = {
      name: optionalString(body.name, 120),
      email: optionalString(body.email, 200).toLowerCase(),
      phone: optionalString(body.phone, 60) || null,
      subject: optionalString(body.subject, 200) || null,
      message: optionalString(body.message, 5000),
      status: "new",
    };

    const { stored } = await insertSubmission("fm_contact_submissions", payload);

    await notifyAdminSubmission({
      subject: `Contact Inquiry: ${payload.subject || payload.name}`,
      replyTo: payload.email,
      fields: [
        ["Name", payload.name],
        ["Email", payload.email],
        ["Phone", payload.phone],
        ["Subject", payload.subject],
        ["Message", payload.message],
      ],
    });

    return NextResponse.json({
      success: true,
      stored,
      message:
        "Thank you, your message has been received. Our team will respond within 48 hours.",
    });
  } catch (err) {
    console.error("[FM_CONTACT_ERROR]", err);
    return NextResponse.json(
      { error: "Internal server error. Please try again later." },
      { status: 500 }
    );
  }
}

