import test from "node:test";
import assert from "node:assert/strict";
import { isHoneypotTriggered, validateInquiry } from "../lib/inquiry-validation.ts";

test("validateInquiry accepts Name + Phone (without Email or Message)", () => {
  const res = validateInquiry({
    name: "Jane Buyer",
    phone: "(208) 555-0199",
  });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.value.name, "Jane Buyer");
    assert.equal(res.value.phone, "(208) 555-0199");
    assert.equal(res.value.email, "");
    assert.equal(res.value.message, "");
  }
});

test("validateInquiry accepts Name + Email (without Phone or Message)", () => {
  const res = validateInquiry({
    name: "John Seller",
    email: "john@example.com",
    intent: "selling",
    message: "Considering listing in Post Falls this summer.",
  });
  assert.equal(res.ok, true);
  if (res.ok) {
    assert.equal(res.value.email, "john@example.com");
    assert.equal(res.value.intent, "selling");
  }
});

test("validateInquiry rejects missing Name or missing both Phone and Email", () => {
  assert.equal(validateInquiry({ email: "jane@example.com" }).ok, false);
  assert.equal(validateInquiry({ name: "Jane Buyer", message: "Hi!" }).ok, false);
  assert.equal(validateInquiry(null).ok, false);
  assert.equal(validateInquiry(["array"]).ok, false);
});

test("validateInquiry rejects malformed email/phone, CRLF header injection, unsafe URL schemes, and oversized payloads", () => {
  assert.equal(
    validateInquiry({ name: "Jane", email: "not-an-email" }).ok,
    false
  );
  assert.equal(
    validateInquiry({ name: "Jane", phone: "123" }).ok,
    false
  );
  assert.equal(
    validateInquiry({ name: "Jane\r\nBcc: attacker@evil.com", email: "jane@example.com" }).ok,
    false
  );
  assert.equal(
    validateInquiry({
      name: "Jane",
      email: "jane@example.com",
      message: "Click javascript:alert(1)",
    }).ok,
    false
  );
  assert.equal(
    validateInquiry({
      name: "Jane",
      email: "jane@example.com",
      message: "x".repeat(5001),
    }).ok,
    false
  );
});

test("isHoneypotTriggered detects filled hidden company field", () => {
  assert.equal(isHoneypotTriggered({ name: "Jane", company: "" }), false);
  assert.equal(isHoneypotTriggered({ name: "SpamBot", company: "Acme SEO LLC" }), true);
});
