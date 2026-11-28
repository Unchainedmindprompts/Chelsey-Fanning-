"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import { EMAIL, PHONE, PHONE_HREF } from "@/lib/business";
import { validateInquiry, type InquiryIntent } from "@/lib/inquiry-validation";

interface FormState {
  name: string;
  email: string;
  phone: string;
  intent: InquiryIntent;
  message: string;
  company: string; // honeypot
}

export default function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    intent: "",
    message: "",
    company: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status === "error") {
      setStatus("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const check = validateInquiry(form);
    if (!check.ok) {
      setStatus("error");
      setErrorMessage(check.error);
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (response.ok) {
        setStatus("success");
        setForm({ name: "", email: "", phone: "", intent: "", message: "", company: "" });
      } else {
        setStatus("error");
        setErrorMessage(
          data.error ||
            `Could not send right now. Please call or text ${PHONE} or email ${EMAIL}.`
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        `Network error while sending. Please call or text ${PHONE} or email ${EMAIL}.`
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border px-4 py-3 text-sm outline-none transition-all focus:ring-2";
  const inputStyle = {
    borderColor: "rgba(196,185,172,0.6)",
    backgroundColor: "var(--color-white)",
    color: "var(--color-text)",
  };

  if (status === "success") {
    return (
      <div
        className="rounded-2xl p-12 text-center"
        style={{
          backgroundColor: "var(--color-surface)",
          border: "1px solid rgba(196,185,172,0.35)",
        }}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
          style={{ backgroundColor: "var(--color-primary)" }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="white"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h2 className="text-h3 mb-3" style={{ color: "var(--color-charcoal)" }}>
          Message Sent!
        </h2>
        <p className="text-base" style={{ color: "var(--color-muted)" }}>
          Thanks for reaching out. This starts a personal conversation — I&apos;ll be in touch
          same-day, usually within a few hours.
        </p>
      </div>
    );
  }

  return (
    <div
      className="rounded-2xl p-8 md:p-10"
      style={{
        backgroundColor: "var(--color-surface)",
        border: "1px solid rgba(196,185,172,0.35)",
      }}
    >
      <h2 className="text-h3 mb-2" style={{ color: "var(--color-charcoal)" }}>
        Send a Message
      </h2>
      <p className="text-sm mb-8" style={{ color: "var(--color-muted)" }}>
        Share your name and either a phone number or email. I respond same-day — no spam, and
        submitting a message is a request for a conversation, never an automated commitment.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5" noValidate>
        {/* Honeypot field — hidden from human visitors */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="company">Company</label>
          <input
            id="company"
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.company}
            onChange={handleChange}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="name"
              className="block text-xs font-semibold uppercase tracking-wide mb-2"
              style={{ color: "var(--color-charcoal)" }}
            >
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Jane Smith"
              className={inputClass}
              style={inputStyle}
            />
          </div>
          <div>
            <label
              htmlFor="phone"
              className="block text-xs font-semibold uppercase tracking-wide mb-2"
              style={{ color: "var(--color-charcoal)" }}
            >
              Phone <span style={{ color: "var(--color-muted)" }}>(or Email)</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={handleChange}
              placeholder="(208) 555-0100"
              className={inputClass}
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-wide mb-2"
            style={{ color: "var(--color-charcoal)" }}
          >
            Email Address <span style={{ color: "var(--color-muted)" }}>(or Phone)</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            placeholder="jane@email.com"
            className={inputClass}
            style={inputStyle}
          />
        </div>

        <div>
          <fieldset>
            <legend
              className="block text-xs font-semibold uppercase tracking-wide mb-3"
              style={{ color: "var(--color-charcoal)" }}
            >
              Are you buying or selling?
            </legend>
            <div className="flex flex-wrap gap-3">
              {[
                { value: "buying", label: "Buying" },
                { value: "selling", label: "Selling" },
                { value: "both", label: "Both" },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium cursor-pointer transition-all border"
                  style={{
                    borderColor:
                      form.intent === opt.value
                        ? "var(--color-primary)"
                        : "rgba(196,185,172,0.6)",
                    backgroundColor:
                      form.intent === opt.value ? "var(--color-primary)" : "var(--color-white)",
                    color: form.intent === opt.value ? "white" : "var(--color-text)",
                  }}
                >
                  <input
                    type="radio"
                    name="intent"
                    value={opt.value}
                    checked={form.intent === opt.value}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  {opt.label}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-xs font-semibold uppercase tracking-wide mb-2"
            style={{ color: "var(--color-charcoal)" }}
          >
            How Can I Help? <span style={{ color: "var(--color-muted)" }}>(Optional)</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder="Tell me a bit about your timeline, towns you're considering, or questions — or just say hi."
            className={inputClass}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>

        {status === "error" && (
          <div
            role="alert"
            className="rounded-xl p-4 text-sm leading-relaxed"
            style={{
              backgroundColor: "#FDF2F2",
              border: "1px solid #E5B4B4",
              color: "#8B1E1E",
            }}
          >
            <p className="font-medium mb-1">{errorMessage}</p>
            <p className="text-xs">
              Direct contact:{" "}
              <a href={PHONE_HREF} className="underline font-semibold">
                {PHONE}
              </a>{" "}
              ·{" "}
              <a href={`mailto:${EMAIL}`} className="underline font-semibold">
                {EMAIL}
              </a>
            </p>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          className="w-full"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Sending..." : "Send Message"}
        </Button>
      </form>
    </div>
  );
}
