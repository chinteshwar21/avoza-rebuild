import { NextResponse } from "next/server";
import { CONTENT } from "../../../data/content";

interface ContactBody {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  services?: unknown;
  service_other?: unknown;
  message?: unknown;
  website?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactBody;

    // Honeypot check: silent success without forwarding
    const honeypot = String(body.website ?? "").trim();
    if (honeypot) {
      return NextResponse.json({ ok: true, message: "Message received." });
    }

    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const message = String(body.message ?? "").trim();
    const services = Array.isArray(body.services)
      ? body.services.map((s) => String(s).trim()).filter(Boolean)
      : [];
    const serviceOther = String(body.service_other ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in every required field." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "That email address doesn't look right." },
        { status: 400 }
      );
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) {
      return NextResponse.json(
        {
          ok: false,
          error:
            "Contact form email delivery is not configured (RESEND_API_KEY is missing).",
        },
        { status: 500 }
      );
    }

    const servicesLine =
      [...services, serviceOther].filter(Boolean).join(", ") || "Not specified";

    const resendRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: "AVOZA <onboarding@resend.dev>",
        to: CONTENT.site.email,
        reply_to: email,
        subject: `New project brief from ${name}`,
        text: [
          "New brief from AVOZA website",
          "",
          `Name: ${name}`,
          `Email: ${email}`,
          phone ? `Phone: ${phone}` : null,
          `Services: ${servicesLine}`,
          "",
          "Message:",
          message,
        ]
          .filter((line): line is string => Boolean(line))
          .join("\n"),
      }),
    });

    if (!resendRes.ok) {
      return NextResponse.json(
        { ok: false, error: "Could not send the brief. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
