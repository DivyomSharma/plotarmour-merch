import { afterEach, describe, expect, it, vi } from "vitest";
import {
  buildMerchEmailLink,
  buildWhatsAppLink,
  normalizeWhatsAppNumber,
} from "./contact";

afterEach(() => vi.unstubAllEnvs());

describe("Merch contact links", () => {
  it.each(["8744069597", "918744069597", "+91 (87440) 69597"])(
    "normalizes %s to an Indian international WhatsApp number",
    (value) => expect(normalizeWhatsAppNumber(value)).toBe("918744069597"),
  );

  it.each(["", "91", "91XXXXXXXXXX", "+1 202 555 0143"])(
    "uses the published number for invalid Indian configuration %s",
    (value) => {
      vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", value);
      expect(buildWhatsAppLink("Bulk & custom")).toBe(
        "https://wa.me/918744069597?text=Bulk%20%26%20custom",
      );
    },
  );

  it("keeps a valid configured Indian number and encodes the whole draft", () => {
    vi.stubEnv("NEXT_PUBLIC_WHATSAPP_NUMBER", "98765 43210");
    const url = new URL(buildWhatsAppLink("100 tees\nDelivery: Noida & Delhi"));
    expect(url.origin + url.pathname).toBe("https://wa.me/919876543210");
    expect(url.searchParams.get("text")).toBe("100 tees\nDelivery: Noida & Delhi");
  });

  it("opens a separate email draft with the same details", () => {
    const url = new URL(buildMerchEmailLink("Kits & packaging"));
    expect(url.pathname).toBe("merch@plotarmour.in");
    expect(url.searchParams.get("subject")).toBe("Bulk merch quote request");
    expect(url.searchParams.get("body")).toBe("Kits & packaging");
  });
});
