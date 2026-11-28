export type InquiryIntent = "buying" | "selling" | "both" | "";

export interface ValidatedInquiry {
  name: string;
  email: string;
  phone: string;
  intent: InquiryIntent;
  message: string;
}

export type InquiryValidationResult =
  | { ok: true; value: ValidatedInquiry }
  | { ok: false; error: string };

const ALLOWED_INTENTS = new Set<string>(["buying", "selling", "both", ""]);
const EMAIL_RE = /^[^\s@<>\r\n]+@[^\s@<>\r\n]+\.[^\s@<>\r\n]+$/;
const UNSAFE_SCHEME_RE = /\b(?:javascript|data|vbscript|file):/i;

/**
 * Silently detects filled honeypot fields (`company`) so automated spam bots
 * can be dropped without alerting them.
 */
export function isHoneypotTriggered(input: unknown): boolean {
  if (!input || typeof input !== "object" || Array.isArray(input)) return false;
  const record = input as Record<string, unknown>;
  return typeof record.company === "string" && record.company.trim() !== "";
}

/**
 * Server + client shared validation for buyer/seller inquiries.
 * Requires `name` AND at least one reply channel (`phone` OR `email`).
 * `intent` and `message` are optional to keep friction low for real clients.
 */
export function validateInquiry(input: unknown): InquiryValidationResult {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, error: "Invalid inquiry payload." };
  }

  const record = input as Record<string, unknown>;
  const raw: Record<"name" | "email" | "phone" | "intent" | "message", string> = {
    name: "",
    email: "",
    phone: "",
    intent: "",
    message: "",
  };

  for (const key of ["name", "email", "phone", "intent", "message"] as const) {
    const val = record[key];
    if (val === undefined || val === null) continue;
    if (typeof val !== "string") {
      return { ok: false, error: `Invalid field format for ${key}.` };
    }
    raw[key] = val.trim();
  }

  if (!raw.name) {
    return { ok: false, error: "Please share your name so Chelsey knows who is reaching out." };
  }

  if (!raw.email && !raw.phone) {
    return {
      ok: false,
      error: "Please share either a phone number or an email address so Chelsey can reply.",
    };
  }

  if (
    raw.name.length > 120 ||
    raw.email.length > 254 ||
    raw.phone.length > 40 ||
    raw.intent.length > 20 ||
    raw.message.length > 5000
  ) {
    return {
      ok: false,
      error: "Please shorten your message (up to 5,000 characters).",
    };
  }

  // Reject CRLF / header injection on single-line header fields
  if (/[\r\n]/.test(raw.name + raw.email + raw.phone + raw.intent)) {
    return { ok: false, error: "Single-line contact fields cannot contain line breaks." };
  }

  if (!ALLOWED_INTENTS.has(raw.intent)) {
    return { ok: false, error: "Invalid inquiry intent selection." };
  }

  if (raw.email && !EMAIL_RE.test(raw.email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  if (raw.phone) {
    const digits = raw.phone.replace(/\D/g, "");
    if (digits.length < 7 || digits.length > 15) {
      return { ok: false, error: "Please enter a valid phone number with area code." };
    }
  }

  if (UNSAFE_SCHEME_RE.test(raw.message) || UNSAFE_SCHEME_RE.test(raw.name)) {
    return { ok: false, error: "Message contains unsupported URL schemes." };
  }

  return {
    ok: true,
    value: {
      name: raw.name,
      email: raw.email,
      phone: raw.phone,
      intent: raw.intent as InquiryIntent,
      message: raw.message,
    },
  };
}
