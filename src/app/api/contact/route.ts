import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (name.length < 2 || !isValidEmail(email) || subject.length < 3 || message.length < 10) {
    return NextResponse.json(
      { error: "Please complete all fields with valid information." },
      { status: 400 }
    );
  }

  const recipientEmail =
    process.env.CONTACT_TO_EMAIL ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL ||
    "pavansaipolaboina@gmail.com";

  // Option 1: Resend serverless API (recommended for Vercel)
  const resendApiKey = process.env.RESEND_API_KEY;
  if (resendApiKey) {
    const fromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errorText = await resendRes.text();
        console.error("Resend delivery failed:", errorText);
        return NextResponse.json(
          { error: "Email delivery service returned an error. Please try the mailto link." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        delivered: true,
        message: "Thank you! Your message has been delivered successfully.",
      });
    } catch (err) {
      console.error("Resend network error:", err);
      return NextResponse.json(
        { error: "Unable to reach the email delivery service right now." },
        { status: 502 }
      );
    }
  }

  // Option 2: Generic webhook integration (e.g. Formspree / Make / Zapier)
  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          { error: "Webhook delivery failed. Please use the direct email link." },
          { status: 502 }
        );
      }

      return NextResponse.json({
        delivered: true,
        message: "Thank you! Your message has been submitted successfully.",
      });
    } catch {
      return NextResponse.json(
        { error: "Unable to reach the contact webhook right now." },
        { status: 502 }
      );
    }
  }

  // Option 3: Clean mailto fallback when no server secret is configured
  const mailtoSubject = encodeURIComponent(subject);
  const mailtoBody = encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\n\n${message}`
  );

  return NextResponse.json({
    delivered: false,
    fallbackRequired: true,
    mailtoUrl: `mailto:${recipientEmail}?subject=${mailtoSubject}&body=${mailtoBody}`,
    message:
      "Server email delivery is not configured yet (set RESEND_API_KEY in Vercel to enable). Click below to send directly via your email client.",
  });
}
