export const MERCH_EMAIL = "merch@plotarmour.in";
const DEFAULT_WHATSAPP_NUMBER = "918744069597";

export function normalizeWhatsAppNumber(value?: string): string | null {
  if (!value || !/^\+?[\d\s()-]+$/.test(value.trim())) return null;
  const digits = value.replace(/\D/g, "");
  if (/^[6-9]\d{9}$/.test(digits)) return `91${digits}`;
  if (/^91[6-9]\d{9}$/.test(digits)) return digits;
  return null;
}

export function buildWhatsAppLink(message: string) {
  const phone = normalizeWhatsAppNumber(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)
    ?? DEFAULT_WHATSAPP_NUMBER;
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function buildMerchEmailLink(message = "") {
  const subject = encodeURIComponent("Bulk merch quote request");
  const body = message ? `&body=${encodeURIComponent(message)}` : "";
  return `mailto:${MERCH_EMAIL}?subject=${subject}${body}`;
}
