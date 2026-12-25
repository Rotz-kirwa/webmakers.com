export const WHATSAPP_NUMBER = "254791260817";
export const CALL_NUMBER = "0791260817";
export const CALL_DISPLAY = "0791 260 817";

export function buildWhatsAppUrl(text: string): string {
  const cleanText = text.trim();
  return cleanText
    ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(cleanText)}`
    : `https://wa.me/${WHATSAPP_NUMBER}`;
}

export function openWhatsAppMessage(text: string): string {
  const url = buildWhatsAppUrl(text);
  if (typeof window !== "undefined") {
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return url;
}
