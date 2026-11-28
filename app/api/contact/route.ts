import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { EMAIL, PHONE } from "@/lib/business";
import { isHoneypotTriggered, validateInquiry } from "@/lib/inquiry-validation";

const MAX_BODY_BYTES = 16_384;

export async function POST(req: NextRequest) {
  let rawText: string;
  try {
    rawText = await req.text();
  } catch {
    return NextResponse.json({ error: "Unable to read request body." }, { status: 400 });
  }

  if (rawText.length > MAX_BODY_BYTES) {
    return NextResponse.json({ error: "Request payload is too large." }, { status: 400 });
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ error: "Malformed JSON request body." }, { status: 400 });
  }

  // Silently drop honeypot bot submissions
  if (isHoneypotTriggered(parsed)) {
    return NextResponse.json({ success: true });
  }

  const validation = validateInquiry(parsed);
  if (!validation.ok) {
    return NextResponse.json({ error: validation.error }, { status: 400 });
  }

  const { name, email, phone, intent, message } = validation.value;
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (!apiKey) {
    if (process.env.NODE_ENV === "development") {
      console.log("[dev] Contact inquiry validated (no RESEND_API_KEY set):", validation.value);
      return NextResponse.json({ success: true, devSimulated: true });
    }
    return NextResponse.json(
      {
        error: `Email delivery is temporarily unavailable. Please call or text Chelsey directly at ${PHONE} or email ${EMAIL}.`,
        fallbackEmail: EMAIL,
        fallbackPhone: PHONE,
      },
      { status: 503 }
    );
  }

  const fromEmail =
    process.env.RESEND_FROM_EMAIL?.trim() ||
    "Chelsey Fanning Website <inquiries@chelseyfanning.com>";
  const toEmails = (process.env.RESEND_TO_EMAIL || EMAIL)
    .split(",")
    .map((addr) => addr.trim())
    .filter(Boolean);

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: toEmails.length > 0 ? toEmails : [EMAIL],
      ...(email ? { replyTo: email } : {}),
      subject: `Website inquiry from ${name}${intent ? ` (${intent})` : ""}`,
      text: [
        `New inquiry from chelseyfanning.com`,
        `------------------------------------`,
        `Name:    ${name}`,
        `Phone:   ${phone || "Not provided"}`,
        `Email:   ${email || "Not provided"}`,
        `Intent:  ${intent || "Not specified"}`,
        ``,
        `Message:`,
        message || "(No message body provided)",
      ].join("\n"),
    });

    if (error) {
      console.error("Resend delivery error:", error);
      return NextResponse.json(
        {
          error: `Could not deliver your message automatically. Please call or text ${PHONE} or email ${EMAIL} directly.`,
          fallbackEmail: EMAIL,
          fallbackPhone: PHONE,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Contact route exception:", err);
    return NextResponse.json(
      {
        error: `Something went wrong sending your message. Please call or text ${PHONE} or email ${EMAIL} directly.`,
        fallbackEmail: EMAIL,
        fallbackPhone: PHONE,
      },
      { status: 500 }
    );
  }
}
